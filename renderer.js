const vehicleForm = document.getElementById('vehicle-form');
const codeInput = document.getElementById('code');
const brandInput = document.getElementById('brand');
const modelInput = document.getElementById('model');
const yearInput = document.getElementById('year');
const priceInput = document.getElementById('price');
const submitButton = document.getElementById('submit-button');
const cancelButton = document.getElementById('cancel-button');
const tableBody = document.getElementById('vehicle-table-body');
const vehicleCount = document.getElementById('vehicle-count');
const inventoryTotal = document.getElementById('inventory-total');
const emptyMessage = document.getElementById('empty-message');

const codeError = document.getElementById('code-error');
const brandError = document.getElementById('brand-error');
const modelError = document.getElementById('model-error');
const yearError = document.getElementById('year-error');
const priceError = document.getElementById('price-error');

let vehicles = [];
let editingIndex = null;

function clearErrors() {
  codeError.textContent = '';
  brandError.textContent = '';
  modelError.textContent = '';
  yearError.textContent = '';
  priceError.textContent = '';
}

function resetForm() {
  vehicleForm.reset();
  editingIndex = null;
  submitButton.textContent = 'Guardar vehículo';
  clearErrors();
}

function formatCurrency(value) {
  return new Intl.NumberFormat('es-HN', {
    style: 'currency',
    currency: 'HNL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value).replace('HNL', 'L.');
}

function validateVehicle(data) {
  clearErrors();
  let valid = true;

  if (!data.code.trim()) {
    codeError.textContent = 'El código es obligatorio.';
    valid = false;
  }

  if (!data.brand.trim()) {
    brandError.textContent = 'La marca es obligatoria.';
    valid = false;
  }

  if (!data.model.trim()) {
    modelError.textContent = 'El modelo es obligatorio.';
    valid = false;
  }

  if (!data.year || Number(data.year) < 2000) {
    yearError.textContent = 'El año debe ser 2000 o mayor.';
    valid = false;
  }

  if (!data.price || Number(data.price) <= 0) {
    priceError.textContent = 'El precio debe ser mayor que cero.';
    valid = false;
  }

  return valid;
}

function updateSummary() {
  vehicleCount.textContent = vehicles.length;
  const total = vehicles.reduce((sum, vehicle) => sum + Number(vehicle.price), 0);
  inventoryTotal.textContent = formatCurrency(total);
}

function renderTable() {
  tableBody.innerHTML = '';

  if (vehicles.length === 0) {
    emptyMessage.style.display = 'block';
    return;
  }

  emptyMessage.style.display = 'none';

  vehicles.forEach((vehicle, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${vehicle.code}</td>
      <td>${vehicle.brand}</td>
      <td>${vehicle.model}</td>
      <td>${vehicle.year}</td>
      <td>${formatCurrency(Number(vehicle.price))}</td>
      <td>
        <button class="action-button edit" data-index="${index}">Editar</button>
        <button class="action-button delete" data-index="${index}">Eliminar</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function saveVehicle(event) {
  event.preventDefault();

  const vehicleData = {
    code: codeInput.value,
    brand: brandInput.value,
    model: modelInput.value,
    year: yearInput.value,
    price: priceInput.value
  };

  if (!validateVehicle(vehicleData)) {
    return;
  }

  const normalizedVehicle = {
    code: vehicleData.code.trim(),
    brand: vehicleData.brand.trim(),
    model: vehicleData.model.trim(),
    year: Number(vehicleData.year),
    price: Number(vehicleData.price).toFixed(2)
  };

  if (editingIndex !== null) {
    vehicles[editingIndex] = normalizedVehicle;
  } else {
    vehicles.push(normalizedVehicle);
  }

  resetForm();
  renderTable();
  updateSummary();
}

function handleTableClick(event) {
  const target = event.target;
  if (!target.dataset.index) return;

  const index = Number(target.dataset.index);

  if (target.classList.contains('edit')) {
    const vehicle = vehicles[index];
    codeInput.value = vehicle.code;
    brandInput.value = vehicle.brand;
    modelInput.value = vehicle.model;
    yearInput.value = vehicle.year;
    priceInput.value = vehicle.price;
    editingIndex = index;
    submitButton.textContent = 'Actualizar vehículo';
    clearErrors();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (target.classList.contains('delete')) {
    vehicles.splice(index, 1);
    resetForm();
    renderTable();
    updateSummary();
  }
}

vehicleForm.addEventListener('submit', saveVehicle);
cancelButton.addEventListener('click', resetForm);
tableBody.addEventListener('click', handleTableClick);

renderTable();
updateSummary();
