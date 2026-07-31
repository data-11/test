"use strict";

class Person {
    constructor(fullName) {
        this.fullName = fullName;
    }
    showInfo() {
        return `Name: ${this.fullName}`;
    }
}
class Teacher extends Person {
    constructor(fullName, subject) {
        super(fullName);
        this.subject = subject;
    }
    teach() {
        return `${this.fullName} teaches ${this.subject}`;
    }
}
class Student extends Person {
    constructor(id, fullName, course, averageScore, status = "Active") {
        super(fullName);
        this.id = id;
        this.course = course;
        this.averageScore = averageScore;
        this.status = status;
    }
}

const registrar = new Teacher("Eka Nadiradze", "Computer Science");
console.log(registrar.showInfo());
console.log(registrar.teach());

let students = [
    new Student(1, "Nino Kapanadze", "Web Development", 99, "Active"),
    new Student(2, "Giorgi Beridze", "Data Structures", 72, "Active"),
    new Student(3, "Mariam Lomidze", "UI/UX Design", 87, "Inactive"),
    new Student(4, "Luka Chkheidze", "Databases", 68, "Active"),
    new Student(5, "Ana Tsereteli", "Web Development", 95, "Active"),
];
let nextId = students.length + 1;
let editingId = null;
let searchTerm = "";

const form = document.getElementById("student-form");
const nameInput = document.getElementById("fullName");
const courseInput = document.getElementById("course");
const scoreInput = document.getElementById("averageScore");
const searchInput = document.getElementById("search");
const cardsContainer = document.getElementById("cards-container");

function addStudent(fullName, course, averageScore) {
    const newStudent = new Student(nextId++, fullName, course, averageScore, "Active");
    students.push(newStudent);
    renderStudents();
}
function deleteStudent(id) {
    students = students.filter((s) => s.id !== id);
    renderStudents();
}
function updateStudent(id, fullName, course, averageScore) {
    const student = students.find((s) => s.id === id);
    if (!student)
        return;
    student.fullName = fullName;
    student.course = course;
    student.averageScore = averageScore;
    editingId = null;
    renderStudents();
}
function searchStudent(term) {
    if (!term.trim())
        return students;
    return students.filter((s) => s.fullName.toLowerCase().includes(term.trim().toLowerCase()));
}
function toggleStatus(id) {
    const student = students.find((s) => s.id === id);
    if (!student)
        return;
    student.status = student.status === "Active" ? "Inactive" : "Active";
    renderStudents();
}

function renderStudents() {
    const list = searchStudent(searchTerm);
    cardsContainer.innerHTML = "";
    if (list.length === 0) {
        cardsContainer.innerHTML = `<p class="no-results">სტუდენტი ვერ მოიძებნა</p>`;
        return;
    }
    list.forEach((student) => {
        const card = document.createElement("div");
        card.className = "card";
        if (editingId === student.id) {
            card.innerHTML = `
                <input type="text" class="edit-name" value="${student.fullName}" />
                <input type="text" class="edit-course" value="${student.course}" />
                <input type="number" class="edit-score" value="${student.averageScore}" />
                <div class="card-buttons">
                    <button class="save-btn">Save</button>
                    <button class="cancel-btn">Cancel</button>
                </div>
            `;
            card.querySelector(".save-btn").addEventListener("click", () => {
                const newName = card.querySelector(".edit-name").value;
                const newCourse = card.querySelector(".edit-course").value;
                const newScore = Number(card.querySelector(".edit-score").value);
                updateStudent(student.id, newName, newCourse, newScore);
            });
            card.querySelector(".cancel-btn").addEventListener("click", () => {
                editingId = null;
                renderStudents();
            });
        }
        else {
            card.innerHTML = `
                <h3>${student.fullName}</h3>
                <p><strong>Course:</strong> ${student.course}</p>
                <p><strong>Average Score:</strong> ${student.averageScore}</p>
                <p class="status ${student.status === "Active" ? "active" : "inactive"}">
                    <strong>Status:</strong> ${student.status}
                </p>
                <div class="card-buttons">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                    <button class="status-btn">Change Status</button>
                </div>
            `;
            card.querySelector(".edit-btn").addEventListener("click", () => {
                editingId = student.id;
                renderStudents();
            });
            card.querySelector(".delete-btn").addEventListener("click", () => {
                deleteStudent(student.id);
            });
            card.querySelector(".status-btn").addEventListener("click", () => {
                toggleStatus(student.id);
            });
        }
        cardsContainer.appendChild(card);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = nameInput.value.trim();
    const course = courseInput.value.trim();
    const averageScore = Number(scoreInput.value);
    if (!fullName || !course || isNaN(averageScore))
        return;
    addStudent(fullName, course, averageScore);
    form.reset();
});
searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    renderStudents();
});

renderStudents();
