function lastThree(arr) {
    let result=[];
    let i=arr.length-3;

    if(i<0){
        i=0;
    }
    while(i<arr.length){
        result.push(arr[i])
        i++;
    }
    return result;
     }
