function countPassed(scores) {
    let i = 0;
    let count = 0;

    while (scores[i] >= 40) {
        count++;
        i++;
    }

    return count;
}

