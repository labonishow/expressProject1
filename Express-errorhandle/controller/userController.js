const {
    sendResponse,
    sendErrorResponse
} = require("../utils/response");

const getAllUsers = (req, res) => {
    try {
        sendResponse(res, "Fetching all users", 200);
    } catch (err) {
        sendErrorResponse(res, err);
    }
};

const addUser = (req, res) => {
    try {
        sendResponse(res, "Adding a new user", 201);
    } catch (err) {
        sendErrorResponse(res, err);
    }
};

const getUserById = (req, res) => {
    try {
        const { id } = req.params;

        if (id <= 0) {
            const err = new Error("Invalid User ID");
            err.statusCode = 400;
            throw err;
        }

        sendResponse(res, `Fetching user with ID: ${id}`, 200);

    } catch (err) {
        sendErrorResponse(res, err);
    }
};

module.exports = {
    getAllUsers,
    addUser,
    getUserById
};