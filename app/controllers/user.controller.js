const db = require("../models");
const User = db.users;
const UserService = require("../services/user.service");
const {
  statusCode,
  message
} = require("../utilities/message");
const {
  successAction,
  failAction
} = require("../utilities/response");

exports.adminSignIn = async (req, res) => {
  let result = "";
  let locale = "en";
  if (req.body.locale && req.body.locale != "") {
    locale = req.body.locale;
  }
  try {

    let findUser = await User.findOne({
      where: {
        email: req.body.email
      }
    })
    if (findUser && (findUser.role_id == 1 || findUser.role_id == 2 || findUser.role_id == 5)) {
      result = await UserService.signIn(req.body);
      if (result == "userNotExist") {
        return res
          .status(statusCode.unauthorized)
          .json(
            failAction(statusCode.notfound, result, "invalidCredentials", locale)
          );
      } else {
        return res
          .status(statusCode.success)
          .json(successAction(result, "loginSuccess", locale));
      }
    } else {
      return res
        .status(statusCode.unauthorized)
        .json(failAction(statusCode.unauthorized, result, 'unauthorized', locale));
    }
  } catch (error) {
    return res
      .status(statusCode.serverError)
      .json(failAction(statusCode.serverError, result, error.message));
  }
};

exports.create = async (req, res) => {

  console.log('create user');
  let result = "";
  try {
    result = UserService.create(req.body);
    result
      .then((response) => {
        if (response === "userExist") {
          return res
            .status(statusCode.emailOrUserExist)
            .json(failAction(statusCode.emailOrUserExist, result, "userEmailExists"));
        } else {
          return res
            .status(statusCode.success)
            .json(successAction(result, "userCreated"));
        }
      })
      .catch((error) => {
        console.log("ERROR => ", error);
      });
  } catch (error) {
    return res
      .status(statusCode.serverError)
      .json(failAction(result, error.message));
  }
};

exports.logout = async (req, res) => {
  let result = "";
  try {
    result = await UserService.logout(req.user);
    return res
      .status(statusCode.success)
      .json(successAction(result, "logoutSuccess"));
  } catch (error) {
    console.log("error");
    // logger.error("Error @ ", error);
    //return res.status(statusCode.serverError).json(failAction(statusCode.serverError, result, error.message))
  }
};

exports.getAllUSers = async (req, res) => {
  let result = "";
  try {
    result = await UserService.getAllUSers(req.query);
    return res
      .status(statusCode.success)
      .json(successAction(result, "usersList"));
  } catch (error) {
    return res
      .status(statusCode.serverError)
      .json(failAction(statusCode.serverError, result, error.message));
  }
};