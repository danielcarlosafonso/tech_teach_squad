// conceito da linguagem Go
// Conceitos: Introdução a conceito da linguagem Go, Principais Recursos de conceito da linguagem Go, Aplicações Práticas de conceito da linguagem Go

package main

import (
	"fmt"
	"sync"
)

type ConceitoDaLinguagemGo struct {
	ID          uint
	Nome        string
	Descricao   string
	Ativo       bool
}

type ConceitoDaLinguagemGoService struct {
	mu    sync.RWMutex
	items map[uint]*ConceitoDaLinguagemGo
	nextID uint
}

func NewConceitoDaLinguagemGoService() *ConceitoDaLinguagemGoService {
	return &ConceitoDaLinguagemGoService{
		items:  make(map[uint]*ConceitoDaLinguagemGo),
		nextID: 1,
	}
}

func (s *ConceitoDaLinguagemGoService) Criar(nome, descricao string) *ConceitoDaLinguagemGo {
	s.mu.Lock()
	defer s.mu.Unlock()

	item := &ConceitoDaLinguagemGo{
		ID:        s.nextID,
		Nome:      nome,
		Descricao: descricao,
		Ativo:     true,
	}
	s.items[item.ID] = item
	s.nextID++
	return item
}

func (s *ConceitoDaLinguagemGoService) Listar() []*ConceitoDaLinguagemGo {
	s.mu.RLock()
	defer s.mu.RUnlock()

	result := make([]*ConceitoDaLinguagemGo, 0, len(s.items))
	for _, item := range s.items {
		result = append(result, item)
	}
	return result
}

func main() {
	service := NewConceitoDaLinguagemGoService()
	
	item1 := service.Criar("Exemplo 1", "Descrição 1")
	item2 := service.Criar("Exemplo 2", "Descrição 2")
	
	fmt.Printf("Criado: %+v\n", item1)
	fmt.Printf("Lista: %+v\n", service.Listar())
}