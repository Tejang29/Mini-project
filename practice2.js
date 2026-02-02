const users = [
  { id: 1, name: "Aman", age: 21 },
  { id: 2, name: "Ravi", age: 17 },
  { id: 3, name: "Neha", age: 25 }
];
const result ={
    adults:[],
    minors:[]
}
for(let i=0;i<users.length;i++){
    if(users[i].age<18){
        result.adults.push(users[i].name);
    }else{
        result.minors.push(users[i].name);
    }
}
console.log(result)