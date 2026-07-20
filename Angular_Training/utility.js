const students=[
    {name: "Ibtisam", score:98},
    {name: "Asma", score:99},
    {name: "Sara", score:40}
]
/*
for (const s of students){
    console.log(s.name);
}

const names = students.map(s=> s.name);
console.log(names);

const scores = students.map(s=> s.score);
console.log(scores);

for (const s of students){
    if(s.score >=50){
        console.log(s.score);
    }
}


for (const s of students){
    if(s.score >=50){
        console.log(s);
    }
}

const passed = students.filter(s=> s.score>=50);
console.log(passed);

const n = students.filter(s=> s.name==="Ibtisam");
console.log(n);

for (const s of students){
    if(s.name==="Sara"){
        console.log(s);
        break;
    }
}

const n2 = students.find(s=> s.name==="Asma");
console.log(n2);*/

/*
const n4 = students.map(function getGrade(score){
    for(const s of students){
    if(s.score>= 50){
        console.log(s);
    }}
});
console.log(n4);

const n5 = students.filter(function (s){
   return s.score>=50
});
console.log(n5);
*/


const total = students.reduce((sum,s)=> sum +s.score, 0);
console.log(total);
