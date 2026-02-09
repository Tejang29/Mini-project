function collectUntilNegative(arr) {
    let result=[]
    let i=0;
    while(arr[i]>=0){
        result.push(arr[i]) 
        i++;
    }
    return result
 }
 console.log(collectUntilNegative([2, 4, 6, -1, 9]));

