const SuccessResponse = (
    data, message = "ok", statusCode = 200,
) => ({ data: data.data, status: true, message, metadata: data?.metadata ?? {}, document: "example.com", statusCode });

const ErrorResponse = (
    message = "Interval Server Error", statusCode = 500, stack = null
) => ({ status: false, message: message, document: "example.com", statusCode: statusCode })

export {
    ErrorResponse,
    SuccessResponse,
}