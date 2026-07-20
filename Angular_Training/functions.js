/*function getGrade(score){
    if (score>= 90){
        return "Grade A";
    }
    if(score < 50){
       return "Fail";
    }
      return "Pass";
}

console.log(getGrade(95));
console.log(getGrade(60));
console.log(getGrade(40));

function double(n){
    return n*2;
}

const result = double(16);

const result =(n) => {
return n*2;
};*/
/*
function getDouble(n){
    return n*2;
}

const result1 = getDouble(4);
const result2 = (n) => { return n*2;};
const result3 = (n) => n*2;

console.log(getDouble(4), result2(5),result3(6));*/

/*
function describe(name, score, cohort = "Code Champs"){
    return `${name} from ${cohort} scored ${score}`
}

console.log(describe("Qais", 89));
console.log(describe("Qais",89,"Code Legends"));
console.log(describe("Qais"));

const result = (name, score, cohort = "Code Champs") => {
    return `${name} from ${cohort} scored ${score}`;
};

const result2= (name, score, cohort = "Code Champs") => 
    `${name} from ${cohort} scored ${score}`;

console.log(result("Ibtisam", 92));
console.log(result2("Ibtisam", 92));

const result5= () => {
    return ["Qais", "Ahmed", "Faisal"];
};
console.log(result5());
const result6= () => ["Qais", "Ahmed", "Faisal"];
console.log(result6());

const names = ["Qais", "Ahmed", "Faisal"];
console.log(names.length);
names.push("Salim");
console.log(names);

names= ["Walaa", "Wejdan"];
console.log(names);*/

const names = ["Qais", "Ahmed", "Faisal"];
for (let i=0; i<names.length;i++){
    console.log(`${i} : ${names[i]}`);
}


for(let n of names){
    console.log(n);
}