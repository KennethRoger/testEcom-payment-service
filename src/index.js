require("dotenv").config();

const express = require("express");
const app = express();

const sequelize = require("./models/mysql/connectDB");

const errorHandler = require("./middlewares/errorHandler");
const paymentRoutes = require("./routes/paymentRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>Hello from payment service</h1>");
});

const PORT = process.env.PORT;

app.use("/payment", paymentRoutes);
app.use(errorHandler);

(async () => {
  try {
    await sequelize.authenticate();
    console.log("DB connection established!");

    await sequelize.sync({ alter: true });
    console.log("Models synchronized with DB!");

    app.listen(PORT, (err) => {
      if (err) {
        console.error("Failed to listen to port ", PORT);
        return;
      }
      console.log("Listening to port ", PORT);
    });
  } catch (err) {
    console.error("Unable to connect to DB: ", err);
  }
})();
