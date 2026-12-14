///// Prisma test script /////

import { prisma } from "./lib/prisma.js";

async function main() {
  // Create an author with a post
  const user = await prisma.user.create({
    data: {
      username: `alice_${Date.now()}`, // unique on every run
      password: "not-a-real-hash", // test data only
      role: "AUTHOR",
      posts: {
        create: {
          title: "Hello World",
          content: "This is my first post!",
          published: true,
        },
      },
    },
    include: { posts: true },
  });
  console.log("Created user:", user);

  // Add a comment to that post
  const comment = await prisma.comment.create({
    data: {
      content: "Great first post!",
      postId: user.posts[0].id,
      userId: user.id,
    },
  });
  console.log("Created comment:", comment);

  // Fetch all posts with authors and comments, without passwords
  const allPosts = await prisma.post.findMany({
    include: {
      author: { select: { username: true } },
      comments: {
        include: { user: { select: { username: true } } },
      },
    },
  });
  console.log("All posts:", JSON.stringify(allPosts, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });