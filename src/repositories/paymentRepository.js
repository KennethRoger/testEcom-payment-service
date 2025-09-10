const Payment = require("../models/mysql/order/model");

class PaymentRepository {
  create(userId, orderId) {
    return Payment.create({ userId, orderId });
  }

  getPaymentById(paymentId) {
    return Payment.findByPk(orderId);
  }

  getAllPayments() {
    return Payment.findAll();
  }
}

module.exports = new PaymentRepository();