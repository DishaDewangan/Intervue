import React, { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
    FiArrowLeft,
    FiArrowRight,
    FiCalendar,
    FiCheckCircle,
    FiClock,
    FiFileText,
    FiPlus,
    FiTarget,
} from "react-icons/fi"
import { getAllInterviews } from "../apis/interview.api"

const FILTERS = [
    { label: "All interviews", value: "all" },
    { label: "Completed", value: "completed" },
    { label: "In progress", value: "in-progress" },
]

function formatDate(value) {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return "Date unavailable"
    return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    })
}

function InterviewHistory() {
    const [interviews, setInterviews] = useState([])
    const [filter, setFilter] = useState("all")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        let isCurrent = true

        const loadInterviews = async () => {
            try {
                const response = await getAllInterviews()
                if (!isCurrent) return

                if (!response?.success || !Array.isArray(response.interviews)) {
                    setError(response?.message || "Could not load interview history. Please try again.")
                    return
                }

                setInterviews(response.interviews)
            } catch (loadError) {
                console.error("Failed to load interview history:", loadError)
                if (isCurrent) setError("Could not load interview history. Please try again.")
            } finally {
                if (isCurrent) setLoading(false)
            }
        }

        loadInterviews()
        return () => {
            isCurrent = false
        }
    }, [])

    const filteredInterviews = useMemo(
        () => filter === "all"
            ? interviews
            : interviews.filter((interview) => interview.status === filter),
        [filter, interviews]
    )
    const completedCount = interviews.filter((interview) => interview.status === "completed").length
    const inProgressCount = interviews.length - completedCount

    return (
        <main className="interview-history-page min-h-screen bg-white text-[var(--theme-text)]">
            <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 px-3.5 py-2 text-sm text-[var(--theme-muted)] transition hover:border-[#FF2A00]/40 hover:text-[#FF2A00]"
                >
                    <FiArrowLeft size={15} />
                    Dashboard
                </button>

                <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2A00]/10 text-[#FF2A00]">
                            <FiClock size={19} />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF2A00]">
                            Your practice
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                            Interview History
                        </h1>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--theme-muted)]">
                            Review previous sessions, your answers, and the feedback that helps you improve.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate("/interview")}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF2A00] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#E62600]"
                    >
                        <FiPlus size={16} />
                        New interview
                    </button>
                </header>

                <section aria-label="Interview summary" className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                        { icon: <FiFileText />, label: "Total sessions", value: interviews.length },
                        { icon: <FiCheckCircle />, label: "Completed", value: completedCount },
                        { icon: <FiClock />, label: "In progress", value: inProgressCount },
                    ].map((stat) => (
                        <div key={stat.label} className="theme-card history-gradient-card rounded-2xl border p-4">
                            <div className="flex items-center gap-2 text-sm text-[var(--theme-muted)]">
                                <span className="text-[#FF2A00]">{stat.icon}</span>
                                {stat.label}
                            </div>
                            <p className="mt-3 text-2xl font-bold">{stat.value}</p>
                        </div>
                    ))}
                </section>

                <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter interviews">
                    {FILTERS.map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            aria-pressed={filter === item.value}
                            onClick={() => setFilter(item.value)}
                            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                                filter === item.value
                                    ? "border-[#FF2A00] bg-[#FF2A00] text-white"
                                    : "border-black/10 text-[var(--theme-muted)] hover:border-[#FF2A00]/40 hover:text-[#FF2A00]"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="flex min-h-48 items-center justify-center">
                        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#FF2A00]/20 border-t-[#FF2A00]" />
                    </div>
                ) : error ? (
                    <div role="alert" className="theme-card history-gradient-card rounded-2xl border p-6 text-sm text-[var(--theme-muted)]">
                        {error}
                    </div>
                ) : filteredInterviews.length === 0 ? (
                    <div className="theme-card history-gradient-card rounded-2xl border px-6 py-12 text-center">
                        <FiTarget className="mx-auto text-[#FF2A00]" size={28} />
                        <h2 className="mt-4 text-lg font-semibold">
                            {interviews.length === 0 ? "No interviews yet" : "No sessions in this filter"}
                        </h2>
                        <p className="mt-2 text-sm text-[var(--theme-muted)]">
                            {interviews.length === 0
                                ? "Start a practice interview and your results will appear here."
                                : "Choose another filter to see your other sessions."}
                        </p>
                        {interviews.length === 0 && (
                            <button
                                type="button"
                                onClick={() => navigate("/interview")}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF2A00] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#E62600]"
                            >
                                Start an interview <FiArrowRight size={15} />
                            </button>
                        )}
                    </div>
                ) : (
                    <section aria-label="Interview sessions" className="space-y-3">
                        {filteredInterviews.map((interview) => {
                            const completed = interview.status === "completed"
                            const destination = completed
                                ? `/interview/${interview._id}/report`
                                : `/interview/${interview._id}`

                            return (
                                <article key={interview._id} className="theme-card history-gradient-card rounded-2xl border p-4 sm:p-5">
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h2 className="text-base font-bold capitalize sm:text-lg">
                                                    {interview.role || `${interview.type} interview`}
                                                </h2>
                                                <span className="rounded-full bg-[#FF2A00]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#FF2A00]">
                                                    {interview.type || "Interview"}
                                                </span>
                                                <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                                                    completed
                                                        ? "bg-green-500/10 text-green-700"
                                                        : "bg-amber-500/10 text-amber-700"
                                                }`}>
                                                    {completed ? "Completed" : "In progress"}
                                                </span>
                                            </div>

                                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--theme-muted)]">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <FiCalendar size={13} />
                                                    {formatDate(interview.createdAt)}
                                                </span>
                                                <span>{interview.questions?.length || 0} questions</span>
                                                {completed && (
                                                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#FF2A00]">
                                                        <FiTarget size={13} />
                                                        Score: {interview.overallScore ?? 0}/100
                                                    </span>
                                                )}
                                            </div>

                                            {interview.questions?.[0] && (
                                                <p className="mt-3 line-clamp-2 text-xs leading-5 text-[var(--theme-muted)]">
                                                    <span className="font-semibold">First question:</span>{" "}
                                                    {interview.questions[0].question}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => navigate(destination)}
                                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#FF2A00]/30 px-4 py-2.5 text-xs font-semibold text-[#FF2A00] transition hover:border-[#FF2A00] hover:bg-[#FF2A00] hover:text-white"
                                        >
                                            {completed ? "View results & answers" : "Continue interview"}
                                            <FiArrowRight size={14} />
                                        </button>
                                    </div>
                                </article>
                            )
                        })}
                    </section>
                )}
            </div>
        </main>
    )
}

export default InterviewHistory
