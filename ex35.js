function getMostExpensive(products){
    return products((acc,product)=>{
        return product.price>acc.price ? product : acc
    });
}