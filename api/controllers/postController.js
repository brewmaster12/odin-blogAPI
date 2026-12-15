// controllers/postController.js
import { prisma } from "../lib/prisma.js";

export const getPosts = async (req, res) => {
    const posts = await prisma.post.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
        include: { author: { select: { username: true } } },
    });
    res.json({ posts });
}

export const createPost = async (req, res) => {
    
}

export const getPost = async (req, res) => {
    const post = await prisma.post.findFirst({
        where: {
            id: Number(req.params.id),
            // published: true,
        },
        include: {
            author: { select: { username: true } },
            comments: {
                orderBy: { createdAt: "desc" },
                include: { user: { select: { username: true } } },
            },
        }
    })
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ post });
}

export const updatePost = async (req, res) => {
    
}

export const deletePost = async (req, res) => {
    
}
