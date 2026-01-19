import { sequelize } from "../config/database.js";

export async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conectado ao Neon com sucesso");
  } catch (error) {
    console.error("❌ Erro ao conectar no Neon:", error);
    process.exit(1);
  }
}
