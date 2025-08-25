// Backend API URL
const API_URL = "http://localhost:5000";


// PAGE NAVIGATION (for index.html single-page version)

function showSection(sectionId) {
  const sections = document.querySelectorAll(".card");
  sections.forEach(sec => sec.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}


// ADD STUDENT (add.html)

async function addStudent() {
  const name = document.getElementById("name")?.value.trim();
  const semister = document.getElementById("semister")?.value.trim();
  const batch = document.getElementById("batch")?.value.trim();
  const courseCode = document.getElementById("courseCode")?.value.trim();
  const courseName = document.getElementById("courseName")?.value.trim();
  const cgpa = document.getElementById("cgpa")?.value.trim();

  if (!name || !semister || !batch ||  !courseCode || !courseName) {
    document.getElementById("addMsg").innerText = "⚠️ Please fill in all fields.";
    return;
  }

  const newStudent = { name, semister, batch, courseCode, courseName, cgpa: parseFloat(cgpa) };

  const res = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newStudent)
  });

  if (res.ok) {
    const data = await res.json();
    document.getElementById("addMsg").innerText = `✅ Student ${data.name} added successfully.`;

    // clear form
    document.getElementById("name").value = "";
    document.getElementById("semister").value = "";
    document.getElementById("batch").value = "";
    document.getElementById("courseCode").value = "";
    document.getElementById("courseName").value = "";
    document.getElementById("cgpa").value = "";
  } else {
    document.getElementById("addMsg").innerText = "❌ Failed to add student.";
  }
}


// VIEW STUDENTS (view.html)

async function loadStudents() {
  const tableBody = document.querySelector("#studentsTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "<tr><td colspan='5'>⏳ Loading...</td></tr>";

  try {
    const res = await fetch(`${API_URL}/students`);
    const students = await res.json();

    if (students.length === 0) {
      tableBody.innerHTML = "<tr><td colspan='7'>No students found.</td></tr>";
      return;
    }

    tableBody.innerHTML = "";
    students.forEach(stu => {
      const row = `
        <tr>
          <td>${stu.id}</td>
          <td>${stu.name}</td>
          <td>${stu.semister}</td>
          <td>${stu.batch}</td>
          <td>${stu.courseCode}</td>
          <td>${stu.courseName}</td>
          <td>${stu.cgpa}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  } catch (err) {
    tableBody.innerHTML = "<tr><td colspan='5'>❌ Error loading students.</td></tr>";
  }
}


// EDIT & DELETE STUDENTS (edit.html)

let currentEditId = null;

// Find student by ID
async function findStudent() {
  const id = document.getElementById("searchId").value.trim();
  if (!id) {
    document.getElementById("searchMsg").innerText = "⚠️ Enter a student ID.";
    return;
  }

  const res = await fetch(`${API_URL}/students/${id}`);
  if (res.status === 404) {
    document.getElementById("searchMsg").innerText = "❌ Student not found.";
    document.getElementById("editSection").style.display = "none";
    return;
  }

  const student = await res.json();
  currentEditId = student.id;

  // Fill form with student data
  document.getElementById("editName").value = student.name;
  document.getElementById("editSemister").value = student.semister;
  document.getElementById("editBatch").value = student.batch;
  document.getElementById("editCourseCode").value = student.courseCode;
  document.getElementById("editCourseName").value = student.courseName;
  document.getElementById("editCgpa").value = student.cgpa;

  document.getElementById("editSection").style.display = "block";
  document.getElementById("searchMsg").innerText = `✅ Student ${student.name} loaded.`;
}

// Update student
async function updateStudent() {
  if (!currentEditId) return;

  const updated = {
    name: document.getElementById("editName").value,
    semister: document.getElementById("editSemister").value,
    batch: document.getElementById("editBatch").value,
    courseCode: document.getElementById("editCourseCode").value,
    courseName: document.getElementById("editCourseName").value,
    cgpa: parseFloat(document.getElementById("editCgpa").value)
  };

  const res = await fetch(`${API_URL}/students/${currentEditId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updated)
  });

  if (res.ok) {
    const data = await res.json();
    document.getElementById("editMsg").innerText = `✅ Student ${data.name} updated successfully.`;
  } else {
    document.getElementById("editMsg").innerText = "❌ Failed to update student.";
  }
}

// Delete student
async function deleteStudent() {
  if (!currentEditId) return;

  if (!confirm("Are you sure you want to delete this student?")) return;

  const res = await fetch(`${API_URL}/students/${currentEditId}`, {
    method: "DELETE"
  });

  if (res.ok) {
    document.getElementById("editMsg").innerText = `🗑️ Student deleted successfully.`;
    document.getElementById("editSection").style.display = "none";
    document.getElementById("searchId").value = "";
    currentEditId = null;
  } else {
    document.getElementById("editMsg").innerText = "❌ Failed to delete student.";
  }
}


// AUTO LOAD VIEW PAGE

if (window.location.pathname.endsWith("view.html")) {
  loadStudents();
}
