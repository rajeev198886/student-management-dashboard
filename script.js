const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

const totalStudents = document.getElementById("totalStudents");
const averageAge = document.getElementById("averageAge");

let students = [];

// Add Student

studentForm.addEventListener("submit", function(e){

    e.preventDefault();

    const student = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        age: Number(document.getElementById("age").value),
        mobile: document.getElementById("mobile").value

    };

    students.push(student);

    displayStudents();

    studentForm.reset();

});


// Display Students

function displayStudents(){

    studentTableBody.innerHTML = "";

    students.forEach((student,index)=>{

        const row = document.createElement("tr");

        row.innerHTML = `

        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.age}</td>
        <td>${student.mobile}</td>

        <td>
            <button
            class="delete-btn"
            onclick="deleteStudent(${index})">
            Delete
            </button>
        </td>

        `;

        studentTableBody.appendChild(row);

    });

    updateStatistics();

}


// Delete Student

function deleteStudent(index){

    students.splice(index,1);

    displayStudents();

}


// Dashboard Statistics

function updateStatistics(){

    totalStudents.textContent = students.length;

    if(students.length === 0){

        averageAge.textContent = 0;

        return;

    }

    let totalAge = 0;

    students.forEach(student=>{

        totalAge += student.age;

    });

    averageAge.textContent =
    (totalAge/students.length).toFixed(1);

}