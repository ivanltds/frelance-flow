import { test, expect } from '@playwright/test';

test.describe('Extração de Briefing', () => {
  test.beforeEach(async ({ page }) => {
    // Intercepta a chamada para a API de extração para evitar dependência de chave real do Gemini
    await page.route('**/api/extract', async (route) => {
      const json = {
        title: "App de Delivery Mock",
        tech_stack: ["React Native", "Node.js", "Stripe"],
        estimated_budget: "R$ 10.000",
        requirements: ["Login social", "Carrinho de compras", "Integração Stripe"],
        milestones: [
          { title: "Setup Inicial", description: "Configuração do ambiente" },
          { title: "MVP", description: "Versão funcional básica" }
        ]
      };
      await route.fulfill({ json });
    });

    await page.goto('/dashboard');
  });

  test('deve exibir o prompt de terminal no dashboard', async ({ page }) => {
    const terminalPrompt = page.locator('textarea[placeholder*="Paste job briefing"]');
    await expect(terminalPrompt).toBeVisible();
  });

  test('deve abrir o editor de requisitos ao enviar um briefing (Mocked)', async ({ page }) => {
    const briefingText = "Preciso de um app de delivery.";
    const terminalPrompt = page.locator('textarea[placeholder*="Paste job briefing"]');
    
    await terminalPrompt.fill(briefingText);
    await page.keyboard.press('Enter');

    // Valida se o modal de revisão de requisitos abriu
    const editorHeader = page.getByText(/Revisão de Requisitos & Proposta/i);
    await expect(editorHeader).toBeVisible({ timeout: 5000 });
    
    const projectTitleField = page.locator('input[value="App de Delivery Mock"]');
    await expect(projectTitleField).toBeVisible();
  });
});
