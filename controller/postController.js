import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    const Id = req.user.userId;
    console.log("user id is ", Id);

    const post = await prisma.post.create({
      data: {
        title,
        content,
        userFK: Id, // this links the post to the user
      },
    });
    res.status(201).json({ message: "post created sucessfully", post });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getPost = async (req, res) => {
  try {
    const allPost = await prisma.post.findMany({
      include: {
        comments: true,
        likes: true,
      },
    });

    res.status(200).json({ message: "All posts are", allPost });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

// Add Comment
export const addComment = async (req, res) => {
  try {
    const { postId, comment } = req.body;
    const userId = req.user.userId;

    // check post exists
    const post = await prisma.post.findUnique({
      where: { postId: Number(postId) },
    });
    if (!post) return res.status(404).json({ message: "Post not found" });

    const newComment = await prisma.comment.create({
      data: {
        comment,
        postfk: Number(postId),
        userFK: userId,
      },
    });
    const totalComment = await prisma.comment.count();
    res
      .status(201)
      .json({ message: "new comment is", newComment, totalComment });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error adding comment", error: error.message });
  }
};

// likes logic
export const postLike = async (req, res) => {
  try {
    const { postId } = req.body;
    const userId = req.user.userId;

    const existingLike = await prisma.postLike.findUnique({
      where: {
        userFK_postfk: { userFK: userId, postfk: Number(postId) },
      },
    });

    if (existingLike) {
      await prisma.postLike.delete({
        where: { likeId: existingLike.likeId },
      });
      return res.json({ message: "Unliked successfully" });
    } else {
      // like (create)
      const newLike = await prisma.postLike.create({
        data: {
          likes: 1,
          postfk: Number(postId),
          userFK: userId,
        },
      });
      return res.status(201).json(newLike);
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error toggling like", error: error.message });
  }
};
