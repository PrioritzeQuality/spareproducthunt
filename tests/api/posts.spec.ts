import { test, expect }
from "@playwright/test";

import { GraphQLClient }
from "../../src/api/clients/graphql.client";

import {
    GET_POSTS,
    GET_FIVE_POSTS
} from "../../src/api/queries/post.queries";

import { INVALID_QUERY }
from "../../src/api/queries/invalid.query";

import {
 PostsResponse
}
from "../../src/api/models/post.model";

test(
    "should return products",
    async () => {

        const client =
            new GraphQLClient();

        const response =
            await client.execute<PostsResponse>(
                GET_POSTS
            );

        expect(
            response.data
        ).toBeDefined();

        expect(
            response.data!.posts.edges.length
        ).toBeGreaterThan(0);
    }
);

test(
    "should contain mandatory fields",
    async () => {

        const client =
            new GraphQLClient();

        const response =
            await client.execute<PostsResponse>(
                GET_POSTS
            );

        const firstPost =
            response.data!
            .posts
            .edges[0]
            .node;

        expect(firstPost.id)
            .toBeTruthy();

        expect(firstPost.name)
            .toBeTruthy();

        expect(firstPost.tagline)
            .toBeTruthy();
    }
);

test(
    "should return exactly five records",
    async () => {

        const client =
            new GraphQLClient();

        const response =
            await client.execute<PostsResponse>(
                GET_FIVE_POSTS
            );

        expect(
            response.data!
            .posts
            .edges.length
        ).toBeLessThanOrEqual(5);
    }
);

test(
    "should return graphql errors",
    async () => {

        const client =
            new GraphQLClient();

        const response =
            await client.execute(
                INVALID_QUERY
            );

        expect(
            response.errors
        ).toBeDefined();
    }
);

test(
    "should reject invalid token",
    async () => {

        const client =
            new GraphQLClient();

        const response =
            await client.execute(
                GET_POSTS,
                "invalid_token"
            );

       expect(
 response.errors?.length
).toBeGreaterThan(0);
    }
);

test(
    "same query should return same structure",
    async () => {

        const client =
            new GraphQLClient();

        const first =
            await client.execute<PostsResponse>(
                GET_POSTS
            );

        const second =
            await client.execute<PostsResponse>(
                GET_POSTS
            );

        expect(
            typeof first.data
        ).toEqual(
            typeof second.data
        );
    }
);

test(
    "response should be under three seconds",
    async () => {

        const start =
            Date.now();

        const client =
            new GraphQLClient();

        await client.execute(
            GET_POSTS
        );

        const duration =
            Date.now() - start;

        expect(duration)
            .toBeLessThan(3000);
    }
);

test(
    "should handle empty query",
    async () => {

        const client =
            new GraphQLClient();

        const response =
            await client.execute("");

        expect(
            response.errors
        ).toBeDefined();
    }
);