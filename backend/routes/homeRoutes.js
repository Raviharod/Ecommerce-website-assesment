const express = require("express")
const homeRouter = express.Router();
const homeController = require("../controllers/homeController");

homeRouter.get("/products", homeController.products)

module.exports = homeRouter;