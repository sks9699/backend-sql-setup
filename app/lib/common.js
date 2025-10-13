const md5 = require("md5");
const encryptpassword = (password) => {
    return bcrypt.hashSync(password);
};

module.exports = { encryptpassword };