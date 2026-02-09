function retryAttempts(maxRetries) {
    let i = 0;
    let result = [];

    do {
        result.push("Attempt " + (i + 1));
        i++;
    } while (i <= maxRetries);

    return result;
}
