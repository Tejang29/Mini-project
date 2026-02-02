const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { b: 20, d: 4 };
result={

}

function mergeObjects() {
    for (let key in obj1) {
        result[key] = obj1[key];
    }
    for (let key in obj2) {
        result[key] = obj2[key];
    }
    return result;
}
console.log(mergeObjects(obj1, obj2));




    


        
