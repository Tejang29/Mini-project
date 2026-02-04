const products = [
  { name: "Pen", price: 10 },
  { name: "Book", price: 120 },
  { name: "Pencil", price: 5 },
  { name: "Bag", price: 500 }
];
function groupProducts(products) { 
  const result={
    cheap:[],
    expensive:[]
  }
  for(let i=0;i<products.length;i++){
    const {name,price}=products[i];
    if(price<100){
      result.cheap.push(name)
    }else{
      result.expensive.push(name)
    }
return result;
  }
}
