function get(users) {
    let result = {
        adults: [],
        minors: []
    };

    for (let i = 0; i < users.length; i++) {
        const { name, age } = users[i];

        if (age >= 18) {
            result.adults.push(name);
        } else {
            result.minors.push(name);
        }
    }

    return result;
}
get(users);