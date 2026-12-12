import React, { useState, useEffect } from "react";
import { useInterview } from "../hooks/useInterview.js";
import { useParams } from "react-router";

// ── Navigation Items ─────────────────────────────────────────────

const NAV_ITEMS = [
  {
    id: "technical",
    label: "Technical Questions",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "roadmap",
    label: "Road Map",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
  },
];

// ── Question Card ────────────────────────────────────────────────

const QuestionCard = ({ item, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#41394f] border border-[#86819e]/40 rounded-xl overflow-hidden transition-colors duration-200 hover:border-[#a99bbf]">

      <div
        onClick={() => setOpen((o) => !o)}
        className="flex items-start gap-3 p-4 cursor-pointer select-none"
      >
        <span className="shrink-0 text-xs font-bold text-[#a99bbf] bg-[#594ba0]/30 border border-[#a99bbf]/30 rounded-md px-2 py-1 mt-0.5">
          Q{index + 1}
        </span>

        <p className="flex-1 m-0 text-sm font-medium text-[#fbfafb] leading-relaxed">
          {item.question}
        </p>

        <span
          className={`shrink-0 text-[#a99bbf] mt-0.5 transition-transform duration-200 ${
            open ? "rotate-180 text-[#7661db]" : ""
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>

      {open && (
        <div className="flex flex-col gap-4 px-4 pb-4 pt-3 border-t border-[#86819e]/40">

          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#a99bbf] bg-[#594ba0]/20 border border-[#a99bbf]/30 rounded w-fit px-2 py-1">
              Intention
            </span>

            <p className="m-0 text-sm text-[#fbfafb]/75 leading-relaxed">
              {item.intention}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-green-400 bg-green-500/10 border border-green-400/20 rounded w-fit px-2 py-1">
              Model Answer
            </span>

            <p className="m-0 text-sm text-[#fbfafb]/75 leading-relaxed">
              {item.answer}
            </p>
          </div>

        </div>
      )}
    </div>
  );
};

// ── Road Map Day ─────────────────────────────────────────────────

const RoadMapDay = ({ day }) => (
  <div className="relative flex flex-col gap-3 py-3 pl-8">

    {/* Timeline Dot */}
    <span className="absolute-left-[7px] top-5 w-3.5 h-3.5 rounded-full bg-[#261f32] border-2 border-[#7661db]" />

    <div className="flex items-center gap-3 flex-wrap">

      <span className="text-xs font-bold text-[#a99bbf] bg-[#594ba0]/30 border border-[#a99bbf]/30 px-2.5 py-1 rounded-full">
        Day {day.day}
      </span>

      <h3 className="m-0 text-sm font-semibold text-[#fbfafb]">
        {day.focus}
      </h3>

    </div>

    <ul className="list-none m-0 p-0 flex flex-col gap-2">

      {day.tasks.map((task, i) => (
        <li
          key={i}
          className="flex items-start gap-3 text-sm text-[#fbfafb]/75 leading-relaxed"
        >
          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#a99bbf] mt-2" />
          {task}
        </li>
      ))}

    </ul>
  </div>
);

// ── Main Component ───────────────────────────────────────────────

const Interview = () => {
  const [activeNav, setActiveNav] = useState("technical");

  const {
    report,
    getReportById,
    loading,
    getResumePdf,
  } = useInterview();

  const { interviewId } = useParams();

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId]);

  if (loading || !report) {
    return (
      <main className="min-h-screen bg-[#1a1722] text-[#fbfafb] flex items-center justify-center p-6">
        <h1 className="text-lg sm:text-xl font-semibold text-[#a99bbf]">
          Loading your interview plan...
        </h1>
      </main>
    );
  }

  const scoreColor =
    report.matchScore >= 80
      ? "border-green-500"
      : report.matchScore >= 60
        ? "border-orange-400"
        : "border-red-500";

  return (
    <div className="w-full min-h-screen bg-[#1a1722] text-[#fbfafb] p-3 sm:p-6 font-sans">

      <div className="flex flex-col lg:flex-row w-full max-w-[1280px] min-h-[calc(100vh-3rem)] mx-auto bg-[#261f32] border border-[#86819e]/40 rounded-2xl overflow-hidden">

        {/* ── Left Navigation ── */}

        <nav className="w-full lg:w-[220px] shrink-0 p-4 sm:p-6 flex flex-col justify-between gap-5 lg:gap-4">

          <div className="flex flex-col gap-3">

            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a99bbf] px-3 mb-1">
              Sections
            </p>

            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`flex items-center gap-3 w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeNav === item.id
                    ? "bg-[#594ba0]/25 text-[#a99bbf] border border-[#a99bbf]/20"
                    : "text-[#a99bbf]/75 border border-transparent hover:bg-[#41394f] hover:text-[#fbfafb]"
                }`}
              >
                <span className="flex items-center shrink-0">
                  {item.icon}
                </span>

                {item.label}
              </button>
            ))}

          </div>

          <button
            onClick={() => {
              getResumePdf(interviewId);
            }}
            className="flex items-center justify-center w-full px-4 py-3 rounded-lg bg-[#594ba0] hover:bg-[#7661db] text-white text-sm font-semibold transition-colors duration-200"
          >
            <svg
              className="w-4 h-4 mr-2 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z" />
            </svg>

            Download Resume
          </button>

        </nav>

        {/* ── Divider ── */}

        <div className="hidden lg:block w-px bg-[#86819e]/30 shrink-0" />

        {/* ── Center Content ── */}

        <main className="flex-1 min-w-0 p-4 sm:p-7 lg:p-8 overflow-y-auto lg:max-h-[calc(100vh-3rem)]">

          {/* Technical Questions */}

          {activeNav === "technical" && (
            <section className="min-h-full">

              <div className="flex items-center gap-3 flex-wrap justify-between border-b border-[#86819e]/30 pb-4 mb-6">

                <h2 className="text-lg font-bold text-[#fbfafb]">
                  Technical Questions
                </h2>

                <span className="text-xs text-[#a99bbf] bg-[#41394f] border border-[#86819e]/40 px-3 py-1.5 rounded-full">
                  {report.technicalQuestions.length} questions
                </span>

              </div>

              <div className="flex flex-col gap-3">

                {report.technicalQuestions.map((q, i) => (
                  <QuestionCard
                    key={i}
                    item={q}
                    index={i}
                  />
                ))}

              </div>

            </section>
          )}

          {/* Behavioral Questions */}

          {activeNav === "behavioral" && (
            <section className="min-h-full">

              <div className="flex items-center gap-3 flex-wrap justify-between border-b border-[#86819e]/30 pb-4 mb-6">

                <h2 className="text-lg font-bold text-[#fbfafb]">
                  Behavioral Questions
                </h2>

                <span className="text-xs text-[#a99bbf] bg-[#41394f] border border-[#86819e]/40 px-3 py-1.5 rounded-full">
                  {report.behavioralQuestions.length} questions
                </span>

              </div>

              <div className="flex flex-col gap-3">

                {report.behavioralQuestions.map((q, i) => (
                  <QuestionCard
                    key={i}
                    item={q}
                    index={i}
                  />
                ))}

              </div>

            </section>
          )}

          {/* Preparation Road Map */}

          {activeNav === "roadmap" && (
            <section className="min-h-full">

              <div className="flex items-center gap-3 flex-wrap justify-between border-b border-[#86819e]/30 pb-4 mb-6">

                <h2 className="text-lg font-bold text-[#fbfafb]">
                  Preparation Road Map
                </h2>

                <span className="text-xs text-[#a99bbf] bg-[#41394f] border border-[#86819e]/40 px-3 py-1.5 rounded-full">
                  {report.preparationPlan.length}-day plan
                </span>

              </div>

              <div className="ml-2 border-l-2 border-[#594ba0] flex flex-col">

                {report.preparationPlan.map((day) => (
                  <RoadMapDay
                    key={day.day}
                    day={day}
                  />
                ))}

              </div>

            </section>
          )}

        </main>

        {/* ── Divider ── */}

        <div className="hidden lg:block w-px bg-[#86819e]/30 shrink-0" />

        {/* ── Right Sidebar ── */}

        <aside className="w-full lg:w-[240px] shrink-0 p-5 sm:p-7 flex flex-col gap-6 border-t border-[#86819e]/30 lg:border-t-0">

          {/* Match Score */}

          <div className="flex flex-col items-center gap-3">

            <p className="w-full text-xs font-semibold uppercase tracking-widest text-[#a99bbf]">
              Match Score
            </p>

            <div
              className={`w-[100px] h-[100px] rounded-full flex flex-col items-center justify-center border-[4px] ${scoreColor}`}
            >

              <span className="text-3xl font-extrabold text-[#fbfafb] leading-none">
                {report.matchScore}
              </span>

              <span className="text-xs text-[#a99bbf] mt-1">
                %
              </span>

            </div>

            <p className="m-0 text-xs text-green-400 text-center">
              Strong match for this role
            </p>

          </div>

          <div className="w-full h-px bg-[#86819e]/30" />

          {/* Skill Gaps */}

          <div className="flex flex-col gap-4">

            <p className="m-0 text-xs font-semibold uppercase tracking-widest text-[#a99bbf]">
              Skill Gaps
            </p>

            <div className="flex flex-wrap gap-2">

              {report.skillGaps.map((gap, i) => (
                <span
                  key={i}
                  className={`text-xs font-medium px-3 py-1.5 rounded-md border ${
                    gap.severity === "high"
                      ? "text-red-400 bg-red-500/10 border-red-400/30"
                      : gap.severity === "medium"
                        ? "text-orange-400 bg-orange-500/10 border-orange-400/30"
                        : "text-green-400 bg-green-500/10 border-green-400/30"
                  }`}
                >
                  {gap.skill}
                </span>
              ))}

            </div>

          </div>

        </aside>

      </div>

    </div>
  );
};

export default Interview;