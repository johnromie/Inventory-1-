const form = document.getElementById('inventory-form');
const tableBody = document.getElementById('inventory-body');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const values = {
    propertyNo: formData.get('propertyNo').toString().trim(),
    serialNo: formData.get('serialNo').toString().trim(),
    unitOfMeasure: formData.get('unitOfMeasure').toString().trim(),
    item: formData.get('item').toString().trim(),
    brand: formData.get('brand').toString().trim(),
    model: formData.get('model').toString().trim(),
  };

  if (Object.values(values).some((value) => !value)) {
    return;
  }

  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${values.propertyNo}</td>
    <td>${values.serialNo}</td>
    <td>${values.unitOfMeasure}</td>
    <td>${values.item}</td>
    <td>${values.brand}</td>
    <td>${values.model}</td>
  `;

  tableBody.appendChild(row);
  form.reset();
});
