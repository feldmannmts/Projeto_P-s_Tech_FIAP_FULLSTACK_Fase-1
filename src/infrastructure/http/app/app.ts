// src/infrastructure/http/app/app.ts
import express from "express";
import cors from "cors";
import { produtoRoutes } from "../routes/ProdutoRoutes";
import { cargaRoutes } from "../routes/CargaRoutes";
import { administradorRoutes, operadorRoutes, despachanteRoutes } from "../routes/UsuarioRoutes";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "../swagger";

export const app = express();

// 1. CORS (permite comunicação com o front-end React) e leitura de JSON
app.use(cors());
app.use(express.json());

// 2. Middleware de Logs e Observabilidade
app.use((req, res, next) => {
      const inicio = Date.now();
      res.on("finish", () => {
            const duracao = Date.now() - inicio;
            console.log(
                  `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> Status: ${res.statusCode} (${duracao}ms)`
            );
      });
      next();
});

// 3. Registro das Rotas
app.use("/administradores", administradorRoutes);
app.use("/operadores", operadorRoutes);
app.use("/despachantes", despachanteRoutes);
app.use("/produtos-quimicos", produtoRoutes);
app.use("/cargas-quimicas", cargaRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));