import { Router } from "express";
import statusRoutes from "./statusRoutes";
import memberRoutes from "./memberRoutes";
import categoryRoutes from "./categoryRoutes";
import itemStatusRoutes from "./itemStatusRoutes";
import itemRoutes from "./itemRoutes";

const router = Router();

router.use("/statuses", statusRoutes);
router.use("/members", memberRoutes);
router.use("/categories", categoryRoutes);
router.use("/item-statuses", itemStatusRoutes);
router.use("/items", itemRoutes);

export default router;
