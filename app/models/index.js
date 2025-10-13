const {
  local,
  staging
} = require("../config/db.config.js");
let dbConfig
if (process.env.NODE_ENV == "staging") {
  dbConfig = staging
} else {
  dbConfig = local
}

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  // operatorsAliases: false,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.users = require("./user.model.js")(sequelize, Sequelize);
db.authentications = require("./authentication.model.js")(sequelize, Sequelize);
db.user_documents = require("./user_document.model.js")(sequelize, Sequelize);
db.user_salaries = require("./user_salary.model.js")(sequelize, Sequelize);


module.exports = db;