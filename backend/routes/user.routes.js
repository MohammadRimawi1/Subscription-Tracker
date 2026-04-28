import { Router } from "express";
import authorize from '../middlewares/auth.middleware.js';
import { createUser, getUser, getUsers } from "../controllers/user.controller.js";

const useRouter = Router();

useRouter.get("/", getUsers);

useRouter.get("/:id", authorize, getUser);

useRouter.post("/", createUser);

useRouter.put("/:id", (req, res) => {
  res.send({ title: "Update user" });
});

useRouter.delete("/:id", (req, res) => {
  res.send({ title: "Delete user" });
});

export default useRouter;