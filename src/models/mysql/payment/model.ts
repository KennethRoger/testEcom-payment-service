import { DataTypes } from "sequelize";
import sequelize from "../connectDB.js";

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

export default Payment;