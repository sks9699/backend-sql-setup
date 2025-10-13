const db = require("../models");
const User = db.users;
const UserSalary = db.user_salaries;
const UserDocument = db.user_documents;
const {
  generateOtp,
  generateRandom,
  sendEmail,
  maskPhoneNumber,
  generateSMSOtp,
  sendSMS
} = require("../utilities/universal");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Authentication = db.authentications;
const { Op, sequelize, UUID, col, fn } = require("sequelize");
const Companies = db.companies;
const Roles = db.roles;
const Permissions = db.permissions;
const Checklist = db.checklists;
const Setting = db.settings;

module.exports = {

  signIn: async (body) => {
    try {
      const userData = await User.findOne({
        where: {
          email: body.email,
          deleted: 0,
        }
      });

      if (!userData) {
        return "userNotExist";
      } else {
        const passwordCompare = await bcrypt.compare(
          body.password,
          userData.password
        );
        if (passwordCompare === false) {
          return "userNotExist";
        } else {
          await Authentication.destroy({
            where: {
              userId: userData.id,
            },
          });

          const loginToken = jwt.sign(
            {
              email: userData.email,
              id: userData.id,
            },
            "secret-ss-token"
          );
          const exp_date = new Date();
          exp_date.setHours(exp_date.getHours() + 2);
          const authData = {
            userId: userData.id,
            token: loginToken,
            expiry: exp_date.toISOString(),
          };
          const authenticationData = await Authentication.create(authData);
          userData.dataValues.token = loginToken;
          return userData;
        }
      }
    } catch (error) {
      // logger.error("login Service Error @ ", error);
      throw new Error(error);
    }
  },

  create: async (body) => {

    console.log('hhhhh');
    let result = "";
    let emailContent = "";
    let subject = "";
    try {
      const userData = await User.findOne({
        where: {
          email: body.email,
        },
      });

      if (!userData) {
        const userPassword = body.password;
        const salt = bcrypt.genSaltSync(10);
        body.password = bcrypt.hashSync(body.password, salt);
        // body.status = 1;

        const userBasicInfo = {
          role_id: body.role_id,
          first_name: body.first_name,
          last_name: body.last_name,
          email: body.email,
          password: body.password,
          phone: body.phone,
          dob: body.dob,
          age: body.age,
          address: body.address,
          pincode: body.pincode,
          state: body.state,
          city: body.city,
          status: 1
        }
        result = await User.create(userBasicInfo);

        const createdUserId = result.id;

        console.log("createdUserId", createdUserId);

        const userSalaryInfo = {
          user_id: createdUserId,
          basic_salary: body.basic_salary,
          da_allowances: body.da_allowances,
          hra_allowances: body.hra_allowances,
          health_allowances: body.health_allowances,
          total_allowances: body.total_allowances,
          epf: body.epf,
          commission: body.commission
        }

        // await UserSalary.create(userSalaryInfo);

        const userDocuments = {
          user_id: createdUserId
        }

        // await UserDocument.create(userDocuments);

        subject = "You are registered successfully";
        emailContent = `Hello ${body.first_name},
        <p>You are added as a user successfully. You can login using below credentials.</p>
        <p><b>Email</b>: ${body.email}</p>
        <p><b>Password</b>: ${userPassword}</p>
        <p>Thank You</p>`;

        await sendEmail(body.email, subject, emailContent);

        return result;
      } else {
        return "userExist";
      }
    } catch (error) {
      throw new Error(error);
    }
  },

  logout: async (user) => {
    const auth = await Authentication.destroy({
      where: {
        userId: user.id,
        token: user.token,
      },
    });
    return auth;
  },

  getAllUSers: async (query) => {
    try {
      const page = parseInt(query.page) || 1;
      let limit = parseInt(query.limit) || 10;
      const search = query.search || "";
      let offset = (page - 1) * limit;
      const type = query.type || "";
      const sortBy = query.sortBy || "createdAt"; 
      const sort = query.sort || "DESC";

      let where = {
        role_id: {
          [Op.ne]: 1,
        },
        deleted: 0,
      };

      const totalUsers = await User.count({
        where,
      });

      if (offset >= totalUsers) {
        offset = 0;
        limit = 0;
      }

      const options = {
        where,
        order: [[sortBy, sort]],
        limit: limit,
        offset: offset,
      };

      const users = await User.findAll(options);

      return {
        total: totalUsers,
        page: page,
        pageSize: limit,
        users: users
      };
    } catch (error) {
      throw new Error(error);
    }
  }
};
