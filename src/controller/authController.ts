import { db } from "../db";
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { usersTable } from "../db/schema";

//!generate JWT token
const generateToken = (userId: string) => {
  return jwt.sign({ userId }, process.env.JWT_Secret as string, {
    expiresIn: "7d",
  });
};

// *register user
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, name, password, phone, city, state, country } = req.body;

    if (!email || !name || !password || !phone || !city || !state || !country) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await db.query.usersTable.findFirst({
      where: eq(usersTable.email, email),
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // *insert user into database
    const [newUser] = await db
      .insert(usersTable)
      .values({
        email,
        name,
        password: hashedPassword,
        phone,
        city,
        state,
        country,
      })
      .returning();

    const token: string = generateToken(newUser.id);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        phone: newUser.phone,
        city: newUser.city,
        state: newUser.state,
        country: newUser.country,
      },
      token,
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ message: error.message });
    }

    return res.status(500).json({ message: "Server error" });
  }
};

// *login user
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    
    // *find user by email
    const user = await db.query.usersTable.findFirst({
      where: eq(usersTable.email, email),
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token: string = generateToken(user.id);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    if (error instanceof Error) {
      return res.status(500).json({ message: error.message });
    }
    return res.status(500).json({ message: "Server error" });
  }
};
