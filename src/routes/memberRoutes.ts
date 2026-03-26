import { Router } from "express";
import { MemberController } from "../controllers/MemberController";

const router = Router();

router.get("/", MemberController.index);
router.get("/:id", MemberController.show);
router.post("/", MemberController.store);
router.put("/:id", MemberController.update);
router.delete("/:id", MemberController.destroy);

export default router;
