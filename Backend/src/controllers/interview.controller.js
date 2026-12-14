const pdfParse = require("pdf-parse")
const generateInterviewReport = require("../services/ai.service")
const interviewReportMongooseModel = require("../models/interviewReport.model")

/**
 * @description Controller to generate interview report based on user self description, resume and job description
 */
async function generateInterviewReportController(req, res) {

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    const interviewReportByAI = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportMongooseModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    })

    res.status(201).json({
        mesage: "interview Report generate successfully",
        interviewReport
    })
}


/**
 * @description Controller to get interview report by interviewId
 */
async function getinterviewReportByIdController(req, res) {

    const { interviewId } = req.params
    const interviewReport = await interviewReportMongooseModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(401).json({
            message: "Interview report not found"
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfu;;y",
        interviewReport
    })
}

/**
 * @description Controller to get all interview reports of logged in user
 */
async function getAllInterviewReportController(req, res) {
    const interviewReports = await interviewReportMongooseModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

module.exports = { generateInterviewReportController, getinterviewReportByIdController, getAllInterviewReportController }