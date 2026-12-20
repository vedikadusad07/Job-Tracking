const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Application = require('./models/listing');

const MONGO_URL = "mongodb://127.0.0.1:27017/job_tracking";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

main()
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.get('/', (req,res) => {
    res.send("App is working");
    }
)

// GET all applications
app.get("/api/applications", async (req, res) => {
    try {
        const applications = await Application.find({});
        res.status(200).json(applications);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
});
// POST new application
app.post("/api/applications", async (req, res) => {
    try {
        const newApplication = new Application(req.body);
        await newApplication.save();

        res.status(201).json({
            message: "Application added successfully",
            application: newApplication
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update application
app.put("/api/applications/:id", async (req, res) => {
    try {
        const updatedApplication =
            await Application.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

        if (!updatedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json(updatedApplication);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE application
app.delete("/api/applications/:id", async (req, res) => {
    try {
        const deletedApplication =
            await Application.findByIdAndDelete(req.params.id);

        if (!deletedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json({
            message: "Application deleted successfully"
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


app.listen(8080,() => {
    console.log("Server is listening on port 8080");
})