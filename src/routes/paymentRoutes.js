const express = require("express");
const { initiatePayment, getPaymentById, getAllPayment } = require("../controllers/paymentController");
const router = express();

router.post("/:orderId", initiatePayment);
router.get(":paymentId", getPaymentById);
router.get("/", getAllPayment);

module.exports = router;