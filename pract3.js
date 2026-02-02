function countTypes(arr) {
    const result = {
        number: 0,
        string: 0,
        boolean: 0
    };

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
            result.number++;
        } else if (typeof arr[i] === "string") {
            result.string++;
        } else if (typeof arr[i] === "boolean") {
            result.boolean++;
        }
    }

    return result;
}

console.log(countTypes([1, "a", true, 2, false, "b", 3]));
