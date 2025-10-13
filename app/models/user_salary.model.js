module.exports = (sequelize, Sequelize) => {
    const UserSalary = sequelize.define("user_salaries", {
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV1,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      basic_salary:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      },
      da_allowances:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      },
      hra_allowances:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      },
      health_allowances:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      },
      total_allowances:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      },
      epf:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      },
      commission:{
        type: Sequelize.FLOAT.UNSIGNED,
        allowNull: true
      }
    });
  
    return UserSalary;
  };
  