const { DataTypes } = require("sequelize");
const sequelize = require("../connectDB");

const Payment = sequelize.define("Payment", {
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  orderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  // status: {
  //   type: DataTypes.ENUM("pending", "shipped", "delivered", "cancelled"),
  //   defaultValue: "pending",
  //   allowNull: false,
  // },
});

module.exports = Payment;