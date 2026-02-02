
const symol=("$$$$$$$")
const Employee={
    name:"jai",
    age:30,
    symol:symol,
    email:"jhonjhon@gmail.com",
    contact:456784567,
    isloggedin:true
}
Employee.greet = function(){
    if(this.isloggedin===true){
    console.log(`"good morning" ${this.name}`);
    console.log(Employee);
    }else{
        console.log("please log in");
    }
}
 Employee.greet();





// let Employee2={
//     name:"jai",
//     age:30,
//     email:"jhonjhon@gmail.com",
//     contact:456784567,
//     isloggedin:true
// }

// console.log(Employee,Employee2);

// Employee2.isloggedin=false
// console.log(Employee2);
// Object.freeze(Employee2)
// Employee2.age=35
// console.log(Employee2);
