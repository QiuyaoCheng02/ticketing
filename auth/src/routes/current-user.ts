import express from "express";
import { currentUser } from "../middlewares/current-user";
import { requireAuth } from "../middlewares/require-auth";

const router = express.Router();

router.get("/api/users/currentuser", currentUser, (req, res) => {
  //remove requireAuth middleware for test
  //currentUser is JSON payload
  res.send({ currentUser: req.currentUser || null });
});

export { router as currentUserRouter };
