
const API = "http://localhost:8080/employees";

const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const message = document.getElementById("message");

const employeeId = document.getElementById("employeeId");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
const cancelBtn = document.getElementById("cancelBtn");

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Prevent HTML injection
function safe(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

// Get all employees
async function getAllEmployees() {

    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        const employees = await response.json();

        displayEmployees(employees);

    } catch (error) {
        employeeList.innerHTML =
            "<p class='empty'>Unable to load employees. Check your server.</p>";
    }
}

// Display employees
function displayEmployees(employees) {

    employeeList.innerHTML = "";

    if (!employees || employees.length === 0) {
        employeeList.innerHTML =
            "<p class='empty'>No employee records available.</p>";
        return;
    }

    employees.forEach(employee => {

        const card = document.createElement("div");

        card.className = "employee-card";

        card.innerHTML = `
            <h3>${safe(employee.empName)}</h3>

            <p><b>Employee ID:</b> ${safe(employee.id)}</p>
            <p><b>Employee Code:</b> ${safe(employee.empCode)}</p>
            <p><b>Department:</b> ${safe(employee.department)}</p>
            <p><b>Review Period:</b> ${safe(employee.reviewPeriod)}</p>
            <p class="score"><b>Performance Score:</b>
                ${safe(employee.performanceScore)}/100
            </p>
            <p><b>Reviewer:</b> ${safe(employee.reviewerName)}</p>
            <p><b>Review Date:</b> ${safe(employee.reviewDate)}</p>
            <p><b>Feedback:</b> ${safe(employee.feedback)}</p>

            <div class="employee-actions">
                <button class="edit-btn" data-id="${safe(employee.id)}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${safe(employee.id)}">
                    Delete
                </button>
            </div>
        `;

        employeeList.appendChild(card);
    });
}

// Add or Update Employee
employeeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const employee = {

        empName: document.getElementById("empName").value,
        empCode: document.getElementById("empCode").value,
        department: document.getElementById("department").value,
        reviewPeriod: document.getElementById("reviewPeriod").value,
        performanceScore: Number(document.getElementById("performanceScore").value),
        reviewerName: document.getElementById("reviewerName").value,
        reviewDate: document.getElementById("reviewDate").value,
        feedback: document.getElementById("feedback").value

    };

    if (employee.performanceScore < 0 ||
        employee.performanceScore > 100) {

        showMessage("Score must be between 0 and 100", "error");
        return;
    }

    const id = employeeId.value;

    const url = id ? `${API}/${id}` : API;
    const method = id ? "PUT" : "POST";

    try {

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employee)

        });

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        showMessage(
            id ? "Employee updated successfully!" :
                 "Employee added successfully!",
            "success"
        );

        resetForm();
        getAllEmployees();

    } catch (error) {
        showMessage(error.message, "error");
    }

});

// Search Employee By ID
document.getElementById("searchBtn").addEventListener("click", async function() {

    const id = document.getElementById("searchId").value.trim();

    if (!id || Number(id) <= 0) {
        showMessage("Please enter a valid Employee ID", "error");
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Employee not found");
        }

        const employee = await response.json();

        if (!employee || !employee.id) {
            throw new Error("Employee not found");
        }

        displayEmployees([employee]);

        showMessage("Employee found successfully!", "success");

    } catch (error) {

        employeeList.innerHTML =
            "<p class='empty'>Employee not found.</p>";

        showMessage(error.message, "error");
    }

});

// Show All Employees
document.getElementById("showAllBtn").addEventListener("click", function() {

    document.getElementById("searchId").value = "";

    showMessage("", "");

    getAllEmployees();

});

// Edit Employee
employeeList.addEventListener("click", async function(event) {

    if (!event.target.classList.contains("edit-btn")) {
        return;
    }

    const id = event.target.dataset.id;

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Employee not found");
        }

        const employee = await response.json();

        employeeId.value = employee.id;

        document.getElementById("empName").value = employee.empName;
        document.getElementById("empCode").value = employee.empCode;
        document.getElementById("department").value = employee.department;
        document.getElementById("reviewPeriod").value = employee.reviewPeriod;
        document.getElementById("performanceScore").value = employee.performanceScore;
        document.getElementById("reviewerName").value = employee.reviewerName;
        document.getElementById("reviewDate").value = employee.reviewDate;
        document.getElementById("feedback").value = employee.feedback || "";

        formTitle.textContent = "Update Employee Review";
        submitBtn.textContent = "Update Employee";
        cancelBtn.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        showMessage(error.message, "error");
    }

});

// Delete Employee
employeeList.addEventListener("click", async function(event) {

    if (!event.target.classList.contains("delete-btn")) {
        return;
    }

    const id = event.target.dataset.id;

    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete employee");
        }

        showMessage("Employee deleted successfully!", "success");

        getAllEmployees();

    } catch (error) {
        showMessage(error.message, "error");
    }

});

// Reset Form
function resetForm() {

    employeeForm.reset();

    employeeId.value = "";

    formTitle.textContent = "Add Employee Review";

    submitBtn.textContent = "Add Employee";

    cancelBtn.hidden = true;

}

// Cancel Edit
cancelBtn.addEventListener("click", resetForm);

// Load employees when page opens
getAllEmployees();
