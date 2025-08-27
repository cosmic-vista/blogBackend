-- CreateTable
CREATE TABLE "public"."User" (
    "userId" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "Address" TEXT NOT NULL,
    "age" INTEGER NOT NULL DEFAULT 22,

    CONSTRAINT "User_pkey" PRIMARY KEY ("userId")
);


-- CreateTable
CREATE TABLE "public"."Post" (
    "postId" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "userFK" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Post_pkey" PRIMARY KEY ("postId")
);


-- CreateTable
CREATE TABLE "public"."Comment" (
    "commentId" SERIAL NOT NULL,
    "comment" TEXT NOT NULL,
    "postfk" INTEGER NOT NULL,
    "userFK" INTEGER NOT NULL,

    CONSTRAINT "Comment_pkey" PRIMARY KEY ("commentId")
);


-- CreateTable
CREATE TABLE "public"."PostLike" (
    "likeId" SERIAL NOT NULL,
    "likes" INTEGER NOT NULL,
    "postfk" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "userFK" INTEGER NOT NULL,

    CONSTRAINT "PostLike_pkey" PRIMARY KEY ("likeId")
);


-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "PostLike_userFK_postfk_key" ON "public"."PostLike"("userFK", "postfk");

-- AddForeignKey
ALTER TABLE "public"."Post" ADD CONSTRAINT "Post_userFK_fkey" FOREIGN KEY ("userFK") REFERENCES "public"."User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Comment" ADD CONSTRAINT "Comment_postfk_fkey" FOREIGN KEY ("postfk") REFERENCES "public"."Post"("postId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Comment" ADD CONSTRAINT "Comment_userFK_fkey" FOREIGN KEY ("userFK") REFERENCES "public"."User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PostLike" ADD CONSTRAINT "PostLike_postfk_fkey" FOREIGN KEY ("postfk") REFERENCES "public"."Post"("postId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PostLike" ADD CONSTRAINT "PostLike_userFK_fkey" FOREIGN KEY ("userFK") REFERENCES "public"."User"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;
