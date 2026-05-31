export interface Post {

    id: string;

    name: string;

    tagline: string;

    description?: string;
}

export interface PostNode {

    node: Post;
}

export interface PostsResponse {

    posts: {

        edges: PostNode[];
    };
}