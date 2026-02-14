function sumIgnoringZeros(arr) {
    let total=0;
    let i=0
    while(i<arr.length){
        total+=arr[i]
        i++
    }
    return total;
 }
 console.log(sumIgnoringZeros([5, 0, 3, 0, 2]));
