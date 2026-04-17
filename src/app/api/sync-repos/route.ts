import { createClient } from '@/lib/supabase-server';
import { google } from '@ai-sdk/google';
import { embed } from 'ai';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: 'Não autorizado' }, { status: 401 });
    }

    // Nota: Em produção, obteríamos o token do provedor GitHub do Supabase
    // Para o MVP, simularemos a busca de metadados
    console.log("Syncing repos for user:", user.id);

    // Mock de dados do GitHub (Simulando US2.1)
    const mockTechProfile = {
      languages: ["TypeScript", "React", "Node.js", "PostgreSQL"],
      total_repos: 12,
      commit_velocity: "high",
      expertise: {
        frontend: 0.9,
        backend: 0.8,
        devops: 0.4
      }
    };

    // Gerar embeddings baseados no perfil técnico (US2.1 AC3)
    const { embedding } = await embed({
      model: google.textEmbeddingModel('text-embedding-004'),
      value: `Expertise em: ${mockTechProfile.languages.join(', ')}. Foco em Frontend e Backend.`,
    });

    // Salvar no perfil
    const { error } = await supabase
      .from('profiles')
      .update({
        tech_profile: mockTechProfile,
        embeddings: embedding
      })
      .eq('id', user.id);

    if (error) throw error;

    return Response.json({ success: true, profile: mockTechProfile });
  } catch (error) {
    console.error('Sync Error:', error);
    return Response.json({ error: 'Falha na sincronização' }, { status: 500 });
  }
}
