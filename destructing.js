// const user = {
//   name: "Tejang",
//   age: 22,
//   city: "Pune"
// };

// function userinfo({ name, city }) {
//   return `${name} lives in ${city}`;
// }

// userinfo(user);

// function printUser(user) {
//     return `${user.name} is ${user.age} years old`;
//  }
//  console.log(printUser({ name: "Aman", age: 25 }));

const product = {
  title: "Laptop",
  price: 50000
};

function cost(product) {
    const { title: productName, price } = product;
    return `${productName} costs ${price}`;
}


