
export type RequirementCategory = "confirmed" | "unclear" | "missing";

export type RequirementItem = {
    id: string;
    text: string;
    evidence?: string;
};

export type DeliverableItem = {
    id: string;
    text: string;
    done: boolean;
};

export type QuestionPriority = "high" | "medium" | "low";

export type ClientQuestion = {
    id: string;
    text: string;
    priority: QuestionPriority;
};

export type BriefData = {
    id: string;
    label: string;
    projectType: string;
    summaryTitle: string;
    originalRequest: string;
    overview: string;
    confirmed: RequirementItem[];
    unclear: RequirementItem[];
    missing: RequirementItem[];
    deliverables: DeliverableItem[];
    questions: ClientQuestion[];
};

export const PLACEHOLDER_REQUEST =
    "I need a modern website for my business. Make it simple and launch it quickly.";

export const SAMPLE_BRIEFS: BriefData[] = [
    {
        id: "business-website",
        label: "Business Website",
        projectType: "Marketing Website",
        summaryTitle: "Small Business Services Website",
        originalRequest: "I need a modern website for my business. It should have a homepage, showcase our services and allow customers to contact us. Make it simple and launch it quickly.",
        overview: "Design and launch a clean, focused business website that introduces the company, presents its core services, and provides a straightforward way for prospective customers to get in touch.",
        confirmed: [
            {
                id: "bw-c1",
                text: "A dedicated business website is required.",
                evidence: "I need a modern website for my business.",
            },
            {
                id: "bw-c2",
                text: "The site must include a main homepage.",
                evidence: "It should have a homepage",
            },
            {
                id: "bw-c3",
                text: "Services offered by the business must be showcased.",
                evidence: "showcase our services",
            },
            {
                id: "bw-c4",
                text: "Customers need a direct way to contact the business.",
                evidence: "allow customers to contact us",
            },
        ],
        unclear: [
            {
                id: "bw-u1",
                text: "Visual direction is described as modern, without reference websites, tone, or brand guidelines.",
                evidence: "modern website",
            },
            {
                id: "bw-u2",
                text: "Simple does not specify total page count, layout structure, or CMS requirements.",
                evidence: "Make it simple",
            },
            {
                id: "bw-u3",
                text: "Launch timeline is described as quickly, without a target date.",
                evidence: "launch it quickly",
            },
        ],
        missing: [
            {
                id: "bw-m1",
                text: "Business name, logo files, brand colours, and typography preferences.",
            },
            {
                id: "bw-m2",
                text: "Written copy, service descriptions, pricing details, and photography assets.",
            },
            {
                id: "bw-m3",
                text: "Contact mechanism preferences such as form, email, phone, WhatsApp, or map.",
            },
            {
                id: "bw-m4",
                text: "Target audience profile and primary geographic service area.",
            },
            {
                id: "bw-m5",
                text: "Domain ownership, hosting setup, and approximate project budget.",
            },
        ],
        deliverables: [
            {
                id: "bw-d1", text: "Responsive homepage layout and structure", done: false
            },
            {
                id: "bw-d2", text: "Services overview section or dedicated page", done: false
            },
            {
                id: "bw-d3", text: "Customer contact form with email notification", done: false
            },
            {
                id: "bw-d4", text: "Mobile and tablet responsiveness QA", done: false
            },
            {
                id: "bw-d5", text: "Domain connection, basic SEO setup, and launch", done: false
            },
        ],
        questions: [
            {
                id: "bw-q1",
                text: "What is your target launch date and estimated budget?",
                priority: "high",
            },
            {
                id: "bw-q2",
                text: "What is your business name, and do you have a logo, colour palette, and written content ready?",
                priority: "high",
            },
            {
                id: "bw-q3",
                text: "How many services do you need to list, and should each service have its own page?",
                priority: "high",
            },
            {
                id: "bw-q4",
                text: "Can you share 2–3 websites whose style feels modern and simple?",
                priority: "medium",
            },
            {
                id: "bw-q5",
                text: "How should customer inquiries be handled?",
                priority: "medium",
            },
            {
                id: "bw-q6",
                text: "Do you already own a domain and hosting provider?",
                priority: "low",
            },
        ],
    },
    {
        id: "booking-app",
        label: "Booking App",
        projectType: "Web Application",
        summaryTitle: "Client Appointment Booking Portal",
        originalRequest: "We want an online booking app for our clinic so patients can pick a time slot and get reminders. Keep it easy to use on phones.",
        overview: "Build a mobile-friendly appointment booking application enabling clinic patients to view availability, select time slots, and receive automated appointment reminders.",
        confirmed: [
            {
                id: "ba-c1",
                text: "Online appointment booking functionality is required for a clinic.",
                evidence: "online booking app for our clinic",
            },
            {
                id: "ba-c2",
                text: "Patients must be able to view and select available time slots.",
                evidence: "patients can pick a time slot",
            },
            {
                id: "ba-c3",
                text: "Automated booking reminders must be sent to patients.",
                evidence: "get reminders",
            },
            {
                id: "ba-c4",
                text: "Experience must be optimised for mobile phone users.",
                evidence: "Keep it easy to use on phones",
            },
        ],
        unclear: [
            {
                id: "ba-u1",
                text: "Reminder delivery channels are unspecified.",
                evidence: "get reminders",
            },
            {
                id: "ba-u2",
                text: "Whether the app means a responsive web app or native mobile applications is unclear.",
                evidence: "online booking app",
            },
            {
                id: "ba-u3",
                text: "Number of doctors, rooms, or appointment types sharing the calendar is undefined.",
                evidence: "pick a time slot",
            },
        ],
        missing: [
            {
                id: "ba-m1",
                text: "Staff dashboard requirements, including rescheduling and cancellations.",
            },
            {
                id: "ba-m2",
                text: "Online payment or deposit collection requirements.",
            },
            {
                id: "ba-m3",
                text: "Patient data privacy and healthcare compliance requirements.",
            },
            {
                id: "ba-m4",
                text: "Existing calendar or clinic software integrations.",
            },
        ],
        deliverables: [
            {
                id: "ba-d1", text: "Mobile-first patient booking flow", done: false
            },
            {
                id: "ba-d2", text: "Real-time slot availability calendar", done: false
            },
            {
                id: "ba-d3", text: "Automated confirmation and reminder setup", done: false
            },
            {
                id: "ba-d4", text: "Clinic staff schedule overview", done: false
            },
            {
                id: "ba-d5", text: "Testing on iOS and Android browsers", done: false
            },
        ],
        questions: [
            {
                id: "ba-q1",
                text: "Do you need a mobile-friendly web app or native apps published on app stores?",
                priority: "high",
            },
            {
                id: "ba-q2",
                text: "How many doctors or services will patients book, and do appointment durations vary?",
                priority: "high",
            },
            {
                id: "ba-q3",
                text: "Should reminders go out via email, SMS, or WhatsApp?",
                priority: "medium",
            },
            {
                id: "ba-q4",
                text: "Can patients reschedule or cancel appointments, and is a deposit required?",
                priority: "medium",
            },
            {
                id: "ba-q5",
                text: "What patient details must be collected, and what privacy rules apply?",
                priority: "high",
            },
        ],
    },
    {
        id: "ecommerce-redesign",
        label: "Store Redesign",
        projectType: "E-Commerce",
        summaryTitle: "Boutique Online Store Refresh",
        originalRequest: "My current online store looks outdated and sales are slow. I want a cleaner redesign with better product pages and smoother checkout.",
        overview: "Redesign the existing e-commerce storefront with a cleaner visual system, clearer product detail pages, and a streamlined checkout experience.",
        confirmed: [
            {
                id: "ec-c1",
                text: "This is a redesign of an existing online store.",
                evidence: "My current online store looks outdated",
            },
            {
                id: "ec-c2",
                text: "Product pages need improved layout and clarity.",
                evidence: "better product pages",
            },
            {
                id: "ec-c3",
                text: "The checkout flow needs to be simplified.",
                evidence: "smoother checkout",
            },
        ],
        unclear: [
            {
                id: "ec-u1",
                text: "The current e-commerce platform is not stated.",
                evidence: "current online store",
            },
            {
                id: "ec-u2",
                text: "Primary conversion bottlenecks have not been identified.",
                evidence: "sales are slow",
            },
            {
                id: "ec-u3",
                text: "Scope of checkout changes depends on platform limitations.",
                evidence: "smoother checkout",
            },
        ],
        missing: [
            {
                id: "ec-m1",
                text: "Live store URL and access to traffic or conversion analytics.",
            },
            {
                id: "ec-m2",
                text: "Total SKU count, product categories, and variant complexity.",
            },
            {
                id: "ec-m3",
                text: "Payment gateways, shipping rules, and existing plugins.",
            },
            {
                id: "ec-m4",
                text: "Target relaunch deadline and project budget.",
            },
        ],
        deliverables: [
            {
                id: "ec-d1", text: "UX audit of current store and checkout drop-offs", done: false
            },
            {
                id: "ec-d2", text: "Refreshed storefront and navigation design", done: false
            },
            {
                id: "ec-d3", text: "Redesigned product detail page template", done: false
            },
            {
                id: "ec-d4", text: "Streamlined cart and checkout configuration", done: false
            },
            {
                id: "ec-d5", text: "Mobile speed and cross-browser QA", done: false
            },
        ],
        questions: [
            {
                id: "ec-q1",
                text: "Can you share your current store URL and platform?",
                priority: "high",
            },
            {
                id: "ec-q2",
                text: "How many products and categories do you sell?",
                priority: "high",
            },
            {
                id: "ec-q3",
                text: "Where do shoppers seem to drop off most today?",
                priority: "medium",
            },
            {
                id: "ec-q4",
                text: "Which payment methods and third-party apps must remain integrated?",
                priority: "medium",
            },
            {
                id: "ec-q5",
                text: "Are you aiming to launch before a specific sale or campaign?",
                priority: "low",
            },
        ],
    },
];

export const DEFAULT_SAMPLE = SAMPLE_BRIEFS[
    0
];

/**
 * Selects a predefined mock dataset.
 * This is a frontend demo, not an actual AI analysis engine.
 */
export function buildMockBriefFromRequest(userInput: string): BriefData {
    const trimmed = userInput.trim() || PLACEHOLDER_REQUEST;
    const normalized = trimmed.toLowerCase();

    const exactPreset = SAMPLE_BRIEFS.find(
        (sample) =>
            sample.originalRequest.trim().toLowerCase() === normalized
    );

    const bookingPattern =
        /\b(book|booking|clinic|appointment|reminder|schedule)\b/i;

    const ecommercePattern =
        /\b(store|shop|checkout|ecommerce|e-commerce|redesign)\b/i;

    let template = DEFAULT_SAMPLE;

    if (exactPreset) {
        template = exactPreset;
    } else if (bookingPattern.test(normalized)) {
        template = SAMPLE_BRIEFS[
            1
        ];
    } else if (ecommercePattern.test(normalized)) {
        template = SAMPLE_BRIEFS[
            2
        ];
    }

    const keepEvidence = (evidence?: string) => {
        if (!evidence) return undefined;
        if (exactPreset) return evidence;

        return normalized.includes(evidence.toLowerCase())
            ? evidence
            : undefined;
    };

    return {
        ...template,
        originalRequest: trimmed,

        confirmed: template.confirmed.map((item) => ({
            ...item,
            evidence: keepEvidence(item.evidence),
        })),

        unclear: template.unclear.map((item) => ({
            ...item,
            evidence: keepEvidence(item.evidence),
        })),

        missing: template.missing.map((item) => ({
            ...item,
        })),

        deliverables: template.deliverables.map((item) => ({
            ...item,
        })),

        questions: template.questions.map((item) => ({
            ...item,
        })),
    };
}
/**
 * Formats the complete project brief for clipboard export.
 */
export function formatBriefForClipboard(
    brief: BriefData
): string {
    const lines = [
        "BRIEFREADY — PROJECT BRIEF (DEMO)",
        "==================================",
        "",
        "ORIGINAL CLIENT REQUEST",
        `"${brief.originalRequest}"`,
        "",
        "PROJECT OVERVIEW",
        brief.overview,
        "",
        `CONFIRMED REQUIREMENTS (${brief.confirmed.length
        })`,
        ...brief.confirmed.map(
            (item) => `- [Confirmed
        ] ${item.text
                }`
        ),
        "",
        `UNCLEAR REQUIREMENTS (${brief.unclear.length
        })`,
        ...brief.unclear.map(
            (item) => `- [Unclear
        ] ${item.text
                }`
        ),
        "",
        `MISSING INFORMATION (${brief.missing.length
        })`,
        ...brief.missing.map(
            (item) => `- [Missing
        ] ${item.text
                }`
        ),
        "",
        `DELIVERABLES CHECKLIST (${brief.deliverables.filter((d) => d.done).length
        }/${brief.deliverables.length
        } checked)`,
        ...brief.deliverables.map(
            (item) => `- [${item.done ? "x" : " "
                }
        ] ${item.text
                }`
        ),
        "",
        `PRIORITISED CLIENT QUESTIONS (${brief.questions.length
        })`,
        ...brief.questions.map(
            (q, index) =>
                `${index + 1
                }. [${q.priority.toUpperCase()
                }
        ] ${q.text
                }`
        ),
        "",
        "Note: Generated with predefined frontend mock data (BriefReady hackathon demo).",
    ];

    return lines.join("\n");
}
/**
 * Formats client questions for clipboard export.
 */
export function formatQuestionsForClipboard(
    questions: ClientQuestion[]
): string {
    const lines = [
        "Follow-up Questions to Clarify Scope",
        "------------------------------------",
        ...questions.map(
            (q, index) =>
                `${index + 1
                }. [${q.priority.toUpperCase()
                }
        ] ${q.text
                }`
        ),
    ];

    return lines.join("\n");
}