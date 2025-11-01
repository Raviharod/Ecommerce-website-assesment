const products = require("../store/productdata");


exports.products = (req, res)=>{
    console.log("reached to the products controller")
    res.json(products);
}