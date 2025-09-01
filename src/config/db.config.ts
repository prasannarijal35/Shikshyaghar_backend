// // src/config/db.config.ts

// import { Sequelize } from "sequelize-typescript";
// import { Dialect } from "sequelize";
// import * as models from "@/models";
// import dotenv from "dotenv";

// // Load .env variables
// dotenv.config();

// // Validate required environment variables
// const requiredEnv = ["DB_HOST", "DB_PORT", "DB_USER", "DB_NAME", "DB_DIALECT"];
// for (const key of requiredEnv) {
//   if (!process.env[key]) {
//     throw new Error(`Missing required environment variable: ${key}`);
//   }
// }

// // Cast dialect safely
// const dialect = process.env.DB_DIALECT as Dialect;

// // Initialize Sequelize
// const sequelize = new Sequelize({
//   database: process.env.DB_NAME,
//   username: process.env.DB_USER,
//   password: process.env.DB_PASSWORD || "",
//   host: process.env.DB_HOST,
//   port: parseInt(process.env.DB_PORT || "3306", 10),
//   dialect,
//   models: Object.values(models),
//   logging: console.log,
//   dialectOptions: {
//     decimalNumbers: true,
//   },
// });

// // Test connection and sync
// export const connectDB = async () => {
//   try {
//     await sequelize.authenticate();
//     await sequelize.sync({
//       // force: true,
//       force: false, // Drop all tables and recreate them.
//       alter: true, // Alter tables to fit models.
//     });
//     console.log("Database connected successfully.");
//   } catch (error) {
//     console.error("Unable to connect to the database:", error);
//     process.exit(1);
//   }
// };

// export default sequelize;

import { ModelCtor, Sequelize } from "sequelize-typescript";
import { Dialect } from "sequelize";
import * as models from "@/models";

const sequelize = new Sequelize({
  database: process.env.DB_NAME,
  dialect: process.env.DB_DIALECT as Dialect,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  models: Object.values(models) as ModelCtor[],
  logging: console.log,
  dialectOptions: {
    decimalNumbers: true,
  },
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({
      force: false,
      // Drop all tables and recreate them.
      alter: true, // Alter tables to fit models.
    });
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

export default sequelize;
