const Joi = require("joi");
const {
  statusCode,
  message,
  pathTranslations,
} = require("../utilities/message");
const { successAction, failAction } = require("../utilities/response");

const signInSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const createUserSchema = Joi.object({
  role_id: Joi.number().required(),
  first_name: Joi.string().required(),
  last_name: Joi.string().allow(null).allow("").empty(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  phone: Joi.string().allow(null).allow("").empty(),
  dob: Joi.string().allow(null).allow("").empty(),
  age: Joi.string().allow(null).allow("").empty(),
  address: Joi.string().allow(null).allow("").empty(),
  pincode: Joi.string().allow(null).allow("").empty(),
  state: Joi.string().allow(null).allow("").empty(),
  city: Joi.string().allow(null).allow("").empty(),
  basic_salary: Joi.number().allow(null).allow("").empty(),
  da_allowances: Joi.number().allow(null).allow("").empty(),
  hra_allowances: Joi.number().allow(null).allow("").empty(),
  health_allowances: Joi.number().allow(null).allow("").empty(),
  total_allowances: Joi.number().allow(null).allow("").empty(),
  epf: Joi.number().allow(null).allow("").empty(),
  commission: Joi.number().allow(null).allow("").empty()
});

const validationMiddleware = async (req, res, next, schema) => {
  let custom_error_msg = "";

  const options = {
    abortEarly: false, // include all errors
    allowUnknown: false, // ignore unknown props
  };

  if (schema === "adminSignIn") {
    var { error } = signInSchema.validate(req.body, options);
    console.log();
  }

  if (schema === "createUser") {
    var { error } = createUserSchema.validate(req.body, options);
    console.log();
  }

  if (error) {
    let validateErrors = { validationError: error.details[0].message };
    res.status(400).json(validateErrors);
  } else {
    next();
  }

  // if (error) {
  //   return res.status(400).json({
  //     success: false,
  //     message: error.details[0].message,
  //   });
  // }else{
  //   next();
  // }

  // if (error) {
  //   console.error('Validation error:', error.details);
  // } else {
  //   console.log('Validation succeeded:', value);
  // }

  // if (error) {
  //   let result = "";

  //   return res
  //     .status(statusCode.badRequest)
  //     .json(failAction(statusCode.badRequest, "", result));
  // } else {
  //   next();
  // }

  // if (error) {
  //   let validateErrors = { validationError: error.details[0].message };
  //   // res.status(400).json(validateErrors);
  //   let result = "";
  //   if(custom_error_msg){
  //     result = custom_error_msg
  //   }else{
  //     result = error.details[0].message.replace(/\\|"/g, '');
  //   }

  //   return res
  //     .status(statusCode.badRequest)
  //     .json(failAction(statusCode.badRequest, "", result));
  // } else {
  //   next();
  // }
};

// export default validationMiddleware;
module.exports = { validationMiddleware };
