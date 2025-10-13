module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define("user", {
    uuid: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV1,
    },
    role_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    first_name: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    last_name: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    phone: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    dob: {
      type: Sequelize.DATE,
      allowNull: true,
    },
    age: {
      type: Sequelize.INTEGER,
      allowNull: true,
    },
    // area_id: {
    //   type: Sequelize.INTEGER,
    //   // references: {
    //   //   model: 'areas', // name of the Areas table
    //   //   key: 'id',
    //   // },
    //   allowNull: true,
    // },
    // department_id: {
    //   type: Sequelize.INTEGER,
    //   // references: {
    //   //   model: 'departments', // name of the Departments table
    //   //   key: 'id',
    //   // },
    //   allowNull: true,
    // },
    // designation_id: {
    //   type: Sequelize.INTEGER,
    //   // references: {
    //   //   model: 'designations', // name of the Designations table
    //   //   key: 'id',
    //   // },
    //   allowNull: true,
    // },
    address: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    pincode: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    state: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    city: {
      type: Sequelize.STRING,
      allowNull: true,
    },
    is_verified: {
      type: Sequelize.TINYINT,
      allowNull: true
    },
    status: {
      type: Sequelize.TINYINT,
      allowNull: true
    },
    deleted: {
      type: Sequelize.TINYINT,
      defaultValue: 0
    },
    deleted_at: {
      type: Sequelize.DATE
    }
    // employee_type: {
    //   type: Sequelize.STRING,
    //   allowNull: false,
    // },
    // shift_timing_id: {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    // },
    // salary: {
    //   type: Sequelize.DECIMAL(10, 2),
    //   allowNull: true,
    // },
    // aadhar_verification: {
    //   type: Sequelize.BOOLEAN,
    //   allowNull: true,
    // },
    // police_verification: {
    //   type: Sequelize.BOOLEAN,
    //   // defaultValue: false,
    //   allowNull: true,
    // },
    // driver_license: {
    //   type: Sequelize.STRING,
    //   allowNull: true,
    // },
    // cash_van_id: {
    //   type: Sequelize.INTEGER,
    //   allowNull: true,
    // }
  });

  return User;
};
