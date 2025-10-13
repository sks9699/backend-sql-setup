const jwt = require("jsonwebtoken")
const db = require("../../models");
const Authentication = db.authentications;
const User = db.users;
// const UserService = require("../services/user.service");
const {
    statusCode,
    message
} = require("../../utilities/message");
const {
    successAction,
    failAction
} = require("../../utilities/response");
const userModel = require("../../models/user.model");

/*********** Verify token *************/
const checkAdminToken = async (req, res, next) => {
    try {
        let token = req.headers.authorization;
        if (token) {
            token = token.replace("Bearer ", "")
            const decoded = await jwt.verify(token, "secret-ss-token");

            const auth = await Authentication.findOne({
                where: {
                    userId: decoded.id,
                    token: token
                }
            })

            if (auth) {
                let userData = await User.findOne({
                    where: {
                        id: decoded.id
                    }
                })
                if (userData && userData.role_id == 1) {
                    req.user = {
                        ...decoded,
                        token
                    };
                    next();
                } else {
                    return res.status(statusCode.unauthorized).json(failAction(statusCode.unauthorized, null, message.unauthorized))
                }

            } else {
                return res.status(statusCode.unauthorized).json(failAction(statusCode.unauthorized, null, message.unauthorized))
            }

        } else {
            return res.status(statusCode.unauthorized).json(failAction(statusCode.unauthorized, null, message.tokenRequired))
        }
    } catch (err) {
        console.log('error', err)
        return res.status(statusCode.serverError).json(failAction(statusCode.serverError, null, message.tokenRequired))
    }
};

module.exports = checkAdminToken;