import type { Request, Response, NextFunction } from "express";
import axios from "axios";

import throwError from "../utils/errorObject.js";
import HttpStatus from "../utils/httpStatusCodes.js";

import type { IPaymentRepository } from "../repositories/IPaymentRepository.js";
import paymentRepository from "../repositories/paymentRepository.js";

class PaymentController {
  constructor(private paymentRepo: IPaymentRepository) {}

  initiatePayment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = req.params.orderId;
      if (!orderId)
        return next(throwError("paramter data for orderId is missing", HttpStatus.BAD_REQUEST));

      const userId = req.headers["x-user-id"] as string;
      if (!userId)
        return next(
          throwError("User ID is not found!", HttpStatus.BAD_REQUEST)
        );

      let existingPayment = await this.paymentRepo.getPaymentByField({
        orderId,
        userId,
      });
      let payment =
        existingPayment || (await this.paymentRepo.create(userId, orderId));

      const orderService = process.env.ORDER_SERVICE;
      const response = await axios.patch(
        `${orderService}/order/${orderId}/complete`,
        {
          paymentId: payment.id,
        }
      );

      const resBody = response.data;
      if (!resBody.success) {
        return next(
          throwError(
            "Error from order-service",
            HttpStatus.BAD_REQUEST,
            resBody.message
          )
        );
      }

      res.status(HttpStatus.OK).json({
        success: true,
        message: "Order was updated with the new payment",
        data: {
          payment,
          order: resBody.data,
        },
      });
    } catch (err: any) {
      return next(
        throwError(
          "Failed to communicate with order service",
          HttpStatus.SERVICE_UNAVAILABLE,
          err.message
        )
      );
    }
  }

  getPaymentById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const paymentId = req.params.paymentId;
      if (!paymentId)
        return next(throwError("paramter data for paymentId is missing", HttpStatus.BAD_REQUEST))

      const payment = await this.paymentRepo.getPaymentById(paymentId);
      if (!payment) {
        return next(throwError("Payment not found!", HttpStatus.NOT_FOUND));
      }

      res.status(HttpStatus.OK).json({
        success: true,
        message: "Payment found!",
        data: payment,
      });
    } catch (err) {
      next(err);
    }
  }

  getAllPayment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payments = await this.paymentRepo.getAllPayments();
      res.status(HttpStatus.OK).json({
        success: true,
        message: "Orders retrieved!",
        data: payments,
      });
    } catch (err) {
      next(err);
    }
  }
}

export default new PaymentController(paymentRepository);
