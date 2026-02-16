function getTotalExpensive(products) {
    return products
        .filter(product => product.price > 100)
        .map(product => product.price)
        .reduce((acc, price) => acc + price, 0);
}
