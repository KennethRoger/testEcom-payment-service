import type { IPaymentRepository, PaymentDocument } from "./IPaymentRepository.js";

import Payment from "../models/mysql/payment/model.js"

class PaymentRepository implements IPaymentRepository {
  async create(userId: string, orderId: number | string): Promise<PaymentDocument> {
    return Payment.create({ userId, orderId });
  }

  async getPaymentById(paymentId: number | string): Promise<PaymentDocument | null> {
    return Payment.findByPk(paymentId);
  }

  async getPaymentByField(field: any): Promise<PaymentDocument | null> {
    return Payment.findOne({ where: field });
  }

  async getAllPayments(): Promise<PaymentDocument[]> {
    return Payment.findAll();
  }
}

export default new PaymentRepository();