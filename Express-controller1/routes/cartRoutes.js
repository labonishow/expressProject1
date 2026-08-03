const express = require("express");
const router = express.Router();
const cartController = require("../controller/cartController")
router.get('/:userId',cartController.getCartForUse)
router.post('/:userId',cartController.addProductToCart)


module.exports = router;