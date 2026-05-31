import { test, expect }
from "../../src/e2e/fixtures/base.fixture";

import { HomePage }
from "../../src/e2e/pages/HomePage";

import { SearchModal }
from "../../src/e2e/pages/SearchModal";

import { ProductPage }
from "../../src/e2e/pages/ProductPage";

import { NavigationPage }
from "../../src/e2e/pages/NavigationPage";

test(
    "homepage should load",
    async ({ page }) => {

        const home =
            new HomePage(page);

        await home.navigate();

        await home.verifyHomepageLoaded();
    }
);

test(
    "page should have title",
    async ({ page }) => {

        const home =
            new HomePage(page);

        await home.navigate();

        await expect(page)
            .toHaveTitle(
                /Product Hunt/
            );
    }
);

test(
    "products should be displayed",
    async ({ page }) => {

        const home =
            new HomePage(page);

        await home.navigate();

        await home.verifyProductsLoaded();
    }
);

test(
    "search should return results",
    async ({ page }) => {

        const home =
            new HomePage(page);
         const search =
            new SearchModal(page);
      

        await home.navigate();
        
        await home.openSearch();

        await search.search("AI");

        await search.verifyResultsLoaded();
    }
);

test(
    "product details should open",
    async ({ page }) => {

        const home =
            new HomePage(page);

        const product =
            new ProductPage(page);

        await home.navigate();
        

        await product.openFirstProduct();

        await product.verifyProductPageLoaded();
    }
);

test(
    "launches page should load",
    async ({ page }) => {

        const navigation =
            new NavigationPage(page);
        const home =
            new HomePage(page);

        await home.navigate();    

        await navigation.openLaunches();

        await navigation.verifyPageLoaded();
    }
);


test(
    "homepage should work on mobile",
    async ({ browser }) => {

        const context =
            await browser.newContext({

                viewport: {
                    width: 390,
                    height: 844
                }
            });


        const page =
            await context.newPage();
        await page.waitForLoadState("domcontentloaded");


        const home =
            new HomePage(page);

        await home.page.waitForLoadState("networkidle");

        await home.navigate();
        await home.page.waitForLoadState("networkidle");

        await home.verifyHomepageLoadedMobile();

        await context.close();
    }
);



