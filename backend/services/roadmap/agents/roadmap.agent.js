import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import llm from "../configs/llm.js";
import roadmapPrompt from "../configs/roadmap.prompt.js";

const roadmapSchema = {
    type: "object",
    properties: {
        title: { type: "string" },
        targetPackage: { type: "string" },
        duration: { type: "string" },
        level: {
            type: "string",
            enum: ["Beginner", "Intermediate", "Advanced"],
        },
        modules: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    title: { type: "string" },
                    duration: { type: "string" },
                    difficulty: {
                        type: "string",
                        enum: ["Easy", "Medium", "Hard"],
                    },
                    description: { type: "string" },
                },
                required: ["title", "duration", "difficulty", "description"],
                additionalProperties: false,
            },
        },
    },
    required: ["title", "targetPackage", "duration", "level", "modules"],
    additionalProperties: false,
};

const structuredLlm = llm.withStructuredOutput(roadmapSchema, {
    name: "career_roadmap",
});

const roadmapAgent = async (state) => {
    try {
        const resume = state.useResume
            ? {
                skills: state.resume.skills,
                missingSkills: state.resume.missingSkills,
                projects: state.resume.projects,
                experience: state.resume.experience,
                score: state.resume.score,
                suggestedRole: state.resume.suggestedRole,
                recommendations: state.resume.recommendations,
            }
            : null;

        const roadmap = await structuredLlm.invoke([
            new SystemMessage(roadmapPrompt),
            new HumanMessage(`
Target Role:
${state.role}

Target Package:
${state.targetPackage}

Resume:
${JSON.stringify(resume, null, 2)}

`)
        ]);

             const capitalize = (value = "") =>
      value.charAt(0).toUpperCase() +
      value.slice(1).toLowerCase();

    roadmap.level = capitalize(roadmap.level);

    roadmap.modules = (roadmap.modules || []).map((module) => ({
      ...module,
      difficulty: capitalize(module.difficulty),
    }));

    return {
        ...state,
        roadmap
    }




    } catch (error) {
console.log("Roadmap Agent Error");
    console.log(error);

    throw error;
    }
}


export default roadmapAgent