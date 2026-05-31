import { Page, expect }
from "@playwright/test";

export class ProductPage {

    constructor(
        private readonly page: Page
    ) {}

    private readonly productTitle = "//h1";
    private readonly firstProductsSection = "//h1[text()='Top Products Launching Today']/following-sibling::section//a[contains(text(),'1.')]";
    private firstProduct = '';

    async openFirstProduct() {

        const firstProductText =
        await this.page
        .locator(
            this.firstProductsSection   
        )
        .textContent();

    const productName =
        firstProductText
            ?.replace("1.", "")
            .trim();

    console.log(productName);
    this.firstProduct = productName || '';

        const firstProduct =
        this.page.locator(this.firstProductsSection);
        

        await firstProduct.click();
        console.log("First product opened");
    }

    async verifyProductPageLoaded() {

        const expectedTitle = this.firstProduct;
        const actualTitle = await this.page.locator(this.productTitle).textContent();

        expect(actualTitle?.trim()).toBe(expectedTitle);

        console.log("Product page loaded successfully");
    }
}