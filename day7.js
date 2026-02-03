// let user={
//     name:"tejang",
//     age:24,
// }

// function greet(){
//     console.log(`hello ${this.name}`);
// }
// greet.call(user)

function addnumber(num1 ,num2){
    console.log( num1 + num2 )
    let result= num1+ num2
    return result ;
}

let result=addnumber(5,2)
 console.log("result:",result )