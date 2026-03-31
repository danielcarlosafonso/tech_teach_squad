// arrow functions no javascritp
// Conceitos: Introdução a arrow functions no javascritp, Principais Recursos de arrow functions no javascritp, Aplicações Práticas de arrow functions no javascritp

public class ArrowFunctionsNoJavascritp {
    private int id;
    private String nome;
    private String descricao;
    private boolean ativo;
    
    public ArrowFunctionsNoJavascritp(int id, String nome, String descricao) {
        this.id = id;
        this.nome = nome;
        this.descricao = descricao;
        this.ativo = true;
    }
    
    // Getters e Setters
    public int getId() { return id; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public boolean isAtivo() { return ativo; }
    public void setAtivo(boolean ativo) { this.ativo = ativo; }
    
    @Override
    public String toString() {
        return String.format("ID: %d, Nome: %s, Ativo: %b", id, nome, ativo);
    }
    
    public static void main(String[] args) {
        ArrowFunctionsNoJavascritpService service = new ArrowFunctionsNoJavascritpService();
        service.criar("Exemplo 1", "Descrição 1");
        service.criar("Exemplo 2", "Descrição 2");
        System.out.println(service.listar());
    }
}

class ArrowFunctionsNoJavascritpService {
    private Map<Integer, ArrowFunctionsNoJavascritp> itens = new HashMap<>();
    private int nextId = 1;
    
    public ArrowFunctionsNoJavascritp criar(String nome, String descricao) {
        ArrowFunctionsNoJavascritp item = new ArrowFunctionsNoJavascritp(nextId++, nome, descricao);
        itens.put(item.getId(), item);
        return item;
    }
    
    public List<ArrowFunctionsNoJavascritp> listar() {
        return new ArrayList<>(itens.values());
    }
}