
"use client";

import { useState } from "react";
import {
    ArrowRight,
    CheckCircle2,
    CircleAlert,
    ClipboardList,
    Copy,
    FileText,
    Layers3,
    Plus,
    Sparkles,
    Trash2,
    Zap,
    ListChecks,
    Boxes,
    ShieldCheck,
    LayoutDashboard,
    Users,
    CreditCard,
    Truck,
    Bell,
    Printer,
    RotateCcw,
    LoaderCircle,
    MessageCircle,
    Lightbulb,
    Search,
    Check,
    X,
} from "lucide-react";

type Status = "confirmed" | "unclear" | "missing";

type Requirement = {
    id: number;
    text: string;
    status: Status;
    evidence: string;
};

type FeatureItem = {
    id: number;
    name: string;
    description: string;
    evidence: string;
};

type NonFunctionalItem = {
    name: string;
    description: string;
};

type ModuleItem = {
    name: string;
    description: string;
    icon?: string;
};

type Deliverable = {
    id: number;
    name: string;
    description: string;
    source: "identified" | "suggested";
    completed: boolean;
};

type AIAnalysis = {
    projectName: string;
    summary: string;
    requirements: {
        text: string;
        status: string;
        evidence: string;
    }[];
    features: {
        name: string;
        description: string;
        evidence: string;
    }[];
    functionalRequirements: string[];
    nonFunctionalRequirements: NonFunctionalItem[];
    modules: ModuleItem[];
    clientQuestions: string[];
    insights: string[];
    deliverables: {
        name: string;
        description: string;
        source: string;
    }[];
};

const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "requirements", label: "Requirements", icon: ClipboardList },
    { id: "evidence", label: "Evidence", icon: Search },
    { id: "features", label: "Features", icon: Zap },
    { id: "functional", label: "Functional", icon: ListChecks },
    { id: "nonfunctional", label: "Non-functional", icon: ShieldCheck },
    { id: "modules", label: "Modules", icon: Boxes },
    { id: "deliverables", label: "Deliverables", icon: CheckCircle2 },
    { id: "questions", label: "Questions", icon: MessageCircle },
    { id: "insights", label: "Insights", icon: Lightbulb },
    { id: "report", label: "Report", icon: FileText },
];

const statusStyles: Record<Status, string> = {
    confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    unclear: "bg-amber-50 text-amber-700 border-amber-200",
    missing: "bg-rose-50 text-rose-700 border-rose-200",
};

const moduleIcons: Record<string, React.ElementType> = {
    users: Users,
    dashboard: LayoutDashboard,
    truck: Truck,
    payment: CreditCard,
    bell: Bell,
};

export default function Home() {
    const [request, setRequest] = useState("");
    const [projectName, setProjectName] = useState("");
    const [summary, setSummary] = useState("");

    const [generated, setGenerated] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [activeTab, setActiveTab] = useState("overview");

    const [requirements, setRequirements] = useState<Requirement[]>([]);
    const [features, setFeatures] = useState<FeatureItem[]>([]);
    const [functional, setFunctional] = useState<string[]>([]);
    const [nonFunctional, setNonFunctional] = useState<NonFunctionalItem[]>([]);
    const [modules, setModules] = useState<ModuleItem[]>([]);
    const [questions, setQuestions] = useState<string[]>([]);
    const [insights, setInsights] = useState<string[]>([]);
    const [deliverables, setDeliverables] = useState<Deliverable[]>([]);

    const [newQuestion, setNewQuestion] = useState("");
    const [copied, setCopied] = useState(false);

    async function generateBrief() {
        const input = request.trim();

        if (input.length < 20) {
            setError("Please enter a detailed project description (at least 20 characters).");
            return;
        }

        setLoading(true);
        setError("");
        setGenerated(false);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    projectDescription: input,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Analysis failed. Please try again.");
            }

            const analysis = data as AIAnalysis;

            if (
                !analysis.projectName ||
                !Array.isArray(analysis.requirements) ||
                !Array.isArray(analysis.features)
            ) {
                throw new Error("The AI returned an incomplete analysis. Please try again.");
            }

            setProjectName(analysis.projectName);
            setSummary(analysis.summary || "");

            setRequirements(
                analysis.requirements.map((item, index) => ({
                    id: index + 1,
                    text: item.text,
                    status: ["confirmed", "unclear", "missing"].includes(item.status)
                        ? (item.status as Status)
                        : "unclear",
                    evidence: item.evidence || "",
                }))
            );

            setFeatures(
                analysis.features.map((item, index) => ({
                    id: index + 1,
                    name: item.name,
                    description: item.description,
                    evidence: item.evidence || "",
                }))
            );

            setFunctional(analysis.functionalRequirements || []);
            setNonFunctional(analysis.nonFunctionalRequirements || []);
            setModules(analysis.modules || []);
            setQuestions(analysis.clientQuestions || []);
            setInsights(analysis.insights || []);

            setDeliverables(
                (analysis.deliverables || []).map((item, index) => ({
                    id: index + 1,
                    name: item.name,
                    description: item.description,
                    source: (item.source || "").toLowerCase().includes("suggest")
                        ? "suggested"
                        : "identified",
                    completed: false,
                }))
            );

            setGenerated(true);
            setActiveTab("overview");
        } catch (err) {
            console.error("BriefReady analysis error:", err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    function addQuestion() {
        if (!newQuestion.trim()) return;
        setQuestions((prev) => [...prev, newQuestion.trim()]);
        setNewQuestion("");
    }

    function removeQuestion(index: number) {
        setQuestions((prev) => prev.filter((_, i) => i !== index));
    }

    function toggleDeliverable(id: number) {
        setDeliverables((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    }

    function copyBrief() {
        const content = [
            `PROJECT: ${projectName}`,
            `\nSUMMARY:\n${summary}`,
            `\nORIGINAL REQUEST:\n${request}`,
            "\nREQUIREMENTS:",
            ...requirements.map(
                (r) => `- [${r.status.toUpperCase()}] ${r.text}\n  Evidence: ${r.evidence}`
            ),
            "\nFEATURES:",
            ...features.map((f) => `- ${f.name}: ${f.description}`),
            "\nFUNCTIONAL REQUIREMENTS:",
            ...functional.map((f) => `- ${f}`),
            "\nNON-FUNCTIONAL REQUIREMENTS:",
            ...nonFunctional.map((f) => `- ${f.name}: ${f.description}`),
            "\nPROJECT MODULES:",
            ...modules.map((m) => `- ${m.name}: ${m.description}`),
            "\nCLIENT QUESTIONS:",
            ...questions.map((q) => `- ${q}`),
            "\nINSIGHTS:",
            ...insights.map((i) => `- ${i}`),
            "\nDELIVERABLES:",
            ...deliverables.map(
                (d) =>
                    `- [${d.completed ? "DONE" : "PENDING"}] ${d.name} (${d.source})`
            ),
        ].join("\n");

        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    function printReport() {
        window.print();
    }

    function resetBrief() {
        setRequest("");
        setProjectName("");
        setSummary("");
        setRequirements([]);
        setFeatures([]);
        setFunctional([]);
        setNonFunctional([]);
        setModules([]);
        setQuestions([]);
        setInsights([]);
        setDeliverables([]);
        setGenerated(false);
        setError("");
        setNewQuestion("");
        setActiveTab("overview");
    }

    const confirmedCount = requirements.filter(
        (item) => item.status === "confirmed"
    ).length;

    const unclearCount = requirements.filter(
        (item) => item.status === "unclear"
    ).length;

    const missingCount = requirements.filter(
        (item) => item.status === "missing"
    ).length;

    const completedCount = deliverables.filter(
        (item) => item.completed
    ).length;

    const progress =
        deliverables.length > 0
            ? Math.round((completedCount / deliverables.length) * 100)
            : 0;

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                            <Layers3 size={20} />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold tracking-tight">BriefReady</h1>
                            <p className="text-[10px] font-medium tracking-wide text-slate-400">
                                AI REQUIREMENTS ANALYSER
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {generated && (
                            <>
                                <button
                                    onClick={copyBrief}
                                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    {copied ? <Check size={15} /> : <Copy size={15} />}
                                    {copied ? "Copied" : "Copy brief"}
                                </button>

                                <button
                                    onClick={printReport}
                                    className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                                >
                                    <Printer size={15} />
                                    Export PDF
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-7xl px-5 py-8">
                <div className="mb-8">
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-blue-600">
                        <Sparkles size={14} />
                        AI-POWERED PROJECT ANALYSIS
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Turn project ideas into
                        <span className="text-blue-600"> clear requirements.</span>
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                        Convert unstructured client requests into organised software
                        requirements, features, modules and actionable project briefs.
                    </p>
                </div>

                <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h3 className="text-base font-bold">Project description</h3>
                            <p className="mt-1 text-xs text-slate-400">
                                Paste the client's project request below.
                            </p>
                        </div>

                        {request.length > 0 && (
                            <span className="text-xs text-slate-400">
                                {request.length} characters
                            </span>
                        )}
                    </div>

                    <textarea
                        value={request}
                        onChange={(e) => setRequest(e.target.value)}
                        placeholder="Example: I want to build a hospital management system where patients can register, book appointments, doctors can manage consultations, and administrators can handle billing..."
                        className="min-h-40 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                    />

                    {error && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-600">
                            <CircleAlert size={16} className="mt-0.5 shrink-0" />
                            {error}
                        </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-slate-400">
                            <ShieldCheck size={13} className="mr-1 inline" />
                            AI analysis powered by Gemini
                        </p>

                        <div className="flex gap-2">
                            {generated && (
                                <button
                                    onClick={resetBrief}
                                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    <RotateCcw size={14} />
                                    Reset
                                </button>
                            )}

                            <button
                                onClick={generateBrief}
                                disabled={!request.trim() || loading}
                                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle size={16} className="animate-spin" />
                                        Analysing...
                                    </>
                                ) : (
                                    <>
                                        Generate project brief
                                        <ArrowRight size={16} />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </section>

                {loading && (
                    <div className="mb-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
                        <div className="flex items-center gap-3">
                            <LoaderCircle className="animate-spin text-blue-600" size={20} />
                            <div>
                                <p className="text-sm font-semibold text-blue-900">
                                    Analysing your project request
                                </p>
                                <p className="mt-1 text-xs text-blue-600">
                                    Identifying requirements, features, modules and missing
                                    information...
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {generated && (
                    <>
                        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <StatCard
                                label="Total requirements"
                                value={requirements.length}
                                icon={ClipboardList}
                                color="blue"
                            />
                            <StatCard
                                label="Confirmed"
                                value={confirmedCount}
                                icon={CheckCircle2}
                                color="green"
                            />
                            <StatCard
                                label="Need clarification"
                                value={unclearCount + missingCount}
                                icon={CircleAlert}
                                color="amber"
                            />
                            <StatCard
                                label="Features identified"
                                value={features.length}
                                icon={Zap}
                                color="purple"
                            />
                        </section>

                        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                                        Generated project
                                    </p>
                                    <h2 className="mt-1 text-xl font-bold">{projectName}</h2>
                                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                                        {summary}
                                    </p>
                                </div>
                                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                    Analysis complete
                                </span>
                            </div>
                        </section>

                        <div className="mb-6 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
                            <div className="flex min-w-max gap-1">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const active = activeTab === tab.id;

                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition ${active
                                                    ? "bg-blue-600 text-white"
                                                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                                }`}
                                        >
                                            <Icon size={14} />
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <section className="min-h-96 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                            {activeTab === "overview" && (
                                <div>
                                    <SectionHeading
                                        title="Project overview"
                                        subtitle="A quick summary of the analysed project."
                                    />

                                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                                        <InfoCard title="Project summary">
                                            <p className="text-sm leading-7 text-slate-600">
                                                {summary}
                                            </p>
                                        </InfoCard>

                                        <InfoCard title="Original client request">
                                            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                                {request}
                                            </p>
                                        </InfoCard>
                                    </div>

                                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                                        <MiniStat label="Features" value={features.length} />
                                        <MiniStat label="Modules" value={modules.length} />
                                        <MiniStat label="Client questions" value={questions.length} />
                                    </div>
                                </div>
                            )}

                            {activeTab === "requirements" && (
                                <div>
                                    <SectionHeading
                                        title="Requirements analysis"
                                        subtitle="Requirements classified by clarity and availability."
                                    />

                                    <div className="mt-6 space-y-3">
                                        {requirements.map((item) => (
                                            <div
                                                key={item.id}
                                                className="rounded-xl border border-slate-200 p-4"
                                            >
                                                <div className="flex flex-wrap items-start justify-between gap-3">
                                                    <p className="flex-1 text-sm font-semibold leading-6">
                                                        {item.text}
                                                    </p>
                                                    <span
                                                        className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase ${statusStyles[item.status]}`}
                                                    >
                                                        {item.status}
                                                    </span>
                                                </div>

                                                {item.evidence && (
                                                    <p className="mt-3 border-l-2 border-blue-300 pl-3 text-xs leading-6 text-slate-500">
                                                        Evidence: "{item.evidence}"
                                                    </p>
                                                )}
                                            </div>
                                        ))}

                                        {requirements.length === 0 && (
                                            <EmptyState text="No requirements identified." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "evidence" && (
                                <div>
                                    <SectionHeading
                                        title="Evidence quotes"
                                        subtitle="Original request references supporting identified features."
                                    />

                                    <div className="mt-6 space-y-3">
                                        {features.filter((f) => f.evidence).map((item) => (
                                            <div
                                                key={item.id}
                                                className="rounded-xl border border-slate-200 p-4"
                                            >
                                                <p className="text-sm font-bold">{item.name}</p>
                                                <p className="mt-2 border-l-2 border-blue-400 pl-3 text-sm leading-6 text-slate-500">
                                                    "{item.evidence}"
                                                </p>
                                            </div>
                                        ))}
                                        {features.filter((f) => f.evidence).length === 0 && (
                                            <EmptyState text="No supporting evidence quotes were returned." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "features" && (
                                <div>
                                    <SectionHeading
                                        title="Identified features"
                                        subtitle="Features extracted from the client's project request."
                                    />

                                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                                        {features.map((item) => (
                                            <div
                                                key={item.id}
                                                className="rounded-xl border border-slate-200 p-4"
                                            >
                                                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                                    <Zap size={17} />
                                                </div>
                                                <h3 className="text-sm font-bold">{item.name}</h3>
                                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        ))}
                                        {features.length === 0 && (
                                            <EmptyState text="No features identified." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "functional" && (
                                <div>
                                    <SectionHeading
                                        title="Functional requirements"
                                        subtitle="What the software system should do."
                                    />
                                    <NumberedList items={functional} />
                                </div>
                            )}

                            {activeTab === "nonfunctional" && (
                                <div>
                                    <SectionHeading
                                        title="Non-functional requirements"
                                        subtitle="Quality, performance, security and system expectations."
                                    />
                                    <div className="mt-6 space-y-3">
                                        {nonFunctional.map((item, index) => (
                                            <div
                                                key={index}
                                                className="rounded-xl border border-slate-200 p-4"
                                            >
                                                <h3 className="text-sm font-bold">{item.name}</h3>
                                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        ))}
                                        {nonFunctional.length === 0 && (
                                            <EmptyState text="No non-functional requirements identified." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "modules" && (
                                <div>
                                    <SectionHeading
                                        title="Project modules"
                                        subtitle="Major components identified for the application."
                                    />
                                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                                        {modules.map((item, index) => {
                                            const Icon = item.icon
                                                ? moduleIcons[item.icon] || Boxes
                                                : Boxes;

                                            return (
                                                <div
                                                    key={index}
                                                    className="rounded-xl border border-slate-200 p-4"
                                                >
                                                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                                        <Icon size={18} />
                                                    </div>
                                                    <h3 className="text-sm font-bold">{item.name}</h3>
                                                    <p className="mt-2 text-xs leading-6 text-slate-500">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            );
                                        })}
                                        {modules.length === 0 && (
                                            <EmptyState text="No modules identified." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "deliverables" && (
                                <div>
                                    <SectionHeading
                                        title="Deliverables checklist"
                                        subtitle="Track identified and suggested project deliverables."
                                    />

                                    <div className="mt-6 rounded-xl bg-slate-50 p-4">
                                        <div className="mb-2 flex justify-between text-xs font-semibold">
                                            <span>Completion progress</span>
                                            <span>{progress}%</span>
                                        </div>
                                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                                            <div
                                                className="h-full rounded-full bg-blue-600 transition-all"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                        <p className="mt-2 text-[11px] text-slate-400">
                                            {completedCount} of {deliverables.length} completed
                                        </p>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        {deliverables.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={item.completed}
                                                    onChange={() => toggleDeliverable(item.id)}
                                                    className="mt-1 h-4 w-4 accent-blue-600"
                                                />
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <p
                                                            className={`text-sm font-semibold ${item.completed
                                                                    ? "text-slate-400 line-through"
                                                                    : ""
                                                                }`}
                                                        >
                                                            {item.name}
                                                        </p>
                                                        <span
                                                            className={`rounded-full px-2 py-1 text-[9px] font-bold uppercase ${item.source === "identified"
                                                                    ? "bg-blue-50 text-blue-700"
                                                                    : "bg-amber-50 text-amber-700"
                                                                }`}
                                                        >
                                                            {item.source === "identified"
                                                                ? "From request"
                                                                : "Suggested"}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1 text-xs leading-5 text-slate-500">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                        {deliverables.length === 0 && (
                                            <EmptyState text="No deliverables identified." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "questions" && (
                                <div>
                                    <SectionHeading
                                        title="Client clarification questions"
                                        subtitle="Questions to resolve missing or unclear project information."
                                    />

                                    <div className="mt-6 flex gap-2">
                                        <input
                                            value={newQuestion}
                                            onChange={(e) => setNewQuestion(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") addQuestion();
                                            }}
                                            placeholder="Add a clarification question..."
                                            className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400"
                                        />
                                        <button
                                            onClick={addQuestion}
                                            className="flex items-center gap-1 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
                                        >
                                            <Plus size={15} />
                                            Add
                                        </button>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        {questions.map((question, index) => (
                                            <div
                                                key={index}
                                                className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
                                            >
                                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">
                                                    {index + 1}
                                                </span>
                                                <p className="flex-1 text-sm leading-6">{question}</p>
                                                <button
                                                    onClick={() => removeQuestion(index)}
                                                    className="text-slate-400 hover:text-red-500"
                                                    aria-label="Remove question"
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        ))}
                                        {questions.length === 0 && (
                                            <EmptyState text="No clarification questions identified." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "insights" && (
                                <div>
                                    <SectionHeading
                                        title="Smart analysis insights"
                                        subtitle="Observations generated by AI from the supplied project request. Review them before making project decisions."
                                    />

                                    <div className="mt-6 space-y-3">
                                        {insights.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex gap-3 rounded-xl border border-slate-200 p-4"
                                            >
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                                                    <Lightbulb size={16} />
                                                </div>
                                                <p className="text-sm leading-6 text-slate-600">
                                                    {item}
                                                </p>
                                            </div>
                                        ))}
                                        {insights.length === 0 && (
                                            <EmptyState text="No additional insights returned." />
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === "report" && (
                                <div id="project-report">
                                    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                                                Project documentation
                                            </p>
                                            <h2 className="mt-1 text-2xl font-bold">
                                                {projectName}
                                            </h2>
                                            <p className="mt-2 text-xs text-slate-400">
                                                Generated with BriefReady AI
                                            </p>
                                        </div>
                                        <button
                                            onClick={printReport}
                                            className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white"
                                        >
                                            <Printer size={15} />
                                            Print / Save PDF
                                        </button>
                                    </div>

                                    <ReportSection title="1. Project summary">
                                        <p className="text-sm leading-7 text-slate-600">
                                            {summary}
                                        </p>
                                    </ReportSection>

                                    <ReportSection title="2. Original project request">
                                        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                            {request}
                                        </p>
                                    </ReportSection>

                                    <ReportSection title="3. Requirements">
                                        {requirements.map((item) => (
                                            <p key={item.id} className="mb-2 text-sm leading-6">
                                                <span className="font-semibold">
                                                    [{item.status.toUpperCase()}]
                                                </span>{" "}
                                                {item.text}
                                            </p>
                                        ))}
                                    </ReportSection>

                                    <ReportSection title="4. Features">
                                        {features.map((item) => (
                                            <p key={item.id} className="mb-3 text-sm leading-6">
                                                <strong>{item.name}:</strong> {item.description}
                                            </p>
                                        ))}
                                    </ReportSection>

                                    <ReportSection title="5. Functional requirements">
                                        <SimpleList items={functional} />
                                    </ReportSection>

                                    <ReportSection title="6. Non-functional requirements">
                                        {nonFunctional.map((item, index) => (
                                            <p key={index} className="mb-2 text-sm leading-6">
                                                <strong>{item.name}:</strong> {item.description}
                                            </p>
                                        ))}
                                    </ReportSection>

                                    <ReportSection title="7. Project modules">
                                        {modules.map((item, index) => (
                                            <p key={index} className="mb-2 text-sm leading-6">
                                                <strong>{item.name}:</strong> {item.description}
                                            </p>
                                        ))}
                                    </ReportSection>

                                    <ReportSection title="8. Client clarification questions">
                                        <SimpleList items={questions} />
                                    </ReportSection>

                                    <ReportSection title="9. Analysis insights">
                                        <SimpleList items={insights} />
                                    </ReportSection>

                                    <ReportSection title="10. Deliverables">
                                        {deliverables.map((item) => (
                                            <p key={item.id} className="mb-2 text-sm leading-6">
                                                {item.completed ? "☑" : "☐"} {item.name} —{" "}
                                                {item.source}
                                            </p>
                                        ))}
                                    </ReportSection>
                                </div>
                            )}
                        </section>
                    </>
                )}

                {!generated && !loading && (
                    <div className="py-8 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                            <FileText size={26} />
                        </div>
                        <h3 className="text-sm font-bold text-slate-700">
                            Your project brief will appear here
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-400">
                            Enter a project description above and generate an AI-powered
                            analysis to explore requirements, features and project modules.
                        </p>
                    </div>
                )}

                <footer className="mt-10 border-t border-slate-200 py-5 text-center text-[11px] text-slate-400">
                    BriefReady · AI-powered project requirements analysis
                </footer>
            </div>

            <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          header,
          main > div > section:not(#project-report),
          button,
          footer {
            display: none !important;
          }

          #project-report {
            display: block !important;
          }

          @page {
            margin: 18mm;
          }
        }
      `}</style>
        </main>
    );
}

function StatCard({
    label,
    value,
    icon: Icon,
    color,
}: {
    label: string;
    value: number;
    icon: React.ElementType;
    color: string;
}) {
    const colors: Record<string, string> = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-emerald-50 text-emerald-600",
        amber: "bg-amber-50 text-amber-600",
        purple: "bg-purple-50 text-purple-600",
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <div className={`rounded-lg p-2 ${colors[color]}`}>
                    <Icon size={17} />
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold">{value}</p>
        </div>
    );
}

function MiniStat({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-xl font-bold">{value}</p>
        </div>
    );
}

function SectionHeading({
    title,
    subtitle,
}: {
    title: string;
    subtitle: string;
}) {
    return (
        <div>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-1 text-xs leading-5 text-slate-400">{subtitle}</p>
        </div>
    );
}

function InfoCard({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-xl border border-slate-200 p-5">
            <h3 className="mb-3 text-sm font-bold">{title}</h3>
            {children}
        </div>
    );
}

function EmptyState({ text }: { text: string }) {
    return (
        <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-xs text-slate-400">
            {text}
        </div>
    );
}

function NumberedList({ items }: { items: string[] }) {
    return (
        <div className="mt-6 space-y-3">
            {items.map((item, index) => (
                <div key={index} className="flex gap-3 rounded-xl border border-slate-200 p-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">
                        {index + 1}
                    </span>
                    <p className="text-sm leading-6">{item}</p>
                </div>
            ))}
            {items.length === 0 && <EmptyState text="No requirements identified." />}
        </div>
    );
}

function SimpleList({ items }: { items: string[] }) {
    return (
        <ul className="list-disc space-y-2 pl-5">
            {items.map((item, index) => (
                <li key={index} className="text-sm leading-6 text-slate-600">
                    {item}
                </li>
            ))}
        </ul>
    );
}

function ReportSection({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section className="mb-7 border-b border-slate-100 pb-5">
            <h3 className="mb-3 text-sm font-bold">{title}</h3>
            {children}
        </section>
    );
}
