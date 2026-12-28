import bcrypt from "bcryptjs";
import { IUsuarioRepository } from "../../../adapters/repositories/RepositorieUsuarios";
import { PerfilUsuario, UsuarioData } from "../../../domain/Entities/Usuarios_E_Perfis";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import { CadastrarUsuarioInputDTO, UsuarioOutputDTO } from "../../DTO/usuarioDTO";

function obterMetadadosPerfil(nivel: enumNivelAcesso): { nome: string; descricao: string } {
      switch (nivel) {
            case enumNivelAcesso.ADMINISTRADOR:
                  return { nome: "ADMINISTRADOR", descricao: "Acesso total ao sistema QuimiPort" };
            case enumNivelAcesso.OPERADOR_PORTUARIO:
                  return { nome: "OPERADOR", descricao: "Gerencia produtos, cargas e despachantes" };
            case enumNivelAcesso.DESPACHANTE:
            default:
                  return { nome: "DESPACHANTE", descricao: "Consulta produtos e cargas químicas" };
      }
}

export class CadastrarUsuario {
      constructor(private _usuarioRepository: IUsuarioRepository) {}

      public async executar(
            dto: CadastrarUsuarioInputDTO,
            nivelAlvo: enumNivelAcesso
      ): Promise<UsuarioOutputDTO> {
            if (!dto.nome || !dto.email || !dto.login || !dto.senha) {
                  throw new Error("Nome, email, login e senha são obrigatórios.");
            }

            const existenteLogin = await this._usuarioRepository.buscarPorLogin(dto.login);
            if (existenteLogin) {
                  throw new Error("CONFLITO: Já existe um usuário cadastrado com este login.");
            }

            const existenteEmail = await this._usuarioRepository.buscarPorEmail(dto.email);
            if (existenteEmail) {
                  throw new Error("CONFLITO: Já existe um usuário cadastrado com este email.");
            }

            const senhaHash = await bcrypt.hash(dto.senha, 10);
            const meta = obterMetadadosPerfil(nivelAlvo);
            const perfil = new PerfilUsuario(meta.nome, meta.descricao, nivelAlvo);
            const novoUsuario = new UsuarioData(dto.nome, dto.email, dto.login, senhaHash, perfil);

            await this._usuarioRepository.salvar(novoUsuario);
            return new UsuarioOutputDTO(novoUsuario);
      }
}