let transactions = JSON.parse(localStorage.getItem("data")) || [];
let chart;

// Add transaction
function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let date = document.getElementById("date").value;

    if (desc === "" || isNaN(amount) || date === "") {
        alert("Enter all details");
        return;
    }

    transactions.push({ desc, amount, type, date });

    updateUI();
}

// Update UI
function updateUI() {
    let list = document.getElementById("list");
    let balance = 0;

    list.innerHTML = "";

    transactions.forEach((t, index) => {

        if (t.type === "income") balance += t.amount;
        else balance -= t.amount;

        let item = document.createElement("div");

        item.style.padding = "10px";
        item.style.margin = "5px";
        item.style.borderRadius = "10px";
        item.style.background = t.type === "income" ? "green" : "red";

        item.innerHTML = `
            ${t.desc} - ₹${t.amount} (${t.date})
            <button onclick="deleteItem(${index})">❌</button>
        `;

        list.appendChild(item);
    });

    document.getElementById("balance").innerText = balance;

    localStorage.setItem("data", JSON.stringify(transactions));
}

// Delete
function deleteItem(index) {
    transactions.splice(index, 1);
    updateUI();
}

// Generate Monthly Report
function generateReport() {
    let month = document.getElementById("month").value;

    if (!month) {
        alert("Select month");
        return;
    }

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        if (t.date.startsWith(month)) {
            if (t.type === "income") income += t.amount;
            else expense += t.amount;
        }
    });

    document.getElementById("report").innerHTML =
        `Income: ₹${income} <br> Expense: ₹${expense}`;

    drawChart(income, expense);
}

// Draw Chart
function drawChart(income, expense) {
    let ctx = document.getElementById("chart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Income', 'Expense'],
            datasets: [{
                data: [income, expense]
            }]
        }
    });
}

// Load data
updateUI();