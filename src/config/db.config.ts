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
        force: false, // Drop all tables and recreate them.
        alter: false, // Alter tables to fit models.
      });
      console.log("Database connected successfully.");
    } catch (error) {
      console.error("Unable to connect to the database:", error);
      process.exit(1);
    }
  };

  export default sequelize;
