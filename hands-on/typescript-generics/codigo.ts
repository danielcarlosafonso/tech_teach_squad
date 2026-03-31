// TypeScript Generics
// Conceitos: Introdução a TypeScript Generics, Sistema de Tipos Estáticos, Generics e Genéricos

interface TypescriptGenericsProps {
  id: number;
  nome: string;
  descricao?: string;
  ativo: boolean;
  criadoEm: Date;
}

interface CreateTypescriptGenericsDTO {
  nome: string;
  descricao?: string;
}

class TypescriptGenericsService {
  private items: Map<number, TypescriptGenericsProps> = new Map();
  private nextId: number = 1;

  criar(data: CreateTypescriptGenericsDTO): TypescriptGenericsProps {
    const novoItem: TypescriptGenericsProps = {
      id: this.nextId++,
      nome: data.nome,
      descricao: data.descricao,
      ativo: true,
      criadoEm: new Date()
    };
    this.items.set(novoItem.id, novoItem);
    return novoItem;
  }

  listar(ativo?: boolean): TypescriptGenericsProps[] {
    const all = Array.from(this.items.values());
    if (ativo === undefined) return all;
    return all.filter(item => item.ativo === ativo);
  }

  buscarPorId(id: number): TypescriptGenericsProps | undefined {
    return this.items.get(id);
  }

  atualizar(id: number, data: Partial<CreateTypescriptGenericsDTO>): boolean {
    const item = this.items.get(id);
    if (!item) return false;
    
    const atualizado = { ...item, ...data };
    this.items.set(id, atualizado);
    return true;
  }

  deletar(id: number, soft: boolean = true): boolean {
    const item = this.items.get(id);
    if (!item) return false;
    
    if (soft) {
      item.ativo = false;
      this.items.set(id, item);
    } else {
      this.items.delete(id);
    }
    return true;
  }
}

// Exemplo de uso
const service = new TypescriptGenericsService();
const item1 = service.criar({ nome: 'Exemplo 1', descricao: 'Primeiro' });
const item2 = service.criar({ nome: 'Exemplo 2' });

console.log('Criado:', item1);
console.log('Lista:', service.listar());