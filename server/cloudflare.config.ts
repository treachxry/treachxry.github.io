import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "profile",
		compatibilityDate: "2026-08-01",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/main.ts",
		observability: {
			enabled: true,
		},
		env: {
			SYNC_INTERVAL_SECONDS: bindings.json(3600),
			TOKEN_LIFETIME_SECONDS: bindings.json(86400),
			TOKEN_REFRESH_SECONDS: bindings.json(28800),
			SESSION_LIFETIME_SECONDS: bindings.json(604800),
			TRACKBEAR_API_KEY: bindings.secret(),
			JWT_SECRET: bindings.secret(),
			profile: bindings.d1({
				name: "profile",
				id: "5f67155b-4299-4b09-a523-de2fc39d73b8",
			}),
		},
	},
});
