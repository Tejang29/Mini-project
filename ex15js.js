function firstThree(arr) { 
    let result =[]
    let i=0;
    while(i<arr.length&&arr[i]<arr[3]){
        result.push(arr[i])
        i++
    }
    return result
}
console.log(firstThree([10, 20, 30, 40, 50]));