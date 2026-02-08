function calculateDiscount(totalAmount) {
    if(totalAmount>5000){
        return`20% discount`
    }else if(totalAmount>2000){
        return `10% discount`
    }else {
        return `No discount`
    }
 }
console.log(calculateDiscount(2001))