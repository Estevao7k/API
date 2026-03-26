import { Router } from "express";
import { ItemStatusController } from "../controllers/ItemStatusController";

const router = Router();

router.get("/", ItemStatusController.index);
router.get("/:id", ItemStatusController.show);
router.post("/", ItemStatusController.store);
router.put("/:id", ItemStatusController.update);
router.delete("/:id", ItemStatusController.destroy);

export default router;
