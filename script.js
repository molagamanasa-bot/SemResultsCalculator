window.onload = function () {
    loadSubjects();
};

function createSubjectInputs() {
    let count = document.getElementById("subjectCount").value;
    let container = document.getElementById("subjectNames");
    container.innerHTML = "";

    for (let i = 0; i < count; i++) {
        container.innerHTML +=
            `<input type="text" placeholder="Subject ${i + 1}" id="sub${i}"><br>`;
    }
}

function saveSubjects() {
    let count = document.getElementById("subjectCount").value;
    let subjects = [];

    for (let i = 0; i < count; i++) {
        subjects.push(document.getElementById("sub" + i).value);
    }

    localStorage.setItem("subjects", JSON.stringify(subjects));
    alert("Subjects Saved");
    loadSubjects();
}

function loadSubjects() {
    let subjects = JSON.parse(localStorage.getItem("subjects"));
    if (!subjects) return;

    let table = `
        <table border="1">
            <tr>
                <th>Subject</th>
                <th>Credits</th>
                <th>Marks</th>
                <th>Grade</th>
            </tr>
    `;

    subjects.forEach(sub => {
        table += `
            <tr>
                <td>${sub}</td>
                <td><input type="number" id="credit_${sub}"></td>
                <td><input type="number" id="marks_${sub}" oninput="calculateGrade('${sub}')"></td>
                <td id="grade_${sub}">-</td>
            </tr>
        `;
    });

    table += `</table>`;
    document.getElementById("studentTable").innerHTML = table;
}

function calculateGrade(subject) {
    let marks = document.getElementById("marks_" + subject).value;
    let grade = "-";

    if (marks >= 90) grade = "A+";
    else if (marks >= 80) grade = "A";
    else if (marks >= 70) grade = "B";
    else if (marks >= 60) grade = "C";
    else if (marks >= 50) grade = "D";
    else grade = "F";

    document.getElementById("grade_" + subject).innerText = grade;
}

function saveStudent() {
    let roll = document.getElementById("roll").value;
    let subjects = JSON.parse(localStorage.getItem("subjects"));
    let students = JSON.parse(localStorage.getItem("students")) || {};

    let data = {};

    subjects.forEach(sub => {
        let credit = Number(document.getElementById("credit_" + sub).value);
        let marks = Number(document.getElementById("marks_" + sub).value);
        let grade = document.getElementById("grade_" + sub).innerText;

        data[sub] = { credit, marks, grade };
    });

    students[roll] = data;
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Saved");
}

function searchStudent() {
    let roll = document.getElementById("searchRoll").value;
    let students = JSON.parse(localStorage.getItem("students")) || {};
    let subjects = JSON.parse(localStorage.getItem("subjects"));

    if (!students[roll]) {
        document.getElementById("output").innerHTML = "Student Not Found";
        return;
    }

    let student = students[roll];

    let totalMarks = 0;
    let totalCredits = 0;
    let totalPoints = 0;
    let resultStatus = "PASS";

    let output = `
        <h3>Marksheet - Roll No: ${roll}</h3>
        <table border="1">
            <tr>
                <th>Subject</th>
                <th>Credits</th>
                <th>Marks</th>
                <th>Grade</th>
            </tr>
    `;

    subjects.forEach(sub => {
        let { credit, marks, grade } = student[sub];

        totalMarks += marks;
        totalCredits += credit;

        let gradePoint = getGradePoint(grade);
        totalPoints += gradePoint * credit;

        if (grade === "F") resultStatus = "FAIL";

        output += `
            <tr>
                <td>${sub}</td>
                <td>${credit}</td>
                <td>${marks}</td>
                <td>${grade}</td>
            </tr>
        `;
    });

    let sgpa = (totalPoints / totalCredits).toFixed(2);

    output += `
        </table>
        <br>Total Marks: ${totalMarks}
        <br>SGPA: ${sgpa}
        <br><strong>Result: ${resultStatus}</strong>
    `;

    document.getElementById("output").innerHTML = output;
}

function getGradePoint(grade) {
    if (grade === "A+") return 10;
    if (grade === "A") return 9;
    if (grade === "B") return 8;
    if (grade === "C") return 7;
    if (grade === "D") return 6;
    return 0;
}