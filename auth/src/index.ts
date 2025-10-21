import express from "express";
import "express-async-errors";
import { json } from "body-parser";
import { currentUserRouter } from "./routes/current-user";
import { signInRouter } from "./routes/signin";
import { signOutRouter } from "./routes/signout";
import { signUpRouter } from "./routes/signup";
import { errorHandler } from "./middlewares/error-handlers";
import { NotFoundError } from "./errors/not-found-error";

import mongoose from "mongoose";
import cookieSession from "cookie-session";

const app = express();
app.set("trust proxy", true);
app.use(json());
app.use(
  cookieSession({
    //JWT is already encrypted
    signed: false, //no need to add signature to cookies
    secure: true, //Cookie is only used when visiting over HTTPS connection(not http)
  })
);
app.use(currentUserRouter);
app.use(signInRouter);
app.use(signUpRouter);
app.use(signOutRouter);
//npm install express-async-errors
app.all("*", async (req, res, next) => {
  throw new NotFoundError();
});
app.use(errorHandler);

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
