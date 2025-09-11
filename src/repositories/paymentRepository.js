const Payment = require("../models/mysql/payment/model");

class PaymentRepository {
  create(userId, orderId) {
    return Payment.create({ userId, orderId });
  }

  getPaymentById(paymentId) {
    return Payment.findByPk(paymentId);
  }

  getPaymentByField(field) {
    return Payment.findOne({ where: field});
  }

  getAllPayments() {
    return Payment.findAll();
  }
}

module.exports = new PaymentRepository();