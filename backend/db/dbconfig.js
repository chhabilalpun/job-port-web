// require("dotenv").config(); // 1. Load your .env variables first
const { Sequelize } = require("sequelize");

// 2. Initialize the connection instance
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  logging: false, // Keeps your console clean
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Required for Supabase
    },
  },
});

// 3. The function you mentioned to connect and sync tables
const connectDB = async () => {
  try {
    await sequelize.authenticate(); // Verify the connection

    // Creates/Updates tables in Supabase automatically based on your Models
    await sequelize.sync({ alter: true });

    console.log("Database connection & tables synchronized successfully");
  } catch (error) {
    console.error("Unable to connect the database:", error.message);
  }
};

// 4. Export BOTH the instance and the function
module.exports = { sequelize, connectDB };
