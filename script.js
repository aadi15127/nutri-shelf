let inventory = JSON.parse(localStorage.getItem('pantry')) || [];

const pantryGrid = document.getElementById('pantryGrid');
const modal = document.getElementById('modal');

// Initial Render
renderInventory();

// Open/Close Modal
document.getElementById('addBtn').onclick = () => modal.style.display = 'flex';
document.getElementById('closeBtn').onclick = () => modal.style.display = 'none';

document.getElementById('saveBtn').onclick = () => {
    const name = document.getElementById('itemName').value;
    const date = document.getElementById('expDate').value;
    const cat = document.getElementById('category').value;

    if(name && date) {
        inventory.push({ id: Date.now(), name, date, cat });
        localStorage.setItem('pantry', JSON.stringify(inventory));
        renderInventory();
        modal.style.display = 'none';
        clearInputs();
    }
};

function renderInventory() {
    pantryGrid.innerHTML = '';
    let expiringCount = 0;

    inventory.forEach(item => {
        const isExpiring = checkExpiry(item.date);
        if(isExpiring) expiringCount++;

        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <h4>${item.name}</h4>
            <p><i class="fas fa-calendar"></i> Expires: ${item.date}</p>
            <small>${item.cat}</small>
            <button onclick="deleteItem(${item.id})" style="position:absolute; top:10px; right:10px; border:none; background:none; cursor:pointer; color:red;"><i class="fas fa-trash"></i></button>
        `;
        pantryGrid.appendChild(card);
    });

    document.getElementById('totalItems').innerText = inventory.length;
    document.getElementById('expiringSoon').innerText = expiringCount;
}

function checkExpiry(dateStr) {
    const exp = new Date(dateStr);
    const today = new Date();
    const diff = (exp - today) / (1000 * 60 * 60 * 24);
    return diff <= 3; // Warning if 3 days left
}

function deleteItem(id) {
    inventory = inventory.filter(item => item.id !== id);
    localStorage.setItem('pantry', JSON.stringify(inventory));
    renderInventory();
}

function clearInputs() {
    document.getElementById('itemName').value = '';
    document.getElementById('expDate').value = '';
}