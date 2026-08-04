const {
    sendResponse,
    sendErrorResponse
} = require("../utils/response");

const getAllProducts = (req, res) => {
    try {
        sendResponse(res, "Fetching all products", 200);
    } catch (err) {
        sendErrorResponse(res, err);
    }
};

const addProduct = (req, res) => {
    try {
        sendResponse(res, "Adding a new Products", 201);
    } catch (err) {
        sendErrorResponse(res, err);
    }
};

const getProductById = (req, res) => {
    try {
        const { id } = req.params;

        if (id <= 0) {
            const err = new Error("Invalid User ID");
            err.statusCode = 400;
            throw err;
        }

        sendResponse(res, `Fetching product with ID: ${id}`, 200);

    } catch (err) {
        sendErrorResponse(res, err);
    }
};

module.exports = {
    getAllProducts,
    addProduct,
    getProductById
};