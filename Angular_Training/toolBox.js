
const scores=[4,5,6,7,8,9];
console.log(scores.includes(4));
console.log(scores.indexOf(6));
console.log(scores.some(s=> s<50));
console.log(scores.every(s=> s>50));


const nums= [1,2,3,4,5,6,7,8,9,10];
console.log(nums.sort((a,b)=> b-a ));
console.log(nums);
console.log([...nums].sort((a,b)=> a-b ));
console.log(nums);

console.log(nums.slice(-6,-2));
console.log(nums.slice(-4,-3));
console.log(nums.join(","));

const names=["Ibtisam", "Wejdan", "Sara"]

for(let i=0; names.length;i++){
    console.log(names);
    break;
}

const str = "Ibtisam";
for(let i = -1; i >= -str.length; i--){
    console.log(i);
}