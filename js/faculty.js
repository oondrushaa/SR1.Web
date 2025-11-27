// Базовий клас кафедр
class Faculty {
    constructor(name, departments) {
        this.name = name;
        this.departments = departments;
    }
}

let faculties = [];

// Зчитування з хмарного сховища
async function populate() {
    const requestURL = "https://api.jsonbin.io/v3/b/6927e4ebae596e708f738c72";
    const request = new Request(requestURL);
    const response = await fetch(request);
    
    if (response.ok) {
        const data = await response.json();
        createFaculties(data.record);
        showHeader();
        showFaculties();
    } else {
        alert("Помилка при завантаженні даних");
    }
}

// Створення масиву об'єктів
function createFaculties(obj) {
    for (const facultyName in obj) {
        const faculty = new Faculty(facultyName, obj[facultyName]);
        faculties.push(faculty);
    }
}

// Виведення заголовку
function showHeader() {
    const header = document.querySelector("header");
    const h1 = document.createElement("h1");
    h1.innerText = "Перелік кафедр за факультетами";
    header.appendChild(h1);
}

// Виведення факультетів
function showFaculties() {
    const main = document.querySelector("article");

    faculties.forEach(faculty => {
        const divFaculty = document.createElement("div");
        divFaculty.className = "faculty";

        const h2 = document.createElement("h2");
        h2.textContent = faculty.name;
        divFaculty.appendChild(h2);

        const list = document.createElement("ul");
        faculty.departments.forEach(dep => {
            const li = document.createElement("li");
            li.textContent = dep;
            list.appendChild(li);
        });

        divFaculty.appendChild(list);
        main.appendChild(divFaculty);
    });
}

// Запуск
populate();
