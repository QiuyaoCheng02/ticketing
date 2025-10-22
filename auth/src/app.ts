import express from "express";
import "express-async-errors";
import { json } from "body-parser";
import { currentUserRouter } from "./routes/current-user";
import { signInRouter } from "./routes/signin";
import { signOutRouter } from "./routes/signout";
import { signUpRouter } from "./routes/signup";
import { errorHandler } from "./middlewares/error-handlers";
import { NotFoundError } from "./errors/not-found-error";

import cookieSession from "cookie-session";

const app = express();
app.set("trust proxy", true);
app.use(json());
app.use(
  cookieSession({
    //JWT is already encrypted
    signed: false, //no need to add signature to cookies
    secure: process.env.NODE_ENV !== "test",
    // secure is false when in test environment
    //secure: Cookie is only used when visiting over HTTPS connection(not http)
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
export { app };
