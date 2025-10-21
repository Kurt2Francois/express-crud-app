const API_URL = '/api/items';
const list = document.getElementById('itemList');
const input = document.getElementById('nameInput');

async function loadItems() {
  const res = await fetch(API_URL);
  const data = await res.json();
  list.innerHTML = '';
  data.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name}
      <div>
        <button onclick="editItem(${item.id}, '${item.name}')">Edit</button>
        <button onclick="deleteItem(${item.id})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

async function addItem() {
  const name = input.value.trim();
  if (!name) return alert('Enter a name!');
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  input.value = '';
  loadItems();
}

async function editItem(id, oldName) {
  const newName = prompt('Edit name:', oldName);
  if (!newName) return;
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: newName })
  });
  loadItems();
}

async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadItems();
}

loadItems();
