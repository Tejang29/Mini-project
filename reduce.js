const val=[3,4,5,6,5]

// const user = val.reduce(function(accu,currl){
//     console.log( `${accu}and ${currl}`);
//     return accu + currl ;
// },1)



const user = val.reduce((acc, vg) => acc * vg, 1);
console.log(user);

 