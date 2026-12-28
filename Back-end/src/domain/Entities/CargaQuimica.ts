import { IProdutoQuimico } from "./Domain Interfaces/IProdutoQuimico";
import { IHistorico } from "./Aggregate Interfaces/IHistorico";
import { Historico, AtualizacaoHistorico } from "./Historico";
import { ICargaQuimica} from "./Domain Interfaces/ICargaQuimica";
import {IUsuario} from "./Domain Interfaces/IUsuario";
import { EspacoArmazenamento } from "./AreaArmazenamento";
import { enumStatusCarga } from "../enums/enumStatusCarga";
import { IDocumentoCarga } from "./Aggregate Interfaces/IDocumentoCarga";

export class CargaQuimica implements ICargaQuimica {
      id = '';
      codigoCarga = '';
      status = enumStatusCarga.EMPTY;
      listaProduto = [] as IProdutoQuimico[];
      unidadeMedida = '';
      origemCarga = '';
      destinoCarga = '';
      histórico = {} as IHistorico;
      listaDocumentosCarga = [] as IDocumentoCarga[];
      responsavelTecnico = {} as IUsuario;
      espacoArmazenamento = {} as EspacoArmazenamento;
      quantidade = 1;
      dataEntrada?: Date | string;
      dataCriacao?: Date | string;
      dataAtualizacao?: Date | string;

      constructor(
            _id: string,
            _codigoCarga: string,
            _responsavelTecnico: IUsuario,
            _origemCarga: string,
            _destinoCarga: string,
            _produtoQuimico: IProdutoQuimico,
            _quantidade: number = 1,
            _unidadeMedida: string = ""
      ) {
            this.id = _id;
            this.codigoCarga = _codigoCarga;
            this.responsavelTecnico = _responsavelTecnico;
            this.origemCarga = _origemCarga;
            this.destinoCarga = _destinoCarga;
            this.quantidade = _quantidade;
            this.unidadeMedida = _unidadeMedida;
            this.status = enumStatusCarga.REGISTRADA;
            this.dataEntrada = new Date();
            this.dataCriacao = new Date();
            this.dataAtualizacao = new Date();

            if (_produtoQuimico && _produtoQuimico.statusAtivo != false) {
                  this.listaProduto.push(_produtoQuimico);
                  this.histórico = new Historico();
                  this.histórico.listaAtualizacoes.push(
                        new AtualizacaoHistorico(new Date(), "Carga registrada", enumStatusCarga.EMPTY, enumStatusCarga.REGISTRADA)
                  );
            } else {
                  throw new Error("Produto químico não está ativo ou não foi informado.");
            }
      }
}