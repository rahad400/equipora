import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { jwt } from "better-auth/plugins"
import { attachDatabasePool } from "@vercel/functions"
import { MongoClient } from "mongodb"

import { isValidImageUrl } from "@/app/lib/actions/image"

const mongoUri = process.env.MONGODB_URI?.trim()
const authUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.trim()
const authSecret = process.env.BETTER_AUTH_SECRET?.trim()

if (!mongoUri) {
  throw new Error("Missing MONGODB_URI environment variable.")
}

if (!authUrl) {
  throw new Error("Missing NEXT_PUBLIC_BETTER_AUTH_URL environment variable.")
}

if (!authSecret) {
  throw new Error("Missing BETTER_AUTH_SECRET environment variable.")
}

// Serverless-friendly MongoDB settings:
// - Fail faster than the 30s default if Atlas is briefly unreachable, so a
//   page does not hang for half a minute before showing an error.
// - Keep the connection pool small: every Vercel function instance opens its
//   own pool, and a big default pool can exhaust Atlas connections, after
//   which auth requests start failing with "Topology is closed".
// - Close idle connections quickly, and let Vercel release them before a
//   function instance is suspended. Without this, suspended instances hold
//   dead connections and later auth requests fail with
//   "MongoTopologyClosedError: Topology is closed" (sign-in returned 500).
// - Cache the client on globalThis so Next.js hot reloads and separate
//   route bundles reuse one client instead of opening new pools.
const globalForMongo = globalThis as unknown as {
  equiporaMongoClient?: MongoClient
}

function createMongoClient(connectionString: string) {
  const mongoClient = new MongoClient(connectionString, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 5,
    minPoolSize: 0,
    maxIdleTimeMS: 5000,
  })

  attachDatabasePool(mongoClient)

  return mongoClient
}

const client =
  globalForMongo.equiporaMongoClient ?? createMongoClient(mongoUri)
globalForMongo.equiporaMongoClient = client
const db = client.db("equipora")

export const auth = betterAuth({
  baseURL: authUrl,
  secret: authSecret,
  trustedOrigins: [authUrl],
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  session: {
    // Cache the session in a signed cookie for 5 minutes. Protected
    // pages then read the session from the cookie instead of hitting
    // MongoDB on every load, which stops the slow loading loop when
    // the database connection is cold.
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },

  hooks: {
    before: createAuthMiddleware(async (context) => {
      // Nobody can self-register as admin. Admins are created by another
      // admin (or directly in the database) only.
      if (context.path === "/sign-up/email") {
        const body = context.body

        if (
          body &&
          typeof body === "object" &&
          !Array.isArray(body) &&
          "role" in body &&
          body.role !== "customer" &&
          body.role !== "owner"
        ) {
          throw APIError.from("BAD_REQUEST", {
            code: "ROLE_NOT_ALLOWED",
            message: "Please choose Customer or Owner when registering.",
          })
        }

        return
      }

      if (context.path !== "/update-user") {
        return
      }

      const update = context.body

      if (!update || typeof update !== "object" || Array.isArray(update)) {
        return
      }

      const allowedFields = ["name", "image", "phone", "address"]
      const updateFields = Object.keys(update)
      const hasUnsupportedField = updateFields.some(
        (field) => !allowedFields.includes(field)
      )

      if (hasUnsupportedField) {
        throw APIError.from("BAD_REQUEST", {
          code: "PROFILE_UPDATE_FIELDS_FORBIDDEN",
          message:
            "Only your name, profile photo, phone, and address can be updated.",
        })
      }

      if (
        "phone" in update &&
        update.phone !== null &&
        (typeof update.phone !== "string" || update.phone.trim().length > 20)
      ) {
        throw APIError.from("BAD_REQUEST", {
          code: "PROFILE_PHONE_INVALID",
          message: "Please enter a valid phone number.",
        })
      }

      if (
        "address" in update &&
        update.address !== null &&
        (typeof update.address !== "string" ||
          update.address.trim().length > 300)
      ) {
        throw APIError.from("BAD_REQUEST", {
          code: "PROFILE_ADDRESS_INVALID",
          message: "Please enter a valid address.",
        })
      }

      if (
        "name" in update &&
        (typeof update.name !== "string" || !update.name.trim())
      ) {
        throw APIError.from("BAD_REQUEST", {
          code: "PROFILE_NAME_INVALID",
          message: "Please enter a valid name.",
        })
      }

      if (
        "image" in update &&
        update.image !== null &&
        (typeof update.image !== "string" || !isValidImageUrl(update.image))
      ) {
        throw APIError.from("BAD_REQUEST", {
          code: "PROFILE_IMAGE_INVALID",
          message: "Please provide a valid profile image URL.",
        })
      }
    }),
  },

  user: {
    additionalFields: {
      role: {
        type: ["customer", "owner", "admin"],
        required: false,
        input: true,
        defaultValue: "customer",
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      address: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // Put only id and role in the JWT. The backend reads role from this token.
  plugins: [
    jwt({
      jwt: {
        definePayload: ({ user }) => ({
          role: typeof user.role === "string" ? user.role : "customer",
          email: user.email,
        }),
      },
    }),
  ],
})
