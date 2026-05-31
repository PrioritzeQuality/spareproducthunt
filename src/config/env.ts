import "dotenv/config";

export const env = {
    baseUrl:
        process.env.BASE_URL ??
        "https://www.producthunt.com",

    graphqlEndpoint:
        process.env.GRAPHQL_ENDPOINT ??
        "https://api.producthunt.com/v2/api/graphql",

    token:
        process.env.PH_TOKEN ?? ""
};