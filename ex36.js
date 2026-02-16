function frequencyCounter(arr) {
    return arr.reduce((acc, num) => {
        if (acc[num]) {
            acc[num]++;
        } else {
            acc[num] = 1;
        }
        return acc;
    }, {});
}
