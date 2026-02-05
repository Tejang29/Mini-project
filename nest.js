function countTotalElements(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            count++;
        }
    }

    return count;
}
