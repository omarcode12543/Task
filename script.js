let button = document.getElementById("add")
let products = []
function addp(){
    let product={
    "tname":document.getElementById("tname").value,
    "cname":document.getElementById("cname").value,
    "dtime":document.getElementById("dtime").value,
}

products.push(product)
console.log(products);
document.getElementById("name+food").innerText = product.tname
document.getElementById("date+task").innerText = product.dtime
document.getElementById("food+price").innerText = product.cname



}