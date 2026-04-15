import { Router } from "express";
import {
  createStudent,
  deleteStudent,
  getAllStudent,
  getOneStudent,
  updateStudent,
} from "../controllers/studentControllers.js";

const router = Router();

router.get("/", getAllStudent);
router.post("/", createStudent);
router.get("/:id", getOneStudent);
router.delete("/:id", deleteStudent);
router.patch("/:id", updateStudent)

export default router;
