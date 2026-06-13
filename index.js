const expenseBtn = document.querySelector("#expenseForm button");
const expenseAmount = document.querySelector("#expenseAmount");
const expenseDescription = document.querySelector("#description");
const expenseCategory = document.querySelector("#category");
const ul = document.querySelector("#expenseList");
let editIndex = null;

function renderDetails(details) {
    ul.innerHTML = "";

    details.forEach((item, index) => {
        const li = document.createElement("li");
        const textSpan = document.createElement("span");
        const actionWrap = document.createElement("div");
        const deleteBtn = document.createElement("button");
        const updateBtn = document.createElement("button");

        li.className = "expense-item";
        textSpan.className = "expense-text";
        textSpan.textContent = item.amount + " - " + item.description + " - " + item.category;
        actionWrap.className = "expense-buttons";

        deleteBtn.textContent = "Delete Expense";
        deleteBtn.className = "btn btn-delete btn-sm";
        deleteBtn.type = "button";

        updateBtn.textContent = "Update Expense";
        updateBtn.className = "btn btn-update btn-sm";
        updateBtn.type = "button";

        deleteBtn.addEventListener("click", () => {
            details.splice(index, 1);
            localStorage.setItem("details", JSON.stringify(details));
            renderDetails(details);
        });

        updateBtn.addEventListener("click", () => {
            editIndex = index;
            expenseAmount.value = item.amount;
            expenseDescription.value = item.description;
            expenseCategory.value = item.category;
        });

        actionWrap.appendChild(updateBtn);
        actionWrap.appendChild(deleteBtn);
        li.appendChild(textSpan);
        li.appendChild(actionWrap);
        ul.appendChild(li);
    });
}

const details = JSON.parse(localStorage.getItem("details")) || [];
renderDetails(details);

expenseBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const detailItems = {
        amount: expenseAmount.value,
        description: expenseDescription.value,
        category: expenseCategory.value,
    };

    if (editIndex !== null) {
        details[editIndex] = detailItems;
        editIndex = null;
    } else {
        details.push(detailItems);
    }

    localStorage.setItem("details", JSON.stringify(details));
    renderDetails(details);
    expenseAmount.value = "";
    expenseDescription.value = "";
    expenseCategory.value = "";
});