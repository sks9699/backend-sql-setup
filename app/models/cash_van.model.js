module.exports = (sequelize, Sequelize) => {
  const CashVan = sequelize.define("cash_van", {
    uuid: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV1,
    },
    area_id: {
      type: Sequelize.INTEGER,
      // references: {
      //   model: 'areas', // name of the Areas table
      //   key: 'id',
      // },
      allowNull: false,
    },
    cash_van_number: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    },
    rc: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    insurance: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    pollution: {
      type: Sequelize.STRING,
      allowNull: false,
    }
  });

  return CashVan;
};
