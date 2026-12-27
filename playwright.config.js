import { defineConfig } from "@playwright/test";

const host = "127.0.0.1";
const port = 4173;
const baseURL = `http://${host}:${port}`;

export default defineConfig({
	testDir: "./tests",
	outputDir: ".cache/playwright",
	reporter: "list",
	use: { baseURL, locale: "zh-CN", serviceWorkers: "block" },
	webServer: {
		command: `astro preview --host ${host} --port ${port}`,
		url: baseURL,
		reuseExistingServer: false,
	},
});
