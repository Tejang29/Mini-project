function countUntilLimit(arr, limit) {
    let total = 0;
    let count = 0;
    let i = 0;

    while (i < arr.length && total <= limit) {
        total += arr[i];
        count++;
        i++;
    }

    return count;
}

 console.log(countUntilLimit([5, 4, 3, 6, 2], 10));
