import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { sequelize } from "./config/database.js";
import { Produto } from "./models/Produto.js";
import { Contato } from "./models/Contato.js";

dotenv.config();

const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number(process.env.PORT) || 5000;

const app = express();

// Configuração do CORS
const allowedOrigins = [
  "http://localhost:5173", // Vite padrão
  "http://127.0.0.1:5173",
  "http://localhost:3000", // CRA, se usar
];

app.use(
  cors({
    origin: (origin, callback) => {
      // permite chamadas sem origin (Postman, curl)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API de Produtos funcionando 🚀");
});

// PRODUTOS

// Buscar produtos
app.get("/produtos", async (req, res) => {
  try {
    const produtos = await Produto.findAll();

    return res.status(200).json({
      mensagem: "Sucesso ao trazer os produtos!",
      size: produtos.length,
      data: produtos,
    });
  } catch (err) {
    console.error(err);

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        erro: err.errors.map((e) => e.message),
      });
    }

    return res.status(500).json({ erro: "Erro ao buscar produto" });
  }
});

// Buscar produto por ID
app.get("/produto/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const produto = await Produto.findByPk(id);

    if (!produto) {
      console.log(`❌ Produto ID ${id} não encontrado`);
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    console.log(`🔎 Produto ID ${id} encontrado!`);
    return res.status(200).json({
      mensagem: "Produto encontrado com sucesso!",
      data: produto,
    });
  } catch (err) {
    console.error("💥 Erro ao buscar por ID:", err);
    return res.status(500).json({ erro: "Erro interno ao buscar produto" });
  }
});

// Criar um produto
app.post("/produto", async (req, res) => {
  try {
    const payload = req.body;

    const produto = await Produto.create(payload);

    return res.status(201).json({
      mensagem: "Produto criado com sucesso!",
      data: produto,
    });
  } catch (err) {
    console.error(err);

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        erro: err.errors.map((e) => e.message),
      });
    }

    return res.status(500).json({ erro: "Erro ao criar produto" });
  }
});

// Criar vários produtos (Bulk Insert)
app.post("/produtos/lote", async (req, res) => {
  try {
    const payload = req.body;

    if (!Array.isArray(payload)) {
      return res.status(400).json({
        erro: "O corpo da requisição deve ser um array de produtos.",
      });
    }

    const produtos = await Produto.bulkCreate(payload, { validate: true });

    console.log(`📦 Inseridos ${produtos.length} produtos via bulkCreate`);

    return res.status(201).json({
      mensagem: "Produtos inseridos com sucesso!",
      quantidade: produtos.length,
      data: produtos,
    });
  } catch (err) {
    console.error("💥 Erro no bulk insert:", err);

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        erro: err.errors.map((e) => e.message),
      });
    }

    return res.status(500).json({ erro: "Erro ao inserir produtos" });
  }
});

// Atualizar produto
app.put("/produto/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    const produto = await Produto.findByPk(id);

    if (!produto) {
      console.log(`❌ Não existe produto com ID ${id}`);
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    await produto.update(payload);

    console.log(`✏️ Produto ID ${id} atualizado!`);

    return res.status(200).json({
      mensagem: "Produto atualizado com sucesso!",
      data: produto,
    });
  } catch (err) {
    console.error("💥 Erro ao atualizar:", err);

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        erro: err.errors.map((e) => e.message),
      });
    }

    return res.status(500).json({ erro: "Erro ao atualizar produto" });
  }
});

// Deletar produto
app.delete("/produto/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const produto = await Produto.findByPk(id);

    if (!produto) {
      console.log(`❌ Não existe produto com ID ${id}`);
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    await produto.destroy();

    console.log(`🗑️ Produto ID ${id} deletado!`);

    return res.status(200).json({
      mensagem: "Produto deletado com sucesso!",
    });
  } catch (err) {
    console.error("💥 Erro ao deletar:", err);
    return res.status(500).json({ erro: "Erro ao deletar produto" });
  }
});

// CONTATOS

// Buscar contatos
app.get("/contatos", async (req, res) => {
  try {
    const contatos = await Contato.findAll();

    return res.status(200).json({
      mensagem: "Sucesso ao trazer os contatos!",
      size: contatos.length,
      data: contatos,
    });
  } catch (err) {
    console.error(err);

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        erro: err.errors.map((e) => e.message),
      });
    }

    return res.status(500).json({ erro: "Erro ao buscar contato" });
  }
});

// Buscar contato por ID
app.get("/contato/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const contato = await Contato.findByPk(id);

    if (!contato) {
      console.log(`❌ Contato ID ${id} não encontrado`);
      return res.status(404).json({ erro: "Contato não encontrado" });
    }

    console.log(`🔎 Contato ID ${id} encontrado!`);
    return res.status(200).json({
      mensagem: "Contato encontrado com sucesso!",
      data: contato,
    });
  } catch (err) {
    console.error("💥 Erro ao buscar contato por ID:", err);
    return res.status(500).json({ erro: "Erro interno ao buscar contato" });
  }
});

// Criar um contato
app.post("/contato", async (req, res) => {
  try {
    const { nome, email, mensagem } = req.body;

    if (!nome || !email || !mensagem) {
      return res.status(400).json({
        erro: "nome, email e mensagem são obrigatórios",
      });
    }

    if (String(mensagem).length > 500) {
      return res.status(400).json({
        erro: "mensagem deve ter no máximo 500 caracteres",
      });
    }

    const contato = await Contato.create({ nome, email, mensagem });

    return res.status(201).json({
      mensagem: "Contato criado com sucesso!",
      data: contato,
    });
  } catch (err) {
    console.error(err);

    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        erro: err.errors.map((e) => e.message),
      });
    }

    return res.status(500).json({ erro: "Erro ao criar contato" });
  }
});


// START
(async () => {
  try {
    await sequelize.authenticate();
    console.log("🎉 Conectado ao Postgres Neon com sucesso!");

    // cria/atualiza tabelas automaticamente (DEV)
    await sequelize.sync({ alter: true });
    console.log("📦 Modelos sincronizados com o banco!");

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://${HOST}:${PORT}`);
    });
  } catch (err) {
    console.error("Erro ao iniciar o servidor:", err);
    process.exit(1);
  }
})();
