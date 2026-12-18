// controllers/commentController.js
import { prisma } from "../lib/prisma.js"

export const makeComment = async (req, res) => {
    const postId = Number(req.params.postId);

    const content = req.body.content?.trim();
    if (!content) {
        return res.status(400).json({ error: "Comment content is required." })
    }

    const post = await prisma.post.findFirst({
        where: { id: postId, published: true },
    })
    if (!post) return res.status(404).json({ error: "Post not found" })

    const comment = await prisma.comment.create({
        data: { content, postId, userId: req.user.id },
        include: { user: { select: { username: true } } },
    })
    res.status(201).json({ comment });
}

export const updateComment = async (req, res) => {
    const postId = Number(req.params.postId);
    const commentId = Number(req.params.commentId);

    const content = req.body.content?.trim();
    if (!content) {
        return res.status(400).json({ error: "Comment content is required." })
    }

    const comment = await prisma.comment.update({
        where: { id: commentId, postId, userId: req.user.id },
        data: { content },
        include: { user: { select: { username: true } } },
    })
    res.json({ comment });
}

export const deleteComment = async (req, res) => {
    const postId = Number(req.params.postId);
    const commentId = Number(req.params.commentId);

    const where = { id: commentId, postId };
    if (req.user.role !== "AUTHOR") where.userId = req.user.id;

    await prisma.comment.deleteMany({ where });
    res.status(204).send();
}