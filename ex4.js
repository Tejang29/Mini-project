function findFirstNegative(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            return arr[i];
        }
    }
    return "None";
}

 
 console.log(findFirstNegative([5, 3, -2, -7]));
