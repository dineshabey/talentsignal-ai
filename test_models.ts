import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import path from 'path';

async function listModels() {
    try {
        const envPath = path.resolve(process.cwd(), '.env.local');
        const envContent = fs.readFileSync(envPath, 'utf-8');
        const match = envContent.match(/GEMINI_API_KEY=(.*)/);

        if (!match) {
            console.error("Could not find GEMINI_API_KEY");
            return;
        }

        const apiKey = match[1].trim();

        const client = new GoogleGenAI({ apiKey });

        const modelsToTest = [
            'gemini-1.5-pro',
            'gemini-1.5-pro-001',
            'gemini-1.5-pro-002',
            'gemini-1.5-flash',
            'gemini-1.5-flash-001',
            'gemini-1.5-flash-002',
            'gemini-2.0-flash-exp',
            'gemini-pro',
            'models/gemini-1.5-pro'
        ];

        console.log("Testing models...");

        for (const model of modelsToTest) {
            try {
                const response = await client.models.generateContent({
                    model: model,
                    contents: { parts: [{ text: "Hi" }] }
                });
                console.log(`[SUCCESS] ${model}`);
                break; // Found one!
            } catch (error: any) {
                console.log(`[FAILED] ${model} - ${error.message ? error.message.substring(0, 100) : error}`);
            }
        }

    } catch (error) {
        console.error("Script error:", error);
    }
}

listModels();
