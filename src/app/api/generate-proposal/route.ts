import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { createClient } from '@/lib/supabase-server';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  baseURL: 'https://generativelanguage.googleapis.com/v1',
});

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { requirements, provider } = await req.json();
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    let techProfile = null;
    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('tech_profile')
        .eq('id', user.id)
        .single();
      techProfile = profile?.tech_profile;
    }

    const model = provider === 'openai' 
      ? openai('gpt-4o-mini') 
      : google('gemini-1.5-flash');

    const result = await streamText({
      model,
      prompt: `Aja como um freelancer sênior e fechador de negócios (The Closer). 
      Gere uma proposta comercial em texto puro (Markdown) baseada nos seguintes requisitos extraídos:
      
      TITULO: ${requirements.title}
      STACK REQUERIDA: ${requirements.tech_stack.join(', ')}
      REQUISITOS: ${requirements.requirements.join('\n- ')}
      
      CONTEXTO TÉCNICO DO FREELANCER (Tech Profile):
      ${techProfile ? JSON.stringify(techProfile) : "Nenhum dado de perfil disponível."}
      
      CONE DA INCERTEZA:
      Compare a stack requerida com o tech profile. Se houver tecnologias que o freelancer não domina (não estão no profile), 
      aplique uma margem de segurança no prazo (ex: se o projeto levaria 10 dias, sugira 12-14 dias). 
      Seja transparente mas profissional sobre a curva de aprendizado se necessário.
      
      ESTRUTURA OBRIGATÓRIA:
      1. Resumo da Solução (Por que eu sou a melhor escolha).
      2. Stack Técnica Detalhada.
      3. Cronograma Estimado (Apresente um RANGE de datas baseado no Cone da Incerteza).
      4. Orçamento.
      5. Itens FORA DE ESCOPO (Sugira exclusões para proteger o freelancer).
      6. Validade da Proposta (7 dias).
      7. CALL TO ACTION: Instrua o cliente a clicar no link do portal para aprovar e iniciar.
      
      Tom de voz: Técnico, confiante, honesto.`,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Proposal Generation Error:', error);
    return Response.json({ error: 'Falha ao gerar proposta' }, { status: 500 });
  }
}
