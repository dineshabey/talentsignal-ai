
import fs from 'fs';
import path from 'path';

async function checkModels() {
    try {
        const envPath = path.resolve(process.cwd(), '.env.local');
        const envContent = fs.readFileSync(envPath, 'utf-8');
        const match = envContent.match(/GEMINI_API_KEY=(.*)/);

        if (!match) {
            console.error("Could not find GEMINI_API_KEY in .env.local");
            return;
        }

        const apiKey = match[1].trim();
        console.log("Using Key: " + apiKey.substring(0, 8) + "...");

        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            console.error("API Error:", data.error);
            return;
        }

        if (!data.models) {
            console.log("No models returned. Response:", data);
            return;
        }

        console.log("\n✅ ALL MODELS:");
        data.models.forEach(m => {
            console.log(`- ${m.name} (${m.displayName}) [${m.supportedGenerationMethods.join(', ')}]`);
        });

    } catch (error) {
        console.error("Script failed:", error);
    }
}

checkModels();
