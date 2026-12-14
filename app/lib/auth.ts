import { betterAuth } from "better-auth"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"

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
