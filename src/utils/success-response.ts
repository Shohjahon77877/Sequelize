export const successHandle = (data: object, statusCode = 200) => {
    return {
        statusCode: statusCode,
        message: 'Success',
        data: data
    }
}