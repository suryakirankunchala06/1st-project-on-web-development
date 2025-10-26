const studentForm = document.getElementById('studentForm');
const tableBody = document.getElementById('studentTableBody');

let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;


function renderTable() {
  tableBody.innerHTML = '';
  students.forEach((student, index) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${student.name}</td>
      <td>${student.studentId}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td><button class="editBtn" onclick="editStudent(${index})">Edit</button></td>
      <td><button class="deleteBtn" onclick="deleteStudent(${index})">Delete</button></td>
    `;

    tableBody.appendChild(tr);
  });
}


function addOrUpdateStudent(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const email = document.getElementById('email').value.trim();
  const contact = document.getElementById('contact').value.trim();

  if (!name.match(/^[a-zA-Z\s]+$/)) {
    alert('Student name must contain only letters and spaces.');
    return;
  }

  if (!studentId.match(/^\d+$/)) {
    alert('Student ID must be numeric.');
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  if (!contact.match(/^\d{10,}$/)) {
    alert('Contact number must be at least 10 digits.');
    return;
  }

  const student = { name, studentId, email, contact };

  if (editIndex === -1) {
 
    students.push(student);
  } else {
  
    students[editIndex] = student;
    editIndex = -1;
  }

  localStorage.setItem('students', JSON.stringify(students));
  studentForm.reset();
  renderTable();
}

function editStudent(index) {
  const student = students[index];
  document.getElementById('name').value = student.name;
  document.getElementById('studentId').value = student.studentId;
  document.getElementById('email').value = student.email;
  document.getElementById('contact').value = student.contact;
  editIndex = index;
}

function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this record?')) {
    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    renderTable();
  }
}


window.onload = () => {
  renderTable();
};

studentForm.addEventListener('submit', addOrUpdateStudent);
