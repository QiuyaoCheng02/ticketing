import express from "express";

const router = express.Router();

router.post("/api/users/signout", (req, res) => {
  //ask browser to remove all tokens
  req.session = null;
  res.send({});
});

export { router as signOutRouter };
