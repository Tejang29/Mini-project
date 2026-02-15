products=[
  { name: "Pen", price: 10 },
  { name: "Book", price: 120 },
  { name: "Bag", price: 500 }
]

function getAffordableProducts(products, maxPrice) {
    return products.filter(product => product.price <= maxPrice);
}


