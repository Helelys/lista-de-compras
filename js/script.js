// ===== MODELO DE DADOS (MODEL) =====
class ShoppingListModel {
    constructor() {
        this.items = [];
        this.storageKey = 'shoppingListItems';
        this.loadFromStorage();
    }

    // Carrega os dados do LocalStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                this.items = JSON.parse(stored);
            }
        } catch (error) {
            console.error('Erro ao carregar dados do localStorage:', error);
            this.items = [];
        }
    }

    // Salva os dados no LocalStorage
    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.items));
        } catch (error) {
            console.error('Erro ao salvar dados no localStorage:', error);
        }
    }

    // Gera um ID único para cada item
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Adiciona um novo item à lista
    addItem(name, category, quantity) {
        // Validações
        if (!name || !category || !quantity) {
            throw new Error('Todos os campos são obrigatórios');
        }

        if (name.length > 50) {
            throw new Error('Nome do produto não pode ter mais de 50 caracteres');
        }

        if (quantity < 1) {
            throw new Error('Quantidade deve ser maior que zero');
        }

        const newItem = {
            id: this.generateId(),
            name: name.trim(),
            category: category,
            quantity: parseInt(quantity),
            bought: false,
            price: 0,
            createdAt: new Date().toISOString()
        };

        this.items.push(newItem);
        this.saveToStorage();
        return newItem;
    }

    // Remove um item da lista
    removeItem(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            const removedItem = this.items.splice(index, 1)[0];
            this.saveToStorage();
            return removedItem;
        }
        return null;
    }

    // Atualiza um item existente
    updateItem(id, updates) {
        const item = this.items.find(item => item.id === id);
        if (!item) {
            throw new Error('Item não encontrado');
        }

        // Validações
        if (updates.name !== undefined) {
            if (!updates.name.trim()) {
                throw new Error('Nome do produto é obrigatório');
            }
            if (updates.name.length > 50) {
                throw new Error('Nome do produto não pode ter mais de 50 caracteres');
            }
            item.name = updates.name.trim();
        }

        if (updates.category !== undefined) {
            if (!updates.category) {
                throw new Error('Categoria é obrigatória');
            }
            item.category = updates.category;
        }

        if (updates.quantity !== undefined) {
            if (updates.quantity < 1) {
                throw new Error('Quantidade deve ser maior que zero');
            }
            item.quantity = parseInt(updates.quantity);
        }

        if (updates.bought !== undefined) {
            item.bought = updates.bought;
        }

        if (updates.price !== undefined) {
            if (updates.price < 0) {
                throw new Error('Preço não pode ser negativo');
            }
            item.price = parseFloat(updates.price) || 0;
        }

        item.updatedAt = new Date().toISOString();
        this.saveToStorage();
        return item;
    }

    // Marca um item como comprado
    markAsBought(id, price = 0) {
        return this.updateItem(id, { bought: true, price: parseFloat(price) || 0 });
    }

    // Marca um item como não comprado
    markAsNotBought(id) {
        return this.updateItem(id, { bought: false, price: 0 });
    }

    // Obtém todos os itens
    getAllItems() {
        return [...this.items];
    }

    // Obtém itens não comprados
    getPendingItems() {
        return this.items.filter(item => !item.bought);
    }

    // Obtém itens comprados
    getBoughtItems() {
        return this.items.filter(item => item.bought);
    }

    // Obtém um item específico por ID
    getItemById(id) {
        return this.items.find(item => item.id === id);
    }

    // Calcula o total dos itens comprados
    getTotalAmount() {
        return this.items
            .filter(item => item.bought)
            .reduce((total, item) => total + (item.price || 0), 0);
    }

    // Ordena os itens por critério especificado
    getSortedItems(sortBy = 'name') {
        const items = [...this.items];
        
        switch (sortBy) {
            case 'name':
                return items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
            
            case 'category':
                return items.sort((a, b) => {
                    if (a.category === b.category) {
                        return a.name.localeCompare(b.name, 'pt-BR');
                    }
                    return a.category.localeCompare(b.category, 'pt-BR');
                });
            
            case 'status':
                return items.sort((a, b) => {
                    if (a.bought === b.bought) {
                        return a.name.localeCompare(b.name, 'pt-BR');
                    }
                    return a.bought ? 1 : -1;
                });
            
            default:
                return items;
        }
    }

    // Limpa toda a lista
    clearAll() {
        this.items = [];
        this.saveToStorage();
    }

    // Obtém estatísticas da lista
    getStats() {
        const total = this.items.length;
        const bought = this.items.filter(item => item.bought).length;
        const pending = total - bought;
        const totalAmount = this.getTotalAmount();

        return {
            total,
            bought,
            pending,
            totalAmount
        };
    }

    // Exporta os dados para backup
    exportData() {
        return JSON.stringify({
            items: this.items,
            exportDate: new Date().toISOString(),
            version: '1.0'
        });
    }

    // Importa dados de backup
    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            if (data.items && Array.isArray(data.items)) {
                this.items = data.items;
                this.saveToStorage();
                return true;
            }
            throw new Error('Formato de dados inválido');
        } catch (error) {
            console.error('Erro ao importar dados:', error);
            return false;
        }
    }

    // Busca itens por nome
    searchItems(searchTerm) {
        if (!searchTerm.trim()) {
            return this.items;
        }

        const term = searchTerm.toLowerCase().trim();
        return this.items.filter(item => 
            item.name.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term)
        );
    }
}

// ===== CAMADA DE VISUALIZAÇÃO (VIEW) =====
class ShoppingListView {
    constructor() {
        this.pendingList = document.getElementById('pendingList');
        this.boughtList = document.getElementById('boughtList');
        this.totalAmount = document.getElementById('totalAmount');
        this.emptyPendingMessage = document.getElementById('emptyPendingMessage');
        this.emptyBoughtMessage = document.getElementById('emptyBoughtMessage');
        this.sortSelect = document.getElementById('sortSelect');
    }

    // Renderiza toda a interface
    render(items, sortBy = 'name') {
        const sortedItems = this.sortItems(items, sortBy);
        const pendingItems = sortedItems.filter(item => !item.bought);
        const boughtItems = sortedItems.filter(item => item.bought);

        this.renderPendingItems(pendingItems);
        this.renderBoughtItems(boughtItems);
        this.updateTotal();
        this.updateEmptyMessages(pendingItems.length, boughtItems.length);
    }

    // Ordena os itens conforme o critério
    sortItems(items, sortBy) {
        const sortedItems = [...items];
        
        switch (sortBy) {
            case 'name':
                return sortedItems.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
            
            case 'category':
                return sortedItems.sort((a, b) => {
                    if (a.category === b.category) {
                        return a.name.localeCompare(b.name, 'pt-BR');
                    }
                    return a.category.localeCompare(b.category, 'pt-BR');
                });
            
            case 'status':
                return sortedItems.sort((a, b) => {
                    if (a.bought === b.bought) {
                        return a.name.localeCompare(b.name, 'pt-BR');
                    }
                    return a.bought ? 1 : -1;
                });
            
            default:
                return sortedItems;
        }
    }

    // Renderiza os itens não comprados
    renderPendingItems(items) {
        this.pendingList.innerHTML = '';
        items.forEach(item => {
            const listItem = this.createItemElement(item, false);
            this.pendingList.appendChild(listItem);
        });
    }

    // Renderiza os itens comprados
    renderBoughtItems(items) {
        this.boughtList.innerHTML = '';
        items.forEach(item => {
            const listItem = this.createItemElement(item, true);
            this.boughtList.appendChild(listItem);
        });
    }

    // Cria um elemento de item da lista
    createItemElement(item, isBought = false) {
        const li = document.createElement('li');
        li.className = 'list-item';
        li.setAttribute('data-id', item.id);

        const content = document.createElement('div');
        content.className = 'item-content';

        const itemInfo = document.createElement('div');
        itemInfo.className = 'item-info';

        const itemName = document.createElement('div');
        itemName.className = 'item-name';
        itemName.textContent = item.name;

        const itemDetails = document.createElement('div');
        itemDetails.className = 'item-details';

        const categorySpan = document.createElement('span');
        categorySpan.className = 'item-category';
        categorySpan.textContent = item.category;

        const quantitySpan = document.createElement('span');
        quantitySpan.textContent = `Qtd: ${item.quantity}`;

        itemDetails.appendChild(categorySpan);
        itemDetails.appendChild(quantitySpan);

        if (isBought && item.price > 0) {
            const priceSpan = document.createElement('span');
            priceSpan.className = 'item-price';
            priceSpan.textContent = `R$ ${this.formatPrice(item.price)}`;
            itemDetails.appendChild(priceSpan);
        }

        itemInfo.appendChild(itemName);
        itemInfo.appendChild(itemDetails);

        const itemActions = document.createElement('div');
        itemActions.className = 'item-actions';

        if (isBought) {
            // Botão para desmarcar como comprado
            const unbuyBtn = document.createElement('button');
            unbuyBtn.className = 'btn btn-secondary btn-small';
            unbuyBtn.textContent = 'Desfazer';
            unbuyBtn.setAttribute('data-action', 'unbuy');
            unbuyBtn.setAttribute('data-id', item.id);
            itemActions.appendChild(unbuyBtn);
        } else {
            // Botão para marcar como comprado
            const buyBtn = document.createElement('button');
            buyBtn.className = 'btn btn-success btn-small';
            buyBtn.textContent = 'Comprar';
            buyBtn.setAttribute('data-action', 'buy');
            buyBtn.setAttribute('data-id', item.id);
            itemActions.appendChild(buyBtn);
        }

        // Botão de editar
        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-primary btn-small';
        editBtn.textContent = 'Editar';
        editBtn.setAttribute('data-action', 'edit');
        editBtn.setAttribute('data-id', item.id);
        itemActions.appendChild(editBtn);

        // Botão de excluir
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger btn-small';
        deleteBtn.textContent = 'Excluir';
        deleteBtn.setAttribute('data-action', 'delete');
        deleteBtn.setAttribute('data-id', item.id);
        itemActions.appendChild(deleteBtn);

        content.appendChild(itemInfo);
        content.appendChild(itemActions);
        li.appendChild(content);

        return li;
    }

    // Atualiza o total exibido
    updateTotal() {
        const total = shoppingModel.getTotalAmount();
        this.totalAmount.textContent = `R$ ${this.formatPrice(total)}`;
    }

    // Formata o preço para exibição
    formatPrice(price) {
        return price.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    // Atualiza as mensagens de lista vazia
    updateEmptyMessages(pendingCount, boughtCount) {
        this.emptyPendingMessage.classList.toggle('visible', pendingCount === 0);
        this.emptyBoughtMessage.classList.toggle('visible', boughtCount === 0);
    }

    // Limpa o formulário de adicionar item
    clearAddForm() {
        document.getElementById('itemName').value = '';
        document.getElementById('itemCategory').value = '';
        document.getElementById('itemQuantity').value = '1';
    }

    // Exibe mensagem de erro
    showError(message, element = null) {
        alert(message); // Método simples, pode ser melhorado com toast/modal
        if (element) {
            element.focus();
        }
    }

    // Exibe mensagem de sucesso
    showSuccess(message) {
        // Implementação simples, pode ser melhorada
        console.log('Sucesso:', message);
    }

    // Solicita confirmação do usuário
    confirm(message) {
        return confirm(message);
    }

    // Modal de edição
    showEditModal(item) {
        const modal = document.getElementById('editModal');
        const nameInput = document.getElementById('editItemName');
        const categorySelect = document.getElementById('editItemCategory');
        const quantityInput = document.getElementById('editItemQuantity');

        nameInput.value = item.name;
        categorySelect.value = item.category;
        quantityInput.value = item.quantity;

        modal.classList.add('show');
        nameInput.focus();

        return new Promise((resolve) => {
            const handleSubmit = (event) => {
                event.preventDefault();
                
                const updatedData = {
                    name: nameInput.value.trim(),
                    category: categorySelect.value,
                    quantity: parseInt(quantityInput.value)
                };

                modal.classList.remove('show');
                resolve(updatedData);
                cleanup();
            };

            const handleCancel = () => {
                modal.classList.remove('show');
                resolve(null);
                cleanup();
            };

            const cleanup = () => {
                document.getElementById('editItemForm').removeEventListener('submit', handleSubmit);
                document.getElementById('cancelEdit').removeEventListener('click', handleCancel);
                modal.querySelector('.close').removeEventListener('click', handleCancel);
            };

            document.getElementById('editItemForm').addEventListener('submit', handleSubmit);
            document.getElementById('cancelEdit').addEventListener('click', handleCancel);
            modal.querySelector('.close').addEventListener('click', handleCancel);
        });
    }

    // Modal de preço
    showPriceModal() {
        const modal = document.getElementById('priceModal');
        const priceInput = document.getElementById('itemPrice');

        priceInput.value = '';
        modal.classList.add('show');
        priceInput.focus();

        return new Promise((resolve) => {
            const handleSubmit = (event) => {
                event.preventDefault();
                
                const price = parseFloat(priceInput.value) || 0;
                
                modal.classList.remove('show');
                resolve(price);
                cleanup();
            };

            const handleCancel = () => {
                modal.classList.remove('show');
                resolve(null);
                cleanup();
            };

            const cleanup = () => {
                document.getElementById('priceForm').removeEventListener('submit', handleSubmit);
                document.getElementById('cancelPrice').removeEventListener('click', handleCancel);
                modal.querySelector('.close').removeEventListener('click', handleCancel);
            };

            document.getElementById('priceForm').addEventListener('submit', handleSubmit);
            document.getElementById('cancelPrice').addEventListener('click', handleCancel);
            modal.querySelector('.close').addEventListener('click', handleCancel);
        });
    }

    // Fecha modais ao clicar fora
    initModalEvents() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (event) => {
                if (event.target === modal) {
                    modal.classList.remove('show');
                }
            });
        });

        // Fecha modal com ESC
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                modals.forEach(modal => {
                    modal.classList.remove('show');
                });
            }
        });
    }

    // Inicializa eventos da view
    init() {
        this.initModalEvents();
    }
}

// ===== CONTROLADOR (CONTROLLER) =====
class ShoppingListController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.currentSort = 'name';
        this.init();
    }

    // Inicializa o controlador
    init() {
        this.bindEvents();
        this.view.init();
        this.render();
    }

    // Vincula todos os eventos da interface
    bindEvents() {
        // Formulário de adicionar item
        document.getElementById('addItemForm').addEventListener('submit', (e) => {
            this.handleAddItem(e);
        });

        // Botão de limpar lista
        document.getElementById('clearAllBtn').addEventListener('click', (e) => {
            this.handleClearAll(e);
        });

        // Select de ordenação
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.handleSort(e);
        });

        // Eventos delegados para itens da lista
        document.getElementById('pendingList').addEventListener('click', (e) => {
            this.handleListItemClick(e);
        });

        document.getElementById('boughtList').addEventListener('click', (e) => {
            this.handleListItemClick(e);
        });

        // Eventos de teclado para acessibilidade
        document.addEventListener('keydown', (e) => {
            this.handleKeydown(e);
        });
    }

    // Manipula o envio do formulário de adicionar item
    async handleAddItem(event) {
        event.preventDefault();
        
        const nameInput = document.getElementById('itemName');
        const categorySelect = document.getElementById('itemCategory');
        const quantityInput = document.getElementById('itemQuantity');

        const name = nameInput.value.trim();
        const category = categorySelect.value;
        const quantity = quantityInput.value;

        try {
            // Validação básica no frontend
            if (!name) {
                this.view.showError('Nome do item é obrigatório', nameInput);
                return;
            }

            if (!category) {
                this.view.showError('Categoria é obrigatória', categorySelect);
                return;
            }

            if (!quantity || quantity < 1) {
                this.view.showError('Quantidade deve ser maior que zero', quantityInput);
                return;
            }

            // Adiciona o item através do modelo
            const newItem = this.model.addItem(name, category, quantity);
            
            // Limpa o formulário
            this.view.clearAddForm();
            
            // Atualiza a interface
            this.render();
            
            // Foca no campo nome para facilitar adição de múltiplos itens
            nameInput.focus();

            this.view.showSuccess('Item adicionado com sucesso!');

        } catch (error) {
            this.view.showError(error.message, nameInput);
        }
    }

    // Manipula cliques nos itens da lista
    async handleListItemClick(event) {
        const target = event.target;
        const action = target.getAttribute('data-action');
        const itemId = target.getAttribute('data-id');

        if (!action || !itemId) return;

        event.preventDefault();
        event.stopPropagation();

        try {
            switch (action) {
                case 'buy':
                    await this.handleBuyItem(itemId);
                    break;
                
                case 'unbuy':
                    await this.handleUnbuyItem(itemId);
                    break;
                
                case 'edit':
                    await this.handleEditItem(itemId);
                    break;
                
                case 'delete':
                    await this.handleDeleteItem(itemId);
                    break;
            }
        } catch (error) {
            this.view.showError(error.message);
        }
    }

    // Manipula a compra de um item
    async handleBuyItem(itemId) {
        const price = await this.view.showPriceModal();
        
        if (price !== null) {
            this.model.markAsBought(itemId, price);
            this.render();
            this.view.showSuccess('Item marcado como comprado!');
        }
    }

    // Manipula o cancelamento da compra de um item
    async handleUnbuyItem(itemId) {
        if (this.view.confirm('Deseja desmarcar este item como comprado?')) {
            this.model.markAsNotBought(itemId);
            this.render();
            this.view.showSuccess('Item desmarcado como comprado!');
        }
    }

    // Manipula a edição de um item
    async handleEditItem(itemId) {
        const item = this.model.getItemById(itemId);
        
        if (!item) {
            this.view.showError('Item não encontrado');
            return;
        }

        const updatedData = await this.view.showEditModal(item);
        
        if (updatedData) {
            try {
                this.model.updateItem(itemId, updatedData);
                this.render();
                this.view.showSuccess('Item atualizado com sucesso!');
            } catch (error) {
                this.view.showError(error.message);
            }
        }
    }

    // Manipula a exclusão de um item
    async handleDeleteItem(itemId) {
        const item = this.model.getItemById(itemId);
        
        if (!item) {
            this.view.showError('Item não encontrado');
            return;
        }

        const confirmMessage = `Tem certeza que deseja excluir "${item.name}"?`;
        
        if (this.view.confirm(confirmMessage)) {
            this.model.removeItem(itemId);
            this.render();
            this.view.showSuccess('Item excluído com sucesso!');
        }
    }

    // Manipula a limpeza de toda a lista
    handleClearAll(event) {
        event.preventDefault();
        
        const stats = this.model.getStats();
        
        if (stats.total === 0) {
            this.view.showError('A lista já está vazia');
            return;
        }

        const confirmMessage = `Tem certeza que deseja limpar toda a lista? Isso irá remover ${stats.total} item(s).`;
        
        if (this.view.confirm(confirmMessage)) {
            this.model.clearAll();
            this.render();
            this.view.showSuccess('Lista limpa com sucesso!');
        }
    }

    // Manipula a ordenação da lista
    handleSort(event) {
        this.currentSort = event.target.value;
        this.render();
    }

    // Manipula eventos de teclado
    handleKeydown(event) {
        // Atalhos de teclado
        if (event.ctrlKey || event.metaKey) {
            switch (event.key.toLowerCase()) {
                case 'n': // Ctrl+N - Foca no campo nome
                    event.preventDefault();
                    document.getElementById('itemName').focus();
                    break;
                
                case 'l': // Ctrl+L - Limpar lista
                    event.preventDefault();
                    document.getElementById('clearAllBtn').click();
                    break;
            }
        }

        // Esc para fechar modais
        if (event.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal.show');
            openModals.forEach(modal => {
                modal.classList.remove('show');
            });
        }
    }

    // Renderiza toda a interface
    render() {
        const items = this.model.getAllItems();
        this.view.render(items, this.currentSort);
        
        // Atualiza o select de ordenação
        document.getElementById('sortSelect').value = this.currentSort;
    }

    // Métodos utilitários para funcionalidades futuras

    // Exporta os dados da lista
    exportData() {
        try {
            const data = this.model.exportData();
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `lista-compras-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.view.showSuccess('Lista exportada com sucesso!');
        } catch (error) {
            this.view.showError('Erro ao exportar lista: ' + error.message);
        }
    }

    // Importa dados para a lista
    importData(file) {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const success = this.model.importData(event.target.result);
                
                if (success) {
                    this.render();
                    this.view.showSuccess('Lista importada com sucesso!');
                } else {
                    this.view.showError('Erro ao importar lista: formato inválido');
                }
            } catch (error) {
                this.view.showError('Erro ao importar lista: ' + error.message);
            }
        };

        reader.onerror = () => {
            this.view.showError('Erro ao ler o arquivo');
        };

        reader.readAsText(file);
    }

    // Obtém estatísticas da lista
    getStats() {
        return this.model.getStats();
    }

    // Busca itens (para funcionalidade futura de pesquisa)
    searchItems(searchTerm) {
        const results = this.model.searchItems(searchTerm);
        this.view.render(results, this.currentSort);
        return results;
    }

    // Adiciona categoria personalizada (funcionalidade futura)
    addCustomCategory(categoryName) {
        // Implementação futura para categorias customizáveis
        console.log('Funcionalidade de categoria personalizada:', categoryName);
    }
}

// ===== INSTANCIAÇÃO E INICIALIZAÇÃO =====
let shoppingModel;
let shoppingView;
let shoppingController;

// Inicialização da aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Instancia o modelo
    shoppingModel = new ShoppingListModel();
    
    // Instancia a view
    shoppingView = new ShoppingListView();
    
    // Instancia e inicia o controlador principal
    shoppingController = new ShoppingListController(shoppingModel, shoppingView);
    
    // Torna as instâncias disponíveis globalmente para debug/extensões futuras
    window.shoppingModel = shoppingModel;
    window.shoppingView = shoppingView;
    window.shoppingController = shoppingController;
    
    // Log de inicialização
    console.log('Lista de Compras carregada com sucesso!');
    console.log('Estatísticas:', shoppingController.getStats());
});