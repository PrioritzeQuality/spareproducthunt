export class QueryBuilder {

    static buildPostsQuery(limit: number) {

        return `
            query {

              posts(first:${limit}) {

                edges {

                  node {

                    id
                    name
                    tagline
                  }
                }
              }
            }
        `;
    }
}