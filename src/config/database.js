import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const BASE_URL = process.env.BASE_URL_DB;

if (!BASE_URL) {
  throw new Error("❌ BASE_URL_DB não definida no arquivo .env");
}

export const sequelize = new Sequelize(BASE_URL, {
  dialect: "postgres",
  logging: false, // troque para console.log se quiser ver SQL
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Neon
    },
  },
  pool: {
    max: 5,
    min: 0,
    idle: 10000,
    acquire: 30000,
  },
});
