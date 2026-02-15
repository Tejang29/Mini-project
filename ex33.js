function getTotalPrice(products) {
    return products.reduce((acc,product)=>{
          return acc + products.price
    },0)
 }
