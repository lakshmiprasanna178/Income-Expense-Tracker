let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transaction-form");

const transactionList = document.getElementById("transaction-list");

const emptyMessage = document.getElementById("empty-message");


// Add Transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = document.getElementById("description").value.trim();

    const amount = Number(document.getElementById("amount").value);

    const type = document.getElementById("type").value;

    const category = document.getElementById("category").value;

    const date = document.getElementById("date").value;


    // Validation
    if (description === "" || amount <= 0 || !date) {
        alert("Please enter valid transaction details.");
        return;
    }


    // Create Transaction Object
    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };


    // Add Transaction to Array
    transactions.push(transaction);


    // Save to localStorage
    saveTransactions();


    // Update Display
    displayTransactions();

    updateDashboard();


    // Reset Form
    form.reset();

});


// Save Transactions
function saveTransactions() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

}


// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";


    // Empty State
    if (transactions.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }


    // Display Each Transaction
    transactions.forEach(function(transaction) {

        const item = document.createElement("li");

        const details = document.createElement("span");

        details.textContent =
            transaction.description +
            " | ₹" + transaction.amount +
            " | " + transaction.type +
            " | " + transaction.category +
            " | " + transaction.date;


        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", function() {

            deleteTransaction(transaction.id);

        });


        item.appendChild(details);

        item.appendChild(deleteButton);

        transactionList.appendChild(item);

    });

}


// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {

        return transaction.id !== id;

    });


    saveTransactions();

    displayTransactions();

    updateDashboard();

}


// Update Dashboard
function updateDashboard() {

    let totalIncome = 0;

    let totalExpenses = 0;


    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpenses += transaction.amount;

        }

    });


    const balance = totalIncome - totalExpenses;


    document.getElementById("total-income").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("total-expenses").textContent =
        "₹" + totalExpenses.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);

}


// Load Saved Transactions When Page Opens
displayTransactions();

updateDashboard();