const axios = require("axios");

const throwError = require("../utils/errorObject");
const HttpStatus = require("../utils/httpStatusCodes");
const paymentRepo = require("../repositories/paymentRepository");

const initiatePayment = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const userId = req.headers["x-user-id"];
    if (!userId)
      return next(throwError("User ID is not found!", HttpStatus.BAD_REQUEST));
    
    const payment = await paymentRepo.create(userId, orderId);
    
    const orderService = process.env.ORDER_SERVICE;
    // EXTERNAL SERVICE CALL
    const response = await axios.patch(`${orderService}/order/${orderId}/complete`, {
      paymentId: payment.id
    });

    const resBody = response.data;
    if (!resBody.success) {
      return next(throwError("Error from order-service", HttpStatus.BAD_REQUEST, resBody.message))
    }

    res.status(HttpStatus.OK).json({
      success: true,
      message: "Order was updated with the new payment",
      data: {
        payment,
        order: resBody.data,
      }
    })
  } catch (err) {
    next(err);
  }
};

module.exports = { initiatePayment };
