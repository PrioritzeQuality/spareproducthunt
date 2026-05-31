import { Page, expect }
from "@playwright/test";

export class NavigationPage {

    constructor(
        private readonly page: Page
    ) {}
    private readonly launchesPageHeader = "//h1";
    private readonly launchesLink = "//a[contains(@class,'cursor-pointer') and contains(text(),'Launches')]";

    async openLaunches() {

        await this.page.locator(
            this.launchesLink
        ).click();

        console.log("Launches page loaded"); 
    }

    async openTopics() {

        await this.page.goto(
            "/topics"
        );
        console.log("Topics page loaded");
    }

    async verifyPageLoaded() {
        const expectedTitle = "Best of Product Hunt";
        const actualTitle = await this.page.locator(this.launchesPageHeader).textContent();

        expect(actualTitle?.trim()).toBe(expectedTitle);
        console.log("Page loaded successfully");
    }
}