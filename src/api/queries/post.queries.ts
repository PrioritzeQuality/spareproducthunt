export const GET_POSTS = `
query {

  posts(first: 10) {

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

export const GET_FIVE_POSTS = `
query {

  posts(first: 5) {

    edges {

      node {

        id
        name
      }
    }
  }
}
`;