module.exports = (sequelize, Sequelize) => {
    const Authentication = sequelize.define("authentication", {
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV1,
      },
      userId: {
        allowNull: true,
        type: Sequelize.STRING,
      },
      token: {
        allowNull: true,
        type: Sequelize.STRING,
      },
      expiry: {
        allowNull: true,
        type: Sequelize.STRING,
      },
    });
  
    return Authentication;
  };
  