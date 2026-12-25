import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "./mongodb";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: mongodbAdapter(db, {
    client,
  }),

  // Express server ei token JWKS diye verify kore
  plugins: [jwt()],

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: false,
  },

  user: {
    additionalFields: {
      // "customer" | "manager" | "admin"
      // input: false → role signup theke set kora jabe na, shobai "customer" hishebe shuru hobe
      userRole: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
      // user nije update korte parbe
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },

  // phone server-side validation
  databaseHooks: {
    user: {
      update: {
        before: async (data) => {
          const phone = (data as { phone?: string }).phone;
          if (phone && !/^(\+?88)?01[3-9]\d{8}$/.test(phone)) {
            throw new APIError("BAD_REQUEST", { message: "Enter a valid phone number" });
          }
          return { data };
        },
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});