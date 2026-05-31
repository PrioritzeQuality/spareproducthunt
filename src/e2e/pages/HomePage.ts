import { Page, expect }
from "@playwright/test";

export class HomePage {

    constructor(
        private readonly page: Page
    ) {}

    async navigate() {

        await this.page.goto("/");
    }

    private readonly welcomeMsg = "//div[text()='Welcome to Product Hunt!']";
    private readonly welcomeMsgMobile = "//div[text()='Top Products Launching Today']";
    private readonly productsSection = "//h1[text()='Top Products Launching Today']/following-sibling::section";
    private readonly searchInput = "//input[@data-test='header-search-input']";
    private readonly pageHeader = "//h1";

    async verifyHomepageLoaded() {

        await expect(
            this.page.locator(this.welcomeMsg)
        ).toBeVisible();
        console.log("Homepage loaded successfully");
    }
    

    async verifyProductsLoaded() {

            await expect(
        this.page
            .locator(this.productsSection)
            .first()
    ).toBeVisible();

    const cardsCount =
        await this.page
            .locator(this.productsSection)
            .count();

    expect(cardsCount)
        .toBeGreaterThan(0);
        console.log("Products loaded successfully");
    }

    async openSearch() {

        await this.page
        .locator(this.searchInput)
        .click();
        console.log("Search modal Clicked");
    }

        async verifyHomepageLoadedMobile() {


        const expectedTitle = "Top Products Launching Today";
        const actualTitle = await this.page.locator(this.pageHeader).textContent();

        expect(actualTitle?.trim()).toBe(expectedTitle);

                    console.log(`Actual title: ${actualTitle}`);
        console.log("Homepage loaded successfully on Mobile");
    }
}