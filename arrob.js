function groupNumbers(arr) { 
    let result={
    even :[],
    odds:[]
    }
    for (let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            result.even.push(arr[i]);
        }else{
            result.odds.push(arr[i]);
        }

}
return result;
}