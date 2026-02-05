// function getUserInfo(user) {
//     const {name ,age } = user;
//     return `${name} is ${age} years old`
//  }
//  console.log(getUserInfo({ name: "Tejang", age: 22 }));

// function getFirstTwo(arr) {
//     const [first, second,third]= arr
//     return `"${first} ${second}"`
//  }
//  console.log(getFirstTwo(["red", "green", "blue"]));
function getAdultNames(users) {
    let result = [];

    for (let i = 0; i < users.length; i++) {
        const { name, age } = users[i];

        if (age >= 18) {
            result.push(name);
        }
    }

    return result;
}

