import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { jwt } from "better-auth/plugins"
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

const client = new MongoClient(mongoUri)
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

  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (context.path !== "/update-user") {
        return
      }

      const update = context.body

      if (!update || typeof update !== "object" || Array.isArray(update)) {
        return
      }

      const updateFields = Object.keys(update)
      const hasUnsupportedField = updateFields.some(
        (field) => field !== "name" && field !== "image"
      )

      if (hasUnsupportedField) {
        throw APIError.from("BAD_REQUEST", {
          code: "PROFILE_UPDATE_FIELDS_FORBIDDEN",
          message: "Only your name and profile photo can be updated.",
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
        type: ["customer", "owner"],
        required: false,
        input: true,
        defaultValue: "customer",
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
        }),
      },
    }),
  ],
})
