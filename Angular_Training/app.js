console.log("apps is running");
const students = [
    {name: "Ibtisam", score:95},
     {name: "Marwa", score:96},
    {name: "Manal", score:97},
];


const list = document.getElementById("student-list");
for(const s of students){
    const li = document.createElement("li");
    li.textContent =`${s.name} - ${s.score}`;
    list.appendChild(li);
}