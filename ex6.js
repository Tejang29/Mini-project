function processSensorData(arr) {
    let sum=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]<0)
        continue;
    if(arr[i]===0)
        break;
    sum +=arr[i]
}
return sum
 }
 console.log(processSensorData([5, -1, 3, 0, 10]));

