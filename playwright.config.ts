import { defineConfig } from "@playwright/test";
import "dotenv/config";

export default defineConfig({
    testDir: "./tests",

    fullyParallel: false,

    timeout: 30000,

    expect: {
        timeout: 10000
    },

    retries: process.env.CI ? 2 : 0,

    reporter: [
        ["html"],
        ["list"]
    ],

    use: {
        baseURL: process.env.BASE_URL,

        headless: true,

        channel: "chrome",

        screenshot: "only-on-failure",

        trace: "retain-on-failure",

        video: "retain-on-failure"
    }
});