export enum enumNivelAcesso {
      DESPACHANTE = 0,         // 0 - Apenas consulta (GET)
      OPERADOR_PORTUARIO = 1,  // 1 - Operador (mantém produtos, cargas e despachantes)
      INSPETOR_QUALIDADE = 2,  // 2
      RESPONSAVEL_TECNICO = 3, // 3
      GESTOR_OPERACIONAL = 4,  // 4
      ADMINISTRADOR = 5,       // 5 - Acesso total
}