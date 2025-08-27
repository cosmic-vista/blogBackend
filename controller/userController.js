import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export const createAccount = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExist = await prisma.user.findUnique({
      where: { email: email },
    });
    if (userExist) {
      return res
        .status(409)
        .json({ message: "user already exist with this email" });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    console.log("hashed password is ", password, hashedpassword);

    const userCreated = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedpassword,
      },
    });

    if (!userCreated) {
      return res.status(500).json({ message: "error while creating user" });
    }

    res.status(201).json({
      message: "user created account sucessfully with details",
      user: userCreated,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const signIn = async (req, res) => {
  const { email, password } = req.body;
  try {
    // step 1 :user finding by email
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!user) {
      return res.status(400).json({ messgae: "invalid email" });
    }
    // step2: verify password
    const verifyPass = await bcrypt.compare(password, user.password);
    if (!verifyPass) {
      return res.status(400).json({ messgae: "invalid password" });
    }
    const token = jwt.sign(
      { userId: user.userId, email: user.email },
      process.env.JWT_SECREATE,
      { expiresIn: "1h" }
    );
    // send token in cookie
    res.cookie("token", token, {
      httpOnly: true, // prevents JS access (XSS safe)
      secure: false, // set true if using HTTPS
      sameSite: "strict",
    });

    res.status(201).json({ message: "user sign in sucessfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// making logout
export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
  });
  res.status(200).json({ message: "Logged out successfully" });
};
