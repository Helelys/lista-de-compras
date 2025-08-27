# 📝 Lista de Compras

Uma aplicação web moderna e responsiva para gerenciar listas de compras, desenvolvida com HTML5, CSS3 e JavaScript puro seguindo o padrão MVC (Model-View-Controller).

## 🚀 Funcionalidades

### ✨ Principais
- **Adicionar itens** com nome, categoria e quantidade
- **Marcar itens como comprados** com registro de preço
- **Editar itens** existentes (nome, categoria, quantidade)
- **Excluir itens** individualmente
- **Ordenação** por nome, categoria ou status
- **Persistência de dados** usando LocalStorage
- **Interface responsiva** para dispositivos móveis e desktop

### 🎯 Categorias Disponíveis
- Frutas e Verduras
- Carnes
- Laticínios
- Padaria
- Limpeza
- Higiene
- Outros

### 💰 Controle Financeiro
- Registro de preços dos itens comprados
- Cálculo automático do total gasto
- Visualização clara dos gastos

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Arquitetura**: Padrão MVC (Model-View-Controller)
- **Armazenamento**: LocalStorage do navegador
- **Design**: CSS com variáveis customizáveis e design responsivo
- **Compatibilidade**: Navegadores modernos (Chrome, Firefox, Safari, Edge)

## 📁 Estrutura do Projeto

```
02. Lista de compras/
├── css/
│   └── style.css          # Estilos da aplicação
├── index/
│   └── index.html         # Página principal
├── js/
│   └── script.js          # Lógica da aplicação
└── README.md              # Esta documentação
```

## 🏗️ Arquitetura MVC

### Model (`ShoppingListModel`)
- Gerencia os dados da aplicação
- Implementa operações CRUD (Create, Read, Update, Delete)
- Gerencia persistência no LocalStorage
- Validações de dados
- Estatísticas e relatórios

### View (`ShoppingListView`)
- Renderiza a interface do usuário
- Gerencia modais e formulários
- Atualiza a visualização dos dados
- Responsável pela apresentação

### Controller (`ShoppingListController`)
- Coordena as interações entre Model e View
- Gerencia eventos da interface
- Implementa a lógica de negócio
- Controla o fluxo da aplicação

## 🚀 Como Usar

### 1. Abertura da Aplicação
- Abra o arquivo `index/index.html` em qualquer navegador moderno
- A aplicação carregará automaticamente e estará pronta para uso

### 2. Adicionando Itens
1. Preencha o campo "Nome do item"
2. Selecione uma categoria
3. Defina a quantidade
4. Clique em "Adicionar"

### 3. Gerenciando Itens
- **Comprar**: Clique em "Comprar" e insira o preço pago
- **Editar**: Clique em "Editar" para modificar nome, categoria ou quantidade
- **Excluir**: Clique em "Excluir" para remover o item
- **Desfazer**: Para itens comprados, clique em "Desfazer" para voltar ao status anterior

### 4. Organização
- Use o seletor de ordenação para organizar por nome, categoria ou status
- Visualize o total gasto na seção superior
- Separe itens pendentes dos já comprados

## ⌨️ Atalhos de Teclado

- **Ctrl + N**: Foca no campo de nome do item
- **Ctrl + L**: Limpa toda a lista
- **ESC**: Fecha modais abertos

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- **Desktop**: Layout otimizado para telas grandes
- **Tablet**: Adaptação para telas médias
- **Mobile**: Interface otimizada para dispositivos móveis

## 💾 Armazenamento

- **LocalStorage**: Dados são salvos automaticamente no navegador
- **Persistência**: Lista mantida entre sessões
- **Backup**: Funcionalidade de exportação/importação disponível

## 🔧 Funcionalidades Avançadas

### Estatísticas
- Total de itens na lista
- Quantidade de itens comprados
- Quantidade de itens pendentes
- Valor total gasto

### Ordenação Inteligente
- **Por Nome**: Ordem alfabética
- **Por Categoria**: Agrupamento por categoria
- **Por Status**: Itens pendentes primeiro

### Validações
- Nome obrigatório (máximo 50 caracteres)
- Categoria obrigatória
- Quantidade mínima de 1
- Preço não pode ser negativo

## 🎨 Personalização

### Cores e Estilos
- Variáveis CSS para fácil personalização
- Tema consistente com cores modernas
- Animações suaves e transições

### Layout
- Design limpo e minimalista
- Espaçamento consistente
- Tipografia legível

## 🚧 Funcionalidades Futuras

- [ ] Categorias personalizáveis
- [ ] Sistema de busca/filtro
- [ ] Histórico de compras
- [ ] Comparação de preços
- [ ] Listas compartilhadas
- [ ] Notificações
- [ ] Modo offline
- [ ] Sincronização em nuvem

## 🐛 Solução de Problemas

### Item não aparece na lista
- Verifique se todos os campos obrigatórios foram preenchidos
- Recarregue a página para verificar se há problemas de cache

### Dados não são salvos
- Verifique se o LocalStorage está habilitado no navegador
- Tente usar um navegador diferente

### Interface não carrega corretamente
- Verifique se todos os arquivos estão na estrutura correta
- Use um navegador moderno e atualizado

## 📋 Requisitos do Sistema

- **Navegador**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **JavaScript**: Habilitado
- **LocalStorage**: Suportado
- **Resolução**: Mínima 320px de largura

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Implemente as mudanças
4. Teste em diferentes navegadores
5. Envie um pull request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Desenvolvimento

### Estrutura do Código
- **Modular**: Código organizado em classes bem definidas
- **Manutenível**: Fácil de modificar e estender
- **Documentado**: Comentários explicativos em português
- **Padrões**: Segue boas práticas de desenvolvimento

### Testes
- Teste manual em diferentes navegadores
- Verificação de responsividade
- Validação de funcionalidades principais

## 📞 Suporte

Para dúvidas ou problemas:
- Verifique esta documentação
- Teste em diferentes navegadores
- Verifique o console do navegador para erros

---

**Desenvolvido com ❤️ usando tecnologias web modernas**
