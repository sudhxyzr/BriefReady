
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
    return NextResponse.json({
        message: "BriefReady API is running.",
    });
}

export async function POST(request: Request) {
    try {
        // 1. Check API key
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is missing from .env.local" },
                { status: 500 }
            );
        }

        // 2. Get project description
        const body = await request.json();
        const projectDescription = body.projectDescription;

        if (
            typeof projectDescription !== "string" ||
            projectDescription.trim().length < 20
        ) {
            return NextResponse.json(
                {
                    error:
                        "Please provide a detailed project description (minimum 20 characters).",
                },
                { status: 400 }
            );
        }

        if (projectDescription.length > 12000) {
            return NextResponse.json(
                {
                    error: "Project description is too long. Maximum 12,000 characters.",
                },
                { status: 400 }
            );
        }

        // 3. Initialize Gemini
        const ai = new GoogleGenAI({
            apiKey,
        });

        // 4. Prepare AI prompt
        const prompt = `
You are an expert software business analyst.

Your task is to analyse a client's project request and create a
complete, structured software requirements document.

IMPORTANT RULES:

1. Analyse ANY type of software project.
2. Do not assume the project belongs to a specific industry.
3. Understand the actual client request.
4. Do not invent client requirements.
5. Separate confirmed, unclear and missing requirements.
6. Every evidence quote must be copied exactly from the original request.
7. If evidence is unavailable, return an empty string.
8. Identify functional and non-functional requirements.
9. Identify the major software modules.
10. Generate practical clarification questions.
11. Separate requested deliverables from suggested deliverables.
12. Make the analysis specific and comprehensive.

PROJECT REQUEST:

${projectDescription}

Return a structured JSON response with these fields:

{
  "projectName": "Project name",
  "summary": "Project summary",

  "requirements": [
    {
      "text": "Requirement description",
      "status": "confirmed",
      "evidence": "Exact original sentence"
    }
  ],

  "features": [
    {
      "name": "Feature name",
      "description": "Feature description",
      "evidence": "Exact original sentence"
    }
  ],

  "functionalRequirements": [
    "Functional requirement"
  ],

  "nonFunctionalRequirements": [
    {
      "name": "Requirement name",
      "description": "Description"
    }
  ],

  "modules": [
    {
      "name": "Module name",
      "description": "Module description",
      "icon": "users"
    }
  ],

  "clientQuestions": [
    "Question for the client"
  ],

  "insights": [
    "Analysis insight"
  ],

  "deliverables": [
    {
      "name": "Deliverable name",
      "description": "Deliverable description",
      "source": "identified"
    }
  ]
}

Allowed requirement statuses:
- confirmed
- unclear
- missing

Allowed deliverable sources:
- identified
- suggested

Return valid JSON only.
`;

        // 5. Generate AI analysis with automatic retries
        let response;

        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                console.log(
                    `Gemini analysis attempt: ${attempt + 1}/3`
                );

                response = await ai.models.generateContent({
                    model: "gemini-3.5-flash-lite",
                    contents: prompt,
                    config: {
                        responseMimeType: "application/json",
                    },
                });

                break;

            } catch (error) {
                const message =
                    error instanceof Error
                        ? error.message
                        : String(error);

                console.error(
                    `Gemini attempt ${attempt + 1} failed:`,
                    message
                );

                const isTemporaryError =
                    message.includes("503") ||
                    message.includes("UNAVAILABLE") ||
                    message.includes("429") ||
                    message.includes("500");

                if (!isTemporaryError || attempt === 2) {
                    throw error;
                }

                const delay = 2000 * Math.pow(2, attempt);

                console.log(
                    `Retrying Gemini in ${delay / 1000} seconds...`
                );

                await new Promise((resolve) =>
                    setTimeout(resolve, delay)
                );
            }
        }

        // 6. Check response
        if (!response?.text) {
            throw new Error("Gemini returned an empty response.");
        }

        // 7. Parse JSON
        const analysis = JSON.parse(response.text);

        // 8. Validate important response fields
        if (
            !analysis.projectName ||
            !Array.isArray(analysis.requirements) ||
            !Array.isArray(analysis.features) ||
            !Array.isArray(analysis.functionalRequirements) ||
            !Array.isArray(analysis.nonFunctionalRequirements) ||
            !Array.isArray(analysis.modules) ||
            !Array.isArray(analysis.clientQuestions) ||
            !Array.isArray(analysis.insights) ||
            !Array.isArray(analysis.deliverables)
        ) {
            throw new Error(
                "Gemini returned an incomplete project analysis."
            );
        }

        // 9. Return analysis to frontend
        return NextResponse.json(analysis);

    } catch (error) {
        console.error("BriefReady AI Error:", error);

        const message =
            error instanceof Error
                ? error.message
                : "Unknown Gemini API error";

        return NextResponse.json(
            {
                error: message,
            },
            {
                status: 500,
            }
        );
    }
}
