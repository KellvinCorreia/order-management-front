const API_URL = '/api';

// Interceptador global de fetch para tratar erro 401/403
const originalFetch = window.fetch;
window.fetch = async function (...args) {
  const response = await originalFetch(...args);
  if (response.status === 401 || response.status === 403) {
    window.location.href = '/login.html';
  }
  return response;
};

// --- Toast Helper (Feedback UI) ---
function showToast(message, isError = false) {
  // Cria elemento se não existir
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.borderColor = isError
    ? 'var(--danger-color)'
    : 'var(--primary-color)';
  toast.className = 'toast show';

  setTimeout(function () {
    toast.className = toast.className.replace('show', '');
  }, 3000);
}

// --- User Profile & Logout ---

async function loadProfile() {
  try {
    const response = await fetch(`${API_URL}/login`);
    if (response.ok) {
      const data = await response.json();
      const user = data.profile;
      document.getElementById(
        'userNameDisplay'
      ).textContent = `Olá, ${user.user}`;
      document.getElementById('userParams').classList.remove('hidden');
    }
  } catch (error) {
    console.error('Erro ao carregar perfil:', error);
  }
}

async function logout() {
  try {
    await fetch(`${API_URL}/logout`, { method: 'POST' });
    window.location.href = '/login.html';
  } catch (error) {
    console.error('Erro ao fazer logout:', error);
    window.location.href = '/login.html';
  }
}

// Inicialização
loadProfile();

// --- Products ---

async function loadProducts() {
  const list = document.getElementById('productList');
  list.innerHTML = '<p>Carregando...</p>';

  try {
    const response = await fetch(`${API_URL}/product`);
    const products = await response.json();

    list.innerHTML = '';
    if (products.length === 0) {
      list.innerHTML = '<p>Nenhum produto cadastrado.</p>';
      return;
    }

    products.forEach(p => {
      const div = document.createElement('div');
      div.className = 'data-item';
      div.setAttribute('role', 'listitem');

      const span = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = `#${p.id}`;
      span.appendChild(strong);
      span.append(document.createTextNode(` - ${p.name} (R$ ${p.value})`));

      const btnContainer = document.createElement('div');
      btnContainer.className = 'action-buttons'; // Novo container CSS

      const btnEdit = document.createElement('button');
      btnEdit.className = 'btn-edit';
      btnEdit.textContent = 'Editar';
      btnEdit.onclick = () => startEditProduct(p.id, p.name, p.value);

      const btnDelete = document.createElement('button');
      btnDelete.className = 'btn-delete';
      btnDelete.textContent = 'Excluir';
      btnDelete.onclick = () => deleteProduct(p.id);

      btnContainer.appendChild(btnEdit);
      btnContainer.appendChild(btnDelete);

      div.appendChild(span);
      div.appendChild(btnContainer);
      list.appendChild(div);
    });
  } catch (error) {
    console.error(error);
    list.innerHTML =
      '<p class="error-msg">Erro ao conectar com a API (Porta 3000).</p>';
  }
}

async function saveProduct() {
  const id = document.getElementById('prodId').value;
  const nameInput = document.getElementById('prodName');
  const valueInput = document.getElementById('prodValue');

  const name = nameInput.value;
  const value = parseFloat(valueInput.value);

  // Validação Básica
  if (!name || isNaN(value)) {
    showToast('Preencha nome e valor corretamente.', true);
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/product/${id}` : `${API_URL}/product`;

  try {
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, value })
    });

    if (response.ok) {
      cancelEditProd(); // Reseta o formulário
      loadProducts();
      showToast('Produto salvo com sucesso!');
    } else {
      showToast('Erro ao salvar produto.', true);
    }
  } catch (error) {
    console.error(error);
    showToast('Erro de conexão.', true);
  }
}

function startEditProduct(id, name, value) {
  document.getElementById('prodId').value = id;
  document.getElementById('prodName').value = name;
  document.getElementById('prodValue').value = value;

  document.getElementById('btnSaveProd').innerText = 'Atualizar Agora';
  document.getElementById('btnCancelProd').classList.remove('hidden');
}

function cancelEditProd() {
  document.getElementById('prodId').value = '';
  document.getElementById('prodName').value = '';
  document.getElementById('prodValue').value = '';

  document.getElementById('btnSaveProd').innerText = 'Adicionar Produto';
  document.getElementById('btnCancelProd').classList.add('hidden');
}

async function deleteProduct(id) {
  if (!confirm('Tem certeza?')) return;

  try {
    await fetch(`${API_URL}/product/${id}`, { method: 'DELETE' });
    loadProducts();
  } catch (error) {
    console.error(error);
  }
}

// --- Customers ---

async function loadCustomers() {
  const list = document.getElementById('customerList');
  list.innerHTML = '<p>Carregando...</p>';

  try {
    const response = await fetch(`${API_URL}/customer`);
    const customers = await response.json();

    list.innerHTML = '';
    if (customers.length === 0) {
      list.innerHTML = '<p>Nenhum cliente cadastrado.</p>';
      return;
    }

    customers.forEach(c => {
      const div = document.createElement('div');
      div.className = 'data-item';

      const span = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = `#${c.id}`;
      span.appendChild(strong);
      span.append(document.createTextNode(` - ${c.name} (${c.email})`));

      const btnContainer = document.createElement('div');
      btnContainer.className = 'action-buttons';

      const btnEdit = document.createElement('button');
      btnEdit.className = 'btn-edit';
      btnEdit.textContent = 'Editar';
      btnEdit.onclick = () => startEditCustomer(c.id, c.name, c.email);

      const btnDelete = document.createElement('button');
      btnDelete.className = 'btn-delete';
      btnDelete.textContent = 'Excluir';
      btnDelete.onclick = () => deleteCustomer(c.id);

      btnContainer.appendChild(btnEdit);
      btnContainer.appendChild(btnDelete);

      div.appendChild(span);
      div.appendChild(btnContainer);
      list.appendChild(div);
    });
  } catch (error) {
    console.error(error);
    list.innerHTML = '<p class="error-msg">Erro ao conectar com a API.</p>';
  }
}

async function saveCustomer() {
  const id = document.getElementById('custId').value;
  const name = document.getElementById('custName').value;
  const email = document.getElementById('custEmail').value;

  if (!name || !email) {
    showToast('Preencha nome e email.', true);
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/customer/${id}` : `${API_URL}/customer`;

  try {
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });

    if (response.ok) {
      cancelEditCustomer();
      loadCustomers();
      showToast('Cliente salvo com sucesso!');
    } else {
      const err = await response.json();
      showToast('Erro: ' + (err.error || 'Falha ao salvar'), true);
    }
  } catch (error) {
    console.error(error);
    showToast('Erro de conexão.', true);
  }
}

function startEditCustomer(id, name, email) {
  document.getElementById('custId').value = id;
  document.getElementById('custName').value = name;
  document.getElementById('custEmail').value = email;

  document.getElementById('btnSaveCust').innerText = 'Atualizar';
  document.getElementById('btnCancelCust').classList.remove('hidden');
}

function cancelEditCustomer() {
  document.getElementById('custId').value = '';
  document.getElementById('custName').value = '';
  document.getElementById('custEmail').value = '';

  document.getElementById('btnSaveCust').innerText = 'Salvar Cliente';
  document.getElementById('btnCancelCust').classList.add('hidden');
}

async function deleteCustomer(id) {
  if (!confirm('Tem certeza?')) return;
  try {
    await fetch(`${API_URL}/customer/${id}`, { method: 'DELETE' });
    loadCustomers();
  } catch (error) {
    console.error(error);
  }
}

async function loadOrders() {
  const list = document.getElementById('orderList');
  const searchProd = document.getElementById('searchOrderProd').value;
  const searchCust = document.getElementById('searchOrderCust').value;

  let url = `${API_URL}/order`;

  if (searchProd || searchCust) {
    url = `${API_URL}/order/search?`;
    if (searchProd) url += `product_id=${searchProd}&`;
    if (searchCust) url += `customer_id=${searchCust}`;
  }

  list.innerHTML = '<p>Carregando...</p>';

  try {
    const response = await fetch(url);
    const orders = await response.json();

    list.innerHTML = '';
    if (orders.length === 0) {
      list.innerHTML = '<p>Nenhum pedido cadastrado.</p>';
      return;
    }

    orders.forEach(o => {
      const div = document.createElement('div');
      div.className = 'data-item';
      div.setAttribute('role', 'listitem');

      // Pega o primeiro item com segurança
      const firstItem =
        o.items && o.items.length > 0 ? o.items[0] : { id: '', quantity: '' };

      const itemsText = o.items
        ? o.items.map(i => `[Prod: ${i.id}, Qtd: ${i.quantity}]`).join(', ')
        : 'Sem itens';

      const span = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = `#${o.id}`;
      span.appendChild(strong);
      // Aqui usamos textContent para garantir que nenhum HTML no texto seja renderizado
      span.append(
        document.createTextNode(` [Cliente: ${o.customerId}] - ${itemsText}`)
      );

      const btnContainer = document.createElement('div');
      btnContainer.className = 'action-buttons';

      const btnEdit = document.createElement('button');
      btnEdit.className = 'btn-edit';
      btnEdit.textContent = 'Editar';
      btnEdit.onclick = () =>
        startEditOrder(o.id, o.customerId, firstItem.id, firstItem.quantity);

      const btnDelete = document.createElement('button');
      btnDelete.className = 'btn-delete';
      btnDelete.textContent = 'Excluir';
      btnDelete.onclick = () => deleteOrder(o.id);

      btnContainer.appendChild(btnEdit);
      btnContainer.appendChild(btnDelete);

      div.appendChild(span);
      div.appendChild(btnContainer);
      list.appendChild(div);
    });
  } catch (error) {
    console.error(error);
    list.innerHTML = '<p class="error-msg">Erro ao conectar com a API.</p>';
  }
}

async function saveOrder() {
  const id = document.getElementById('orderId').value;

  const custIdInput = document.getElementById('orderCustId');
  const prodIdInput = document.getElementById('orderProdId');
  const qtdInput = document.getElementById('orderQuantity');

  const customerId = parseInt(custIdInput.value);
  const prodId = parseInt(prodIdInput.value);
  const quantity = parseInt(qtdInput.value);

  if (isNaN(customerId) || isNaN(prodId) || isNaN(quantity)) {
    showToast('Preencha ID cliente, ID produto e Quantidade.', true);
    return;
  }

  const payload = {
    customerId,
    items: [{ id: prodId, quantity }]
  };

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/order/${id}` : `${API_URL}/order`;

  try {
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      cancelEditOrder();
      loadOrders();
      showToast('Pedido salvo com sucesso!');
    } else {
      const err = await response.json();
      showToast('Erro: ' + (err.error || 'Falha desconhecida'), true);
    }
  } catch (error) {
    console.error(error);
    showToast('Erro de conexão.', true);
  }
}

function startEditOrder(id, custId, prodId, quantity) {
  document.getElementById('orderId').value = id;
  document.getElementById('orderCustId').value = custId || ''; // Se tiver cliente
  document.getElementById('orderProdId').value = prodId;
  document.getElementById('orderQuantity').value = quantity;

  document.getElementById('btnSaveOrder').innerText = 'Atualizar Pedido';
  document.getElementById('btnCancelOrder').classList.remove('hidden');
}

function cancelEditOrder() {
  document.getElementById('orderId').value = '';
  document.getElementById('orderProdId').value = '';
  document.getElementById('orderQuantity').value = '';

  document.getElementById('btnSaveOrder').innerText = 'Criar Pedido';
  document.getElementById('btnCancelOrder').classList.add('hidden');
}

async function deleteOrder(id) {
  if (!confirm('Tem certeza?')) return;

  try {
    await fetch(`${API_URL}/order/${id}`, { method: 'DELETE' });
    loadOrders();
  } catch (error) {
    console.error(error);
  }
}

loadProducts();
loadCustomers();
loadOrders();
