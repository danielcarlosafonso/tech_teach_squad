// React Hooks
// Conceitos: Introdução a React Hooks, Principais Recursos de React Hooks, Aplicações Práticas de React Hooks

interface ReactHooksProps {
  id: number;
  nome: string;
  descricao?: string;
  ativo: boolean;
  criadoEm: Date;
}

interface CreateReactHooksDTO {
  nome: string;
  descricao?: string;
}

class ReactHooksService {
  private items: Map<number, ReactHooksProps> = new Map();
  private nextId: number = 1;

  criar(data: CreateReactHooksDTO): ReactHooksProps {
    const novoItem: ReactHooksProps = {
      id: this.nextId++,
      nome: data.nome,
      descricao: data.descricao,
      ativo: true,
      criadoEm: new Date()
    };
    this.items.set(novoItem.id, novoItem);
    return novoItem;
  }

  listar(ativo?: boolean): ReactHooksProps[] {
    const all = Array.from(this.items.values());
    if (ativo === undefined) return all;
    return all.filter(item => item.ativo === ativo);
  }

  buscarPorId(id: number): ReactHooksProps | undefined {
    return this.items.get(id);
  }

  atualizar(id: number, data: Partial<CreateReactHooksDTO>): boolean {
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
const service = new ReactHooksService();
const item1 = service.criar({ nome: 'Exemplo 1', descricao: 'Primeiro' });
const item2 = service.criar({ nome: 'Exemplo 2' });

console.log('Criado:', item1);
console.log('Lista:', service.listar());