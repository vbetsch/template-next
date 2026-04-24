import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

describe('Home Page', () => {
  it('renders the main heading and the deploy button', () => {
    render(<Home />);

    // 1. Vérifie que le titre principal est présent
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(/to get started, edit the page.tsx file/i);

    // 2. Vérifie la présence du logo Next.js via son texte alternatif
    const logo = screen.getByAltText('Next.js logo');
    expect(logo).toBeInTheDocument();

    // 3. Vérifie la présence du lien de déploiement
    const deployLink = screen.getByRole('link', { name: /deploy now/i });
    expect(deployLink).toHaveAttribute('href', expect.stringContaining('vercel.com/new'));
  });
});
