function countUntilAverageExceeds(arr, target) {
    let total = 0;
    let count = 0;
    let i = 0;

    while (i < arr.length) {
        total += arr[i];
        count++;

        let average = total / count;

        if (average > target) {
            break;
        }

        i++;
    }

    return count;
}

console.log(countUntilAverageExceeds([10, 20, 30, 40], 18));