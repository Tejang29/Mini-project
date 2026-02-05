function objectValuesToArray(obj) { 
    let count=[]
    for(let key in obj){
         count.push(obj[key])
    }
    return count;
}
console.log(objectValuesToArray({ a: 1, b: 2, c: 3 }));
