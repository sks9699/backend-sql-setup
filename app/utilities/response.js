const { EN, JA } = require("../utilities/message");

const successAction = (data, message = 'OK') => {
    return { statusCode: 200, data, message }
}

const failAction = (statusCode = 400, data = null, message = 'Fail') => {
    return { statusCode, data, message }
}

// const successAction = (data, message = 'OK') => {
//     return { statusCode: 200, data, message }
// }

// const failAction = (statusCode = 400, data = null, message = 'Fail',) => {
//     return { statusCode, data, message }
// }

module.exports = {successAction, failAction};