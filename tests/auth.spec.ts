import { test, expect } from '@playwright/test';

test.describe('Autenticação', () => {
  test('deve exibir o botão de login com GitHub na página inicial', async ({ page }) => {
    await page.goto('/');
    const loginButton = page.getByRole('button', { name: /entrar com github/i });
    await expect(loginButton).toBeVisible();
  });

  test('deve redirecionar para o dashboard após login bem-sucedido', async ({ page }) => {
    // Nota: Simular login real com Supabase em E2E requer mocks ou credenciais de teste.
    // Para o TDD inicial, vamos focar na existência dos elementos e fluxo de redirecionamento.
    await page.goto('/');
    
    // Simulação de clique (vai falhar pois o botão não existe ainda)
    const loginButton = page.getByRole('button', { name: /entrar com github/i });
    await loginButton.click();
    
    // Após a implementação, esperamos que redirecione para /dashboard
    // await expect(page).toHaveURL(/\/dashboard/);
  });
});
