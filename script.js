let expenses = [];
let totalAmount = 0;
let chart;

const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const tableBody = document.querySelector("#expense-table tbody");
const totalDisplay = document.getElementById("total-amount");
const chartCanvas = document.getElementById("expense-chart");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (name && !isNaN(amount)) {
    expenses.push({ name, amount });
    updateUI();
    form.reset();
  }
});

function updateUI() {
  tableBody.innerHTML = "";
  totalAmount = 0;

  expenses.forEach((item, index) => {
    totalAmount += item.amount;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>₹${item.amount}</td>
      <td><button onclick="removeExpense(${index})">🗑️</button></td>
    `;
    tableBody.appendChild(row);
  });

  totalDisplay.textContent = totalAmount;
  updateChart();
}

function removeExpense(index) {
  expenses.splice(index, 1);
  updateUI();
}

function updateChart() {
  const labels = expenses.map((exp) => exp.name);
  const data = expenses.map((exp) => exp.amount);

  if (chart) chart.destroy();

  chart = new Chart(chartCanvas, {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: generateColors(data.length),
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
        },
        title: {
          display: true,
          text: "Expenses Distribution",
        },
      },
    },
  });
}

function generateColors(count) {
  const colors = [];
  for (let i = 0; i < count; i++) {
    const color = `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;
    colors.push(color);
  }
  return colors;
}
