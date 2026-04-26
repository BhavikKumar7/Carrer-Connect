import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const extractTextFromPDF = async (filePath) => {
  const data = new Uint8Array(fs.readFileSync(filePath));
  const pdf = await pdfjsLib.getDocument({ data }).promise;

  let text = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    const strings = content.items.map((item) => item.str);
    text += strings.join(" ") + "\n";
  }

  return text;
};

const generateWithRetry = async (model, prompt, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (err) {
      if (err.status === 503 && i < retries - 1) {
        console.log(`Retrying Gemini... attempt ${i + 1}`);
        await new Promise((res) => setTimeout(res, 1000 * (i + 1)));
      } else {
        throw err;
      }
    }
  }
};

export const analyzeResume = async (req, res) => {
  let filePath;

  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    filePath = req.file.path;

    // 📄 Extract text
    let resumeText = await extractTextFromPDF(filePath);

    // 🧹 Clean text
    resumeText = resumeText
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 15000);

    // 🤖 Prompt
    const prompt = `
You are an expert ATS resume analyzer.

Return ONLY valid JSON:
{
  "score": number (0-100),
  "recommended_roles": [],
  "missing_skills": [],
  "improvements": [],
  "summary": ""
}

Resume:
${resumeText}
`;

    const models = ["gemini-3-flash-preview", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
    let rawText = null;

    for (const modelName of models) {
      try {
        console.log("Trying:", modelName);
        const model = genAI.getGenerativeModel({ model: modelName });
        rawText = await generateWithRetry(model, prompt);
        break;
      } catch (err) {
        console.log(`Model ${modelName} failed`);
      }
    }

    if (!rawText) {
      return res.status(503).json({
        message: "AI service busy. Try again shortly.",
      });
    }

    // 🧠 Extract JSON safely
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Invalid AI response");

    const parsedResult = JSON.parse(jsonMatch[0]);

    // ✅ 🔥 SCORE NORMALIZATION (IMPORTANT)
    let score = Number(parsedResult.score) || 0;

    if (score <= 10) {
      score = score * 10;
    }

    parsedResult.score = Math.min(score, 100);

    // ✅ Response
    res.json({
      success: true,
      data: parsedResult,
    });

  } catch (err) {
    console.error("AI ERROR 👉", err);

    res.status(500).json({
      message:
        err.status === 503
          ? "AI service busy. Try again shortly."
          : err.message || "AI analysis failed",
    });

  } finally {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};