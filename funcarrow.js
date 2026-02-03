const user ={
    name:"John",
    age:30,
    greet : function(){
        console.log("hello " + this.name);
    }

}
user.greet();
user.name="tejang"
user.greet();





const n={
num1:56
}
const minus=() => {
    //let num1=10;
    console.log(this.n);
}
minus()





const addd = (num1 ,num2) => num1 + num2;
console.log(addd(5,3));