module.exports = (sequelize, Sequelize) => {
  const Department = sequelize.define("department", {
    uuid: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV1,
    },
    area_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false,
    }
  });

  return Department;
};
