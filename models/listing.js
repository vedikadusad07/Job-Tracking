const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    companyName: {
        type: String,
        required: true
    },
    jobRole: {
        type: String,
        required: true
    },
    location: {
    type: String
  },
    dateApplied: {
        type: Date,
        required: true
    },
    jobLink: {
        type: String
    },
    notes: {
        type: String
    },
    status: {
        type: String,
        enum: ["Applied", "Interview","Offer","Rejected"],
        default: "Applied"
    }
});

const Application = mongoose.model("Application", listingSchema);
module.exports = Application;