module.exports = (sequelize, Sequelize) => {
  const Area = sequelize.define("area", {
    uuid: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV1,
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false,
    }
  });

  return Area;
};
