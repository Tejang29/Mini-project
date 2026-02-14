function totalAvailableStock(stock) { 
    let total=0
    let i=0
    while(i<stock.length&& stock[i]!==0){
        total +=stock[i]
        i++
    }
    return total
}
console.log(totalAvailableStock([10, 5, 0,8, 20]));
