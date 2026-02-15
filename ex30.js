function getProductNames(products) { 
    return products.map((product)=>product.name)
}
console.log(getProductNames([
  { name: "Pen", price: 10 },
  { name: "Book", price: 120 }
]
))
