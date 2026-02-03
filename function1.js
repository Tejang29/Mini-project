function user(username,logintime){
    if(username===undefined|| logintime===undefined){
        console.log("please provide all the details")
        return;
    }
    
    return `${username} has logged in at ${logintime}`;
}
console.log(user());