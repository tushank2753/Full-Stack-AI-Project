const mongoose = require("mongoose")


const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        require: [true, "Question is required"]
    },
    intention: {
        type: String,
        require: [true, "Intention is requied"]
    },
    answer: {
        type: String,
        require: [true, "Answer is required"]
    }
},{
    _id: false
})

const behaviourQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        require: [true, "Question is required"]
    },
    intention: {
        type: String,
        require: [true, "Intention is requied"]
    },
    answer: {
        type: String,
        require: [true, "Answer is required"]
    }
},{
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        require: [true, "Skill is required"]
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        require: [true, "Serverity is required"]
    }
},{
    _id: false
})

const preprationPlanSchema = new mongoose.Schema({
    day: {
        type: String,
        require: [true, "Day is required"]
    },
    focus: {
        type: String,
        require: [true, "Focus is required"]
    },
    task: [{
        type: String,
        require: [true, "Task is required"]
    }]
})

const interviewReportSchema = new mongoose.Schema({
    jonDescription: {
        type: String,
        require: true
    },
    resume: {
        type: String
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestions: [technicalQuestionSchema],
    behaviourQuestion: [behaviourQuestionSchema],
    skillGap: [skillGapSchema],
    preprationPlan: [preprationPlanSchema]
},{
    timestamps: true
})

const interviewReportModel = mongoose.model("interviewReport", interviewReportSchema)
module.exports = interviewReportModel;