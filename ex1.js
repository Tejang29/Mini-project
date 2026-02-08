function canAccess(age) { 
    if (age>18){
        return `Access granted`;
    }else{
        return `access denied`;
    }
}
console.log(canAccess(16));
