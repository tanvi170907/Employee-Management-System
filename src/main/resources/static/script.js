
const API_URL = "/api/employees";

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const searchInput = document.getElementById("search");

let allEmployees = [];

async function loadEmployees() {
    try {
        const response = await fetch(API_URL);
        allEmployees = await response.json();
        displayEmployees(allEmployees);
    } catch (error) {
        alert("Unable to load employees. Please check the server.");
    }
}

function displayEmployees(employees) {
    employeeTable.innerHTML = "";

    if (employees.length === 0) {
        employeeTable.innerHTML =
            '<tr><td colspan="6">No employees found.</td></tr>';
        return;
    }

    employees.forEach(employee => {
        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.name,
            employee.email,
            employee.department,
            "₹" + Number(employee.salary).toLocaleString("en-IN")
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editEmployee(employee.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteEmployee(employee.id);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        employeeTable.appendChild(row);
    });
}

employeeForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employee = {
    id: id ? Number(id) : 0,
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value.trim(),
    salary: Number(document.getElementById("salary").value)
};

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            }
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        employeeForm.reset();
        document.getElementById("employeeId").value = "";
        document.getElementById("formTitle").textContent = "Add New Employee";
        document.getElementById("submitButton").textContent = "Add Employee";

        alert(id ? "Employee updated successfully!" : "Employee added successfully!");

        loadEmployees();

    } catch (error) {
        alert("Unable to save employee. Please try again.");
    }
});

function editEmployee(id) {
    const employee = allEmployees.find(item => item.id === id);

    if (!employee) return;

    document.getElementById("employeeId").value = employee.id;
    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("salary").value = employee.salary;

    document.getElementById("formTitle").textContent = "Update Employee";
    document.getElementById("submitButton").textContent = "Update Employee";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Employee deleted successfully!");
        loadEmployees();

    } catch (error) {
        alert("Unable to delete employee.");
    }
}

searchInput.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredEmployees = allEmployees.filter(employee =>
        employee.name.toLowerCase().includes(searchText)
    );

    displayEmployees(filteredEmployees);
});

loadEmployees();
