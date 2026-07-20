/*const student = {
    name: "Ikhlas",
    score: "95",
    cohor: "Code Legends",
    passed:true
};

console.log(student.name);
console.log(student["name"]);
console.log(student.email);

student.name = "Ishaq";
student.score = "93";
student.email = "123@gmail.com";

console.log(student);

const students = [
    {name:"Anfal", score:90},
    {name:"Manal", score:88},
    {name:"Maha", score:83},
    {name:"Marwa", score:76},
];

console.log(students[0].name);
console.log(students.map(s=>s.name));

for(const s of students){
    console.log(s);
}*/

const student={
    name: "Ishaq",
    score: 95,
    cohort: "Code champs"
};
const {name,score} = student;
console.log(`${name} : ${score}`);

const updateStudent = {...student,score:92};
console.log(updateStudent);

const a = [1,2,3];
const b = [...a,4];
console.log(b);

function describe ({name,score}){
    return `${name} score ${score}`;
}

console.log(describe(student));