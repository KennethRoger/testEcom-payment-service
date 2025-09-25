import { Router } from "express";
const router = Router();
import paymentController from "../controllers/paymentController.js";

router.post("/:orderId", paymentController.initiatePayment);
router.get("/:paymentId", paymentController.getPaymentById);
router.get("/", paymentController.getAllPayment);

export default router;
