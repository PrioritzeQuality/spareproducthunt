import { env } from "../../config/env";
import { GraphQLResponse } from "../models/graphql-response.model";

export class GraphQLClient {

    async execute<T>(
        query: string,
        token: string = env.token
    ): Promise<GraphQLResponse<T>> {

        const response =
            await fetch(
                env.graphqlEndpoint,
                {
                    method: "POST",

                    headers: {
                        Authorization:
                            token
                                ? `Bearer ${token}`
                                : "",

                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            query
                        })
                }
            );

        const body =
            await response.json();

        return body as GraphQLResponse<T>;
    }
}