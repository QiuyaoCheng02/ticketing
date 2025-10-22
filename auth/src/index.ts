import mongoose from "mongoose";
import { app } from "./app";

const start = async () => {
  //capture error once the project start
  //do not do this in route
  if (!process.env.JWT_KEY) {
    throw new Error("JWT_KEY must be defined");
  }
  try {
    //connect to db with auth-mongo-srv
    await mongoose.connect("mongodb://auth-mongo-srv:27017/auth");
    console.log("connected to db");
  } catch (err) {
    console.error(err);
  }
  app.listen(3000, () => {
    console.log("listening on 3000");
  });
};

start();
