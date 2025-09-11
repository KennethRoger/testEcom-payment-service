const { DataTypes } = require("sequelize");
const sequelize = require("../connectDB");

const Payment = sequelize.define(
  "Payment",
  {
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["userId", "orderId"],
      },
    ],
  }
);

module.exports = Payment;
