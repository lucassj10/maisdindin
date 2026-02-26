export type TipoTransacao = 'entrada' | 'saida' | 'ambos';

/**
 * Categoria global — armazenada em /categorias/{categoriaId}
 * Somente leitura para o usuário (write: false nas Firestore Rules)
 */
export interface Categoria {
  id: string;
  nome: string;
  icone: string;   // emoji
  cor: string;     // hex, ex: "#FF6B6B"
  tipo: TipoTransacao;
  isCustom: false;
}

/**
 * Categoria customizada — armazenada em /users/{userId}/categorias/{categoriaId}
 * Criada pelo próprio usuário, leitura e escrita liberadas para o dono
 */
export interface CategoriaCustom {
  id: string;
  nome: string;
  icone: string;   // emoji escolhido pelo usuário
  cor: string;     // hex escolhido pelo usuário
  tipo: TipoTransacao;
  isCustom: true;
  criadaEm: string; // ISO 8601
}

/** União dos dois tipos — usada na UI para exibir todas as categorias */
export type CategoriaUnion = Categoria | CategoriaCustom;
