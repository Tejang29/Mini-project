function collectUntilFive(arr) {
    let result =[];
    let i=0
    while(i<arr.length&&arr[i]!==5){
        result.push(arr[i])
        i++
    }
    return result
 }
