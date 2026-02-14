const currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
    window.location.href = "login.html";
}

const form = document.getElementById("transaction-form");
const list = document.getElementById("transaction-list");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

let transactions = JSON.parse(localStorage.getItem(currentUser + "_transactions")) || [];

function updateUI() {
    list.innerHTML = "";
    let income = 0;
    let expense = 0;

    transactions.forEach((t, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${t.title} - ₹${t.amount}
            <button onclick="deleteTransaction(${index})">X</button>
        `;
        list.appendChild(li);

        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    balanceEl.innerText = "₹" + (income - expense);
    incomeEl.innerText = "₹" + income;
    expenseEl.innerText = "₹" + expense;

    localStorage.setItem(currentUser + "_transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = +document.getElementById("amount").value;
    const type = document.getElementById("type").value;

    transactions.push({ title, amount, type });
    updateUI();
    form.reset();
});

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

updateUI();
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️ Light Mode";
}
const showChartBtn = document.getElementById("show-chart-btn");
const chartContainer = document.getElementById("chart-container");

let comparisonChart;

showChartBtn.addEventListener("click", () => {

    chartContainer.style.display = "block";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
        if (t.type === "income") {
            totalIncome += t.amount;
        } else {
            totalExpense += t.amount;
        }
    });

    const ctx = document.getElementById("comparisonChart").getContext("2d");

    if (comparisonChart) {
        comparisonChart.destroy();
    }

    comparisonChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [totalIncome, totalExpense],
                backgroundColor: ["#4CAF50", "#f44336"]
            }]
        },
        options: {
            responsive: true
        }
    });
});
document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
});
