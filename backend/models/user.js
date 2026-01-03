const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/dbconfig");

const User = sequelize.define(
  "User",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = User;
