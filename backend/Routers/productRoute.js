const express = require('express');
const productController = require('../Controllers/productControllers.js');

//creating router instance
const route = express.Router();

//Creating paths for methods
route.get('/get-Product-By-Id/:id', productController.getDataById);
route.post('/add-product', productController.addData);
route.get('/get-products', productController.getProducts);
route.put('/update-product', productController.updateProduct);
route.delete('/delete-product/:id', productController.deleteProduct);
module.exports = route;