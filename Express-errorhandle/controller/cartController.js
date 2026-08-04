const {
    sendResponse,
    sendErrorResponse
} = require("../utils/response");


const getCartForUse = (req, res) => {
    try {
        const { userId } = req.params;

        if (userId <= 0) {
            const err = new Error("Invalid User ID");
            err.statusCode = 400;
            throw err;
        }

        sendResponse(res, `Fetching cart for user with ID: ${userId}`, 200);

    } catch (err) {
        sendErrorResponse(res, err);
    }
};

const addProductToCart = (req, res) => {
    try {
        const { userId } = req.params;

        if (userId <= 0) {
            const err = new Error("Invalid User ID");
            err.statusCode = 400;
            throw err;
        }

        sendResponse(res, `Adding product to cart for user with ID: ${userId}`, 200);

    } catch (err) {
        sendErrorResponse(res, err);
    }
};

module.exports = {
    getCartForUse,
    addProductToCart
};