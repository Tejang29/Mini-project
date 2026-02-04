const colors = ["red", "green", "blue"];
function color(arr){
    const [ first, second, third] = arr;
    return ` ${first},  ${second}`;
}
console.log(color(colors));
