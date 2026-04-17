import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createOpenAI } from '@ai-sdk/openai';
import { generateText } from 'ai';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  baseURL: 'https://generativelanguage.googleapis.com/v1',
});

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { briefing, provider } = await req.json();

    const model = provider === 'openai' 
      ? openai('gpt-4o-mini') 
      : google('gemini-1.5-flash');

    const { text } = await generateText({
      model,
      prompt: `Analise o seguinte briefing de um job e extraia os requisitos estruturados em formato JSON puro.
      
      BRIEFING:
      ${briefing}
      
      O JSON deve ter exatamente este formato:
      {
        "title": "Título do projeto",
        "tech_stack": ["tech1", "tech2"],
        "estimated_budget": "Orçamento se houver",
        "requirements": ["requisito1", "requisito2"],
        "milestones": [
          { "title": "Setup", "description": "desc" }
        ]
      }
      
      Retorne APENAS o JSON, sem markdown ou explicações.`,
    });

    // Limpar markdown se a IA ignorar o comando
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const object = JSON.parse(cleanJson);

    return Response.json(object);
  } catch (error) {
    console.error('Extraction Error:', error);
    return Response.json({ error: 'Falha ao processar briefing' }, { status: 500 });
  }
}
