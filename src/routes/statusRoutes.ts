import { Router } from "express";
import { StatusController } from "../controllers/StatusController";

const router = Router();

router.get("/", StatusController.index);
router.get("/:id", StatusController.show);
router.post("/", StatusController.store);
router.put("/:id", StatusController.update);
router.delete("/:id", StatusController.destroy);

export default router;
