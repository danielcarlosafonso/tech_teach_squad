# Python FastAPI
# Conceitos: Introdução a Python FastAPI, Sintaxe Limpa e Legibilidade, Programação Orientada a Objetos

from dataclasses import dataclass
from typing import List, Optional
from datetime import datetime
import json

@dataclass
class PythonFastapi:
    """Classe modelo para Python FastAPI"""
    id: int
    nome: str
    descricao: str
    ativo: bool = True
    criado_em: datetime = None
    
    def __post_init__(self):
        if self.criado_em is None:
            self.criado_em = datetime.now()
    
    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'nome': self.nome,
            'descricao': self.descricao,
            'ativo': self.ativo,
            'criado_em': self.criado_em.isoformat()
        }

class PythonFastapiRepository:
    """Repositório para gerenciamento de Python FastAPI"""
    
    def __init__(self):
        self._itens: List[PythonFastapi] = []
        self._next_id = 1
    
    def criar(self, nome: str, descricao: str) -> PythonFastapi:
        item = PythonFastapi(
            id=self._next_id,
            nome=nome,
            descricao=descricao
        )
        self._itens.append(item)
        self._next_id += 1
        return item
    
    def listar(self, ativo: Optional[bool] = None) -> List[PythonFastapi]:
        if ativo is None:
            return self._itens.copy()
        return [i for i in self._itens if i.ativo == ativo]
    
    def buscar_por_id(self, id: int) -> Optional[PythonFastapi]:
        for item in self._itens:
            if item.id == id:
                return item
        return None
    
    def atualizar(self, id: int, **kwargs) -> bool:
        item = self.buscar_por_id(id)
        if item:
            for key, value in kwargs.items():
                if hasattr(item, key):
                    setattr(item, key, value)
            return True
        return False
    
    def deletar(self, id: int, soft: bool = True) -> bool:
        item = self.buscar_por_id(id)
        if item:
            if soft:
                item.ativo = False
            else:
                self._itens.remove(item)
            return True
        return False

# Exemplo de uso
if __name__ == "__main__":
    repo = PythonFastapiRepository()
    
    # Criar itens
    item1 = repo.criar("Exemplo 1", "Primeiro item")
    item2 = repo.criar("Exemplo 2", "Segundo item")
    
    print(f"Criado: {item1.nome}")
    print(f"Lista: {[i.nome for i in repo.listar()]}")