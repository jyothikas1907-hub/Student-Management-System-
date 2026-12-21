
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

const totalStudents = document.getElementById("totalStudents");
const totalBranches = document.getElementById("totalBranches");

const search = document.getElementById("search");
const branchFilter = document.getElementById("branchFilter");

const submitBtn = document.getElementById("submitBtn");
const cancelEdit = document.getElementById("cancelEdit");
const formTitle = document.getElementById("formTitle");
const emptyMessage = document.getElementById("emptyMessage");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

// Save student records
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Dashboard
function updateDashboard() {
    totalStudents.textContent = students.length;

    const branches = new Set(
        students.map(student => student.branch.toUpperCase())
    );

    totalBranches.textContent = branches.size;
}

// Display Students
function displayStudents() {

    studentList.innerHTML = "";

    const searchValue = search.value.toLowerCase();
    const selectedBranch = branchFilter.value.toLowerCase();

    const filteredStudents = students
        .map((student, index) => ({ student, index }))
        .filter(item => {
            const student = item.student;

            const matchesSearch =
                student.name.toLowerCase().includes(searchValue) ||
                student.roll.toLowerCase().includes(searchValue) ||
                student.studentId.toLowerCase().includes(searchValue);

            const matchesBranch =
                !selectedBranch ||
                student.branch.toLowerCase() === selectedBranch;

            return matchesSearch && matchesBranch;
        });

    emptyMessage.style.display =
        filteredStudents.length === 0 ? "block" : "none";

    filteredStudents.forEach(item => {

        const student = item.student;
        const index = item.index;

        const row = document.createElement("tr");

        const values = [
            student.studentId,
            student.name,
            student.roll,
            student.branch,
            student.year,
            student.email,
            student.phone,
            student.address
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editStudent(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.marginLeft = "5px";
        deleteButton.style.background = "#dc3545";

        deleteButton.addEventListener("click", () => {
            deleteStudent(index);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        studentList.appendChild(row);
    });

    updateDashboard();
}

// Add or Update Student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        studentId: document.getElementById("studentId").value.trim(),
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        branch: document.getElementById("branch").value.trim(),
        year: document.getElementById("year").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim()
    };

    const duplicate = students.some((item, index) => {
        return (
            index !== editIndex &&
            (
                item.roll.toLowerCase() === student.roll.toLowerCase() ||
                item.studentId.toLowerCase() === student.studentId.toLowerCase()
            )
        );
    });

    if (duplicate) {
        alert("Student ID or Roll Number already exists!");
        return;
    }

    if (editIndex === -1) {
        students.push(student);
        alert("Student Added Successfully!");
    } else {
        students[editIndex] = student;
        alert("Student Updated Successfully!");
    }

    saveStudents();
    studentForm.reset();
    resetEdit();
    displayStudents();
});

// Edit Student
function editStudent(index) {

    const student = students[index];

    document.getElementById("studentId").value = student.studentId;
    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("branch").value = student.branch;
    document.getElementById("year").value = student.year;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("address").value = student.address;

    editIndex = index;

    formTitle.textContent = "Update Student Details";
    submitBtn.textContent = "Update Student";
    cancelEdit.hidden = false;

    studentForm.scrollIntoView({ behavior: "smooth" });
}

// Cancel Edit
function resetEdit() {

    editIndex = -1;

    formTitle.textContent = "Add Student Details";
    submitBtn.textContent = "Add Student";
    cancelEdit.hidden = true;
}

cancelEdit.addEventListener("click", () => {
    studentForm.reset();
    resetEdit();
});

// Delete Student
function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
        students.splice(index, 1);

        saveStudents();
        displayStudents();

        alert("Student Deleted Successfully!");
    }
}

// Search
search.addEventListener("input", displayStudents);

// Branch Filter
branchFilter.addEventListener("change", displayStudents);

// Initial Display
displayStudents();