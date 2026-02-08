function sumPositiveNumbers(arr) {
    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            continue; // skip negative numbers
        }
        total += arr[i];
    }

    return total;
}

 console.log(sumPositiveNumbers([3, -1, 5, -2, 4]));
