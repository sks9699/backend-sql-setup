module.exports = (sequelize, Sequelize) => {
    const UserDocument = sequelize.define("user_documents", {
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV1,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      adhaar_verification_image:{
        type: Sequelize.STRING,
        allowNull: true
      },
      license_verification_image: {
        type: Sequelize.STRING,
        allowNull: true
      },
      police_verification_image: {
        type: Sequelize.STRING,
        allowNull: true
      },
    });
  
    return UserDocument;
  };
  