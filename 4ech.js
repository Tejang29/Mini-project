function countOddForEach(arr) {
    let count = 0;

    arr.forEach(value => {
        if (value % 2 !== 0) {
            count++;
        }
    });

    return count;
}
