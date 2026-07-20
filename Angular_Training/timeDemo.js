/*console.log("1. First");

console.log("3. Third");

setTimeout(() => {
    console.log("2. Second")
}
    ,0);*/


/*
 fetch("http://universities.hipolabs.com/search?name=middle")
.then(pizza=>{pizza.json(),console.log(pizza)})
//.then(abc=>{console.log(abc);})
.catch(e=>{console.log("this is an error | "+e);}); //when fetch is rejected
console.log("After fetch");*/

/*
async function loadUniversity(){
    const response = await fetch ("http://universities.hipolabs.com/search?name=middle");
    const data = await response.json();
    console.log(data);
}
loadUniversity();*/


async function loadUniversity(){
    try{
    const response = await fetch ("http://universities.hipolabs.com/search?name=middle");
    const data = await response.json();
    console.log("Got" + data.length);
    return data;
}catch(error){
    console.log("Error", error);
    return[];
}
}
loadUniversity();