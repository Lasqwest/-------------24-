
function openModal(id) {
  document.getElementById(id).style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
  document.body.style.overflow = '';
}

function handleOverlayClick(event, id) {
  if (event.target === document.getElementById(id)) {
    closeModal(id);
  }
}


document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    ['cookingModal', 'moreModal', 'buyModal'].forEach(closeModal);
  }
});


function openCookingModal() {
  openModal('cookingModal');
}


function openMoreModal(title, text) {
  document.getElementById('moreModalContent').innerHTML = `
    <p class="modal__event-title">${title}</p>
    <p class="modal__event-text">${text}</p>
  `;
  openModal('moreModal');
}


function openBuyModal(name, price) {
  document.getElementById('buyModalContent').innerHTML = `
    <div class="modal__buy-product">
      <div class="modal__buy-icon">☕</div>
      <div>
        <p class="modal__buy-name">${name}</p>
        <p class="modal__buy-price">$${price}</p>
      </div>
    </div>
    <div class="modal__buy-row">
      <span class="modal__buy-label">Розмір</span>
      <select class="modal__buy-select">
        <option>Small — 250ml</option>
        <option selected>Medium — 330ml</option>
        <option>Large — 450ml</option>
      </select>
    </div>
    <div class="modal__buy-row">
      <span class="modal__buy-label">Молоко</span>
      <select class="modal__buy-select">
        <option>Звичайне</option>
        <option>Рослинне</option>
        <option>Без молока</option>
      </select>
    </div>
    <div class="modal__buy-row">
      <span class="modal__buy-label">Кількість</span>
      <select class="modal__buy-select">
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>
    </div>
  `;
  openModal('buyModal');
}

function confirmOrder() {
  closeModal('buyModal');
  alert('Замовлення прийнято! Дякуємо ☕');
}

// ========================
// SLIDER
// ========================

let slideIndex = 0;

function slide(direction) {
  const cards = document.getElementById('cards');
  const cardWidth = 300;
  const total = cards.children.length;

  slideIndex += direction;
  if (slideIndex < 0) slideIndex = 0;
  if (slideIndex > total - 1) slideIndex = total - 1;

  cards.style.transform = `translateX(-${slideIndex * cardWidth}px)`;

  Array.from(cards.children).forEach((card, i) => {
    card.classList.toggle('products__card--active', i === slideIndex);
  });
}