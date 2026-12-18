import React, { useState, useRef } from "react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";

const Home = () => {
  const { loading, generateReport, reports } = useInterview();
  const [jobDescription, setjobDescription] = useState("");
  const [selfDescription, setselfDescription] = useState("");
  const resumeInputRef = useRef();

  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    if (!data) return; // fail hua to yahin ruk jao
    navigate(`/interview/${data._id}`);
  };

  if (loading) {
    return (
      <main>
        <h1>Loading your data..</h1>
      </main>
    );
  }

  return (
    <main className="home min-h-screen bg-[#1a1722] px-4 py-10 text-[#fbfafb] sm:px-6">
      <div>
        {" "}
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Create Your Custom{" "}
            <span className="bg-linear-to-r from-[#a99bbf] to-[#7661db] bg-clip-text text-transparent">
              Interview Plan
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#a99bbf]">
            Let our AI analyze the job requirements and your unique profile to
            build a winning strategy.
          </p>
        </div>
        {/* Main Form */}
        <div className="interview-input-group mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-xl border border-[#86819e] bg-[#261f32] shadow-2xl md:grid-cols-2">
          {/* Left Section */}
          <div className="left flex flex-col border-b border-[#86819e] p-5 sm:p-7 md:border-b-0 md:border-r">
            <div className="mb-5 flex items-center justify-between">
              <label
                htmlFor="jobDescription"
                className="flex items-center gap-2 text-sm font-semibold text-[#fbfafb]"
              >
                <span className="text-[#a99bbf]">✦</span>
                Target Job Description
              </label>

              <span className="rounded-md bg-[#41394f] px-2 py-1 text-[10px] font-semibold text-[#a99bbf]">
                Required
              </span>
            </div>

            <div className="relative flex-1">
              <textarea
                onChange={(e) => {
                  setjobDescription(e.target.value);
                }}
                name="jobDescription"
                id="jobDescription"
                maxLength={5000}
                placeholder="Paste the full job description here..."
                className="min-h-75 w-full resize-none rounded-lg border border-[#86819e] bg-[#41394f] p-4 text-sm leading-relaxed text-[#fbfafb] outline-none transition placeholder:text-[#a99bbf] focus:border-[#7661db] focus:ring-1 focus:ring-[#7661db] md:min-h-100"
              ></textarea>

              <span className="absolute bottom-3 right-3 rounded bg-[#261f32] px-2 py-1 text-[10px] text-[#a99bbf]">
                0 / 5000 chars
              </span>
            </div>
          </div>

          {/* Right Section */}
          <div className="right flex flex-col p-5 sm:p-7">
            <div className="mb-5 border-b border-[#86819e] pb-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[#fbfafb]">
                <span className="text-[#a99bbf]">♟</span>
                Your Profile
              </h2>
            </div>

            {/* Resume Upload */}
            <div className="input-group mb-5 flex flex-col">
              <p className="mb-3 text-xs font-semibold text-[#fbfafb]">
                Upload Resume
                <small className="highlight ml-2 text-[10px] font-medium text-[#a99bbf]">
                  (Your Resume)
                </small>
              </p>

              <label
                htmlFor="resume"
                className="flex min-h-33. cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#86819e] bg-[#41394f] px-4 py-5 text-center transition hover:border-[#7661db] hover:bg-[#4b425c]"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#86819e] bg-[#261f32] text-xl text-[#a99bbf]">
                  ☁
                </div>

                <span className="text-xs font-semibold text-[#fbfafb]">
                  Click to upload or drag & drop
                </span>

                <span className="mt-1 text-[10px] text-[#a99bbf]">
                  PDF (Max 3MB)
                </span>
              </label>

              <input
                ref={resumeInputRef}
                hidden
                type="file"
                name="resume"
                id="resume"
                accept=".pdf,.docx"
              />
            </div>

            {/* AND Divider */}
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#86819e]"></div>
              <span className="text-[10px] text-[#a99bbf]">AND</span>
              <div className="h-px flex-1 bg-[#86819e]"></div>
            </div>

            {/* Self Description */}
            <div className="input-group flex flex-1 flex-col">
              <label
                htmlFor="selfDescription"
                className="mb-3 text-xs font-semibold text-[#fbfafb]"
              >
                Quick Self-Description
              </label>

              <textarea
                onChange={(e) => {
                  setselfDescription(e.target.value);
                }}
                name="selfDescription"
                id="selfDescription"
                placeholder="Briefly describe your experience, key skills, and years of experience..."
                className="min-h-37.5 w-full flex-1 resize-none rounded-lg border border-[#86819e] bg-[#41394f] p-4 text-xs leading-relaxed text-[#fbfafb] outline-none transition placeholder:text-[#a99bbf] focus:border-[#7661db] focus:ring-1 focus:ring-[#7661db]"
              ></textarea>
            </div>

            {/* Info Message */}
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#86819e] bg-[#41394f] p-3">
              <span className="text-xs text-[#a99bbf]">●</span>
              <p className="text-[10px] leading-relaxed text-[#a99bbf]">
                Either a{" "}
                <span className="font-semibold text-[#fbfafb]">Resume</span> or
                a{" "}
                <span className="font-semibold text-[#fbfafb]">
                  Self Description
                </span>{" "}
                is required to generate a personalized plan.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="col-span-1 flex flex-col items-center justify-between gap-4 border-t border-[#86819e] bg-[#261f32] px-5 py-5 sm:flex-row sm:px-7 md:col-span-2">
            <p className="text-[10px] text-[#a99bbf]">
              AI-Powered Strategy Generation • Approx 30s
            </p>

            <button
              onClick={handleGenerateReport}
              className="generate-btn flex w-full items-center justify-center gap-2 rounded-lg bg-[#594ba0] px-7 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#7661db] active:scale-[0.98] sm:w-auto"
            >
              ✦ Generate My Interview Strategy
            </button>
          </div>
        </div>
      </div>

      {/* Recent Reports List */}
      {reports.length > 0 && (
        <section className="recent-reports mx-auto mt-8 max-w-6xl">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#fbfafb]">
            <span className="text-[#a99bbf]">✦</span>
            My Recent Interview Plans
          </h2>

          <ul className="reports-list grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <li
                key={report._id}
                onClick={() => navigate(`/interview/${report._id}`)}
                className="report-item cursor-pointer rounded-xl border border-[#86819e]/40 bg-[#41394f] p-4 transition-colors duration-200 hover:border-[#a99bbf]"
              >
                <h3 className="m-0 text-sm font-semibold text-[#fbfafb]">
                  {report.title || "Untitled Position"}
                </h3>

                <p className="mb-0 mt-1 text-[11px] text-[#a99bbf]">
                  Generated on {new Date(report.createdAt).toLocaleDateString()}
                </p>

                <span
                  className={`mt-3 inline-block rounded-full border px-2.5 py-1 text-xs font-bold ${
                    report.matchScore >= 80
                      ? "border-green-500 text-green-400"
                      : report.matchScore >= 60
                        ? "border-orange-400 text-orange-400"
                        : "border-red-500 text-red-400"
                  }`}
                >
                  Match Score: {report.matchScore}%
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default Home;
