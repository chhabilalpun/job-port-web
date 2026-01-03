const Job = require("../models/job");

// 1. CREATE - Post a new job
createJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 2. READ - Get all job listings
getJobs = async (req, res) => {
  try {
    const jobs = await Job.findAll();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. UPDATE - Update a job posting by ID
updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Job.update(req.body, { where: { id } });

    if (updated) {
      const updatedJob = await Job.findByPk(id);
      return res.status(200).json(updatedJob);
    }

    return res.status(404).json({ message: "Job not found" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. DELETE - Remove a job posting
deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Job.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = { createJob, getJobs, updateJob, deleteJob };
