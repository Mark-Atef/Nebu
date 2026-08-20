import { createDb } from "@Nebu/db";
import * as schema from "@Nebu/db/schema/auth";
import { env } from "@Nebu/env/server";
import { expo } from "@better-auth/expo";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

export function createAuth() {
	const db = createDb();

	return betterAuth({
		advanced: {
			defaultCookieAttributes: {
				httpOnly: true,
				sameSite: "none",
				secure: true,
			},
		},
		baseURL: env.BETTER_AUTH_URL,
		database: drizzleAdapter(db, {
			provider: "pg",

			schema,
		}),
		emailAndPassword: {
			enabled: true,
		},
		plugins: [expo()],
		secret: env.BETTER_AUTH_SECRET,
		trustedOrigins: [
			env.CORS_ORIGIN,
			"Nebu://",
			"exp://",
			"http://localhost:8081",
		],
		user: {
			additionalFields: {
				role: { defaultValue: "consumer", required: true, type: "string" },
			},
		},
	});
}

export const auth = createAuth();
