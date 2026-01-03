const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/dbconfig");

const Job = sequelize.define("Job", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  company: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  salary: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  category: {
    type: DataTypes.ENUM(
      "IT",
      "Health",
      "Engineer",
      "Finance",
      "Education",
      "Other"
    ),
    defaultValue: "Other",
  },
});

module.exports = Job;
