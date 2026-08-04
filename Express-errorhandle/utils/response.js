const sendErrorResponse = (res, err) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    return res.status(statusCode).json({
        status: false,
        message
    });
};

const sendResponse = (res, data, statusCode) => {
    return res.status(statusCode).json({
        status: true,
        data
    });
};

module.exports = {
    sendErrorResponse,
    sendResponse
};