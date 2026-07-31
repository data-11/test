type StudentStatus = "Active" | "Inactive";

interface IStudent {
    id: number;
    fullName: string;
    course: string;
    averageScore: number;
    status: StudentStatus;
}


class Person {
    fullName: string;

    constructor(fullName: string) {
        this.fullName = fullName;
    }

    showInfo(): string {
        return `Name: ${this.fullName}`;
    }
}

class Teacher extends Person {
    subject: string;

    constructor(fullName: string, subject: string) {
        super(fullName);
        this.subject = subject;
    }

    teach(): string {
        return `${this.fullName} teaches ${this.subject}`;
    }
}

class Student extends Person implements IStudent {
    id: number;
    course: string;
    averageScore: number;
    status: StudentStatus;

    constructor(id: number, fullName: string, course: string, averageScore: number, status: StudentStatus = "Active") {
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


let students: Student[] = [
    new Student(1, "Nino Kapanadze", "Web Development", 99, "Active"),
    new Student(2, "Giorgi Beridze", "Data Structures", 72, "Active"),
    new Student(3, "Mariam Lomidze", "UI/UX Design", 87, "Inactive"),
    new Student(4, "Luka Chkheidze", "Databases", 68, "Active"),
    new Student(5, "Ana Tsereteli", "Web Development", 95, "Active"),
];

let nextId: number = students.length + 1;
let editingId: number | null = null;
let searchTerm: string = "";


const form = document.getElementById("student-form") as HTMLFormElement;
const nameInput = document.getElementById("fullName") as HTMLInputElement;
const courseInput = document.getElementById("course") as HTMLInputElement;
const scoreInput = document.getElementById("averageScore") as HTMLInputElement;
const searchInput = document.getElementById("search") as HTMLInputElement;
const cardsContainer = document.getElementById("cards-container") as HTMLDivElement;



function addStudent(fullName: string, course: string, averageScore: number): void {
    const newStudent = new Student(nextId++, fullName, course, averageScore, "Active");
    students.push(newStudent);
    renderStudents();
}

function deleteStudent(id: number): void {
    students = students.filter((s) => s.id !== id);
    renderStudents();
}

function updateStudent(id: number, fullName: string, course: string, averageScore: number): void {
    const student = students.find((s) => s.id === id);
    if (!student) return;
    student.fullName = fullName;
    student.course = course;
    student.averageScore = averageScore;
    editingId = null;
    renderStudents();
}

function searchStudent(term: string): Student[] {
    if (!term.trim()) return students;
    return students.filter((s) =>
        s.fullName.toLowerCase().includes(term.trim().toLowerCase())
    );
}

function toggleStatus(id: number): void {
    const student = students.find((s) => s.id === id);
    if (!student) return;
    student.status = student.status === "Active" ? "Inactive" : "Active";
    renderStudents();
}


function renderStudents(): void {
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

            card.querySelector(".save-btn")!.addEventListener("click", () => {
                const newName = (card.querySelector(".edit-name") as HTMLInputElement).value;
                const newCourse = (card.querySelector(".edit-course") as HTMLInputElement).value;
                const newScore = Number((card.querySelector(".edit-score") as HTMLInputElement).value);
                updateStudent(student.id, newName, newCourse, newScore);
            });

            card.querySelector(".cancel-btn")!.addEventListener("click", () => {
                editingId = null;
                renderStudents();
            });
        } else {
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

            card.querySelector(".edit-btn")!.addEventListener("click", () => {
                editingId = student.id;
                renderStudents();
            });

            card.querySelector(".delete-btn")!.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            card.querySelector(".status-btn")!.addEventListener("click", () => {
                toggleStatus(student.id);
            });
        }

        cardsContainer.appendChild(card);
    });
}


form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const fullName = nameInput.value.trim();
    const course = courseInput.value.trim();
    const averageScore = Number(scoreInput.value);

    if (!fullName || !course || isNaN(averageScore)) return;

    addStudent(fullName, course, averageScore);
    form.reset();
});

searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    renderStudents();
});


renderStudents();
