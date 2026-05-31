import { Page, expect }
from "@playwright/test";

export class SearchModal {

    constructor(
        private readonly page: Page
    ) {}

    private readonly searchBox = "//input[@data-test='spotlight-search-input']";
    private readonly searchResults = "//button[contains(@data-test,'spotlight-result-product')]//span[contains(@class,'text-base')]";


    async search(searchText: string) {

        const input =
            this.page.locator(this.searchBox);

        await input.type(searchText);
        // waiting for search results to load
        await this.page.waitForTimeout(1000);
        await this.page.keyboard.press("Enter");
        // await this.page.locator("//a[@href='/search?q=']").click();
        console.log(`Search performed for: ${searchText}`);
    }

    async verifyResultsLoaded() {

        const resultsLocator =
            this.page.locator(this.searchResults);

        await expect(
            resultsLocator.first()
        ).toBeVisible();

        const results =
            await resultsLocator.allTextContents();

        expect(results.length).toBeGreaterThan(0);

        for (const result of results) {

            expect(
                result.toLowerCase()
            ).toContain("ai");
            console.log(`Verified search result: ${result}`);
        }
        console.log("Search results loaded successfully");
    }
}