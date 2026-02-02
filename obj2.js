const user ={
    email:"fghjk@gmaul.com",
    age:78,
    fullname:{
        firstname:"jai",
        lastname:"kumar"
    }
}
// console.log(user.fullname.firstname);
const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}

const obj3={...obj1,...obj2}
// console.log(obj3);
let data=[
    {id:1,
        name:"jai"
    }
]
// console.log(data);
// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.hasOwn(user, 'name'));


const product ={
    name:"laptop",
    price:456652,
    brand:"hp"
}

const {brand:br}=product
console.log(br);    

{
    name:"ghj"
}