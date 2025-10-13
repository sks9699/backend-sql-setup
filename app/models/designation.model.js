module.exports = (sequelize, Sequelize) => {
  const Designation = sequelize.define("designation", {
    uuid: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV1,
    },
    area_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    department_id: {
      type: Sequelize.INTEGER,
      // references: {
      //   model: 'departments',
      //   key: 'id',
      // },
      allowNull: false,
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false,
    }
  });

  return Designation;
};
