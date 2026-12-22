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

// this one includes unpublished posts
export const getAllPosts = async (req, res) => {
    const posts = await prisma.post.findMany({
        where: { authorId: req.user.id },
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { comments: true } } },
    });
    res.json({ posts });
};

// for editing posts by the author
export const getPostForEdit = async (req, res) => {
  const postId = Number(req.params.postId);

  const post = await prisma.post.findFirst({
    where: { id: postId, authorId: req.user.id },
    include: {
      comments: {
        orderBy: { createdAt: "desc" },
        include: { user: { select: { username: true } } },
      },
    },
  });
  if (!post) return res.status(404).json({ error: "Post not found" });

  res.json({ post });
};

export const createPost = async (req, res) => {
    const { title, content, published } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" })
    }

    const post = await prisma.post.create({
        data: {
            title,
            content,
            published: published === true,
            authorId: req.user.id,
        }
    })
    res.status(201).json({ post });    
}

export const getPost = async (req, res) => {
    const post = await prisma.post.findFirst({
        where: {
            id: Number(req.params.postId),
            published: true,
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
    const id = Number(req.params.postId);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid post id" });
    }

    const existing = await prisma.post.findFirst({
        where: { id, authorId: req.user.id },
    });
    if (!existing) return res.status(404).json({ error: "Post not found" });


    const { title, content, published } = req.body;
    const post = await prisma.post.update({
        where: { id },
        data: {
            title,
            content,
            published: published
        }
    })
    res.json({ post });
}

export const deletePost = async (req, res) => {
    await prisma.post.deleteMany({
        where: { id: Number(req.params.postId), authorId: req.user.id }
    })
    res.status(204).send()
}
