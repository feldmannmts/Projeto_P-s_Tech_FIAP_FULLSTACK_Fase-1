// src/infrastructure/database/seedAdmin.ts
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { inicializarBanco, pool } from "./connection";
import { UsuarioRepositoryPostgres } from "../../application/Ports/Repositories/RepositorieUsuarioPostgres";
import { PerfilUsuario, UsuarioData } from "../../domain/Entities/Usuarios_E_Perfis";
import { enumNivelAcesso } from "../../domain/enums/enumNivelAcesso";

dotenv.config();

async function seedAdmin() {
      await inicializarBanco();

      const repo = new UsuarioRepositoryPostgres();
      const loginAdmin = process.env.ADMIN_LOGIN || "admin";
      const emailAdmin = process.env.ADMIN_EMAIL || "admin@quimiport.com";
      const senhaAdmin = process.env.ADMIN_SENHA || "admin123";
      const nomeAdmin = process.env.ADMIN_NOME || "Administrador QuimiPort";

      const existente = await repo.buscarPorLogin(loginAdmin);
      if (existente) {
            console.log(`ℹ️ Administrador '${loginAdmin}' já existe no banco.`);
            await pool.end();
            return;
      }

      const senhaHash = await bcrypt.hash(senhaAdmin, 10);
      const perfil = new PerfilUsuario(
            "ADMINISTRADOR",
            "Acesso total ao sistema QuimiPort",
            enumNivelAcesso.ADMINISTRADOR
      );
      const admin = new UsuarioData(nomeAdmin, emailAdmin, loginAdmin, senhaHash, perfil);

      await repo.salvar(admin);
      console.log(`✅ Primeiro Administrador criado com sucesso! Login: '${loginAdmin}'`);
      await pool.end();
}

seedAdmin().catch((err) => {
      console.error("❌ Erro ao executar seed do administrador:", err);
      process.exit(1);
});