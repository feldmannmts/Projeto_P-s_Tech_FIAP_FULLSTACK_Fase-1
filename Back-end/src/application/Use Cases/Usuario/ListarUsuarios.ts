import { IUsuarioRepository } from "../../../adapters/repositories/RepositorieUsuarios";
import { enumNivelAcesso } from "../../../domain/enums/enumNivelAcesso";
import { ListaPaginadaUsuariosOutputDTO, UsuarioOutputDTO } from "../../DTO/usuarioDTO";

export class ListarUsuarios {
      constructor(private _usuarioRepository: IUsuarioRepository) {}

      public async executar(
            nivelAlvo: enumNivelAcesso,
            pagina: number = 1,
            limite: number = 10,
            filtroLogin?: string
      ): Promise<ListaPaginadaUsuariosOutputDTO> {
            const paginaSegura = pagina > 0 ? pagina : 1;
            const limiteSeguro = limite > 0 ? limite : 10;

            const resultado = await this._usuarioRepository.listarPorNivel(
                  nivelAlvo,
                  paginaSegura,
                  limiteSeguro,
                  filtroLogin
            );

            return {
                  itens: resultado.itens.map((u) => new UsuarioOutputDTO(u)),
                  total: resultado.total,
                  pagina: resultado.pagina,
                  limite: resultado.limite,
                  totalPaginas: Math.ceil(resultado.total / resultado.limite),
            };
      }
}