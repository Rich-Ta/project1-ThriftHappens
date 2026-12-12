//Backend server for Thrift Happens
//Imports

import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";
import User from "./models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticateUser, requireAdmin } from "./middleware/authMiddleware";

//Constant Variables

const server = express();
const port: Number = 3000;
const { MONGO_URI, JWT_SECRET } = process.env;

//Middleware

server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//Connect to DB and start the server

if (!MONGO_URI || !JWT_SECRET) {
  throw new Error("Mongo URI is not found in .env file");
}

mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`Connected to DB\nServer is listening on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//Routes
// Root Route
server.get("/", (request, response) => {
  response.send("Server is Live");
});

// GET data api route
server.get("/data", async (request, response) => {
  try {
    const data = await ClothesItem.find();
    response.status(200).send(data);
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

// POST route to add a new item to the DB

server.post(
  "/data",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const {
      id,
      name,
      image,
      fit,
      category,
      size,
      color,
      description,
      price,
      quantity,
      itemQuantity,
    } = request.body;
    const newArticle = new ClothesItem({
      id,
      name,
      image,
      fit,
      category,
      size,
      color,
      description,
      price,
      quantity,
      itemQuantity,
    });
    try {
      await newArticle.save();
      response.status(201).send({
        message: `The new item with id ${id} has been added successfully.`,
      });
    } catch (error) {
      console.log(error);
      response.send(500).send(error);
    }
  },
);

//DELETE route to delete a single ClothesArticle by id

server.delete(
  "/data/:id",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const id = Number(request.params.id);
    try {
      await ClothesItem.findOneAndDelete({ id });
      response
        .status(201)
        .send({ message: `Item with ID ${id} has been deleted` });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

//PATCH route to edit a single Clothes Article by ID

server.patch(
  "/data/:id",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const id = Number(request.params.id);
    const clothesArticle = request.body;
    try {
      await ClothesItem.findOneAndUpdate({ id }, { ...clothesArticle });
      response
        .status(201)
        .send({ message: `Item with ID ${id} has been successfully updated` });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

server.post("/register", async (request, response) => {
  const { username, password } = request.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      password: hashedPassword,
      role: "customer",
    });
    await newUser.save();
    response
      .status(200)
      .send({ message: `User ${username} has been created!` });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      return response.status(409).send({ message: "Username already exists" });
    }
  }
});

//POST login route to authenticate users by finding username
// comparing their hashed password with the password they entered
server.post("/login", async (request, response) => {
  const { username, password } = request.body;
  try {
    //Checking if username exists on DB
    const loginUser = await User.findOne({ username });
    if (!loginUser) {
      return response
        .status(400)
        .send({ message: "Incorrect username or password" });
    }
    //IF user exists, check if password on DB matches with user inputted password
    const matchPassword = await bcrypt.compare(password, loginUser.password);
    if (!matchPassword) {
      return response
        .status(400)
        .send({ message: "Incorrect username or password" });
    }
    //User is authenticated, creating new JWT token to confirm the authenticity of user
    const jwtToken = jwt.sign(
      { id: loginUser._id, username, role: loginUser.role },
      JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
    return response
      .status(200)
      .send({ message: "User is authenticated", token: jwtToken });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});
