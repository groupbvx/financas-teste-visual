import Link from 'next/link';
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold">{SITE_CONFIG.siteName}</h3>
            <p className="text-white/70 text-sm">
              Seu portal completo de finanças pessoais. Dicas, artigos e ferramentas para organizar sua vida financeira.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold">Navegação</h4>
            <nav className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold">Recursos</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="/ferramentas/calculadora-juros-compostos" className="text-white/70 hover:text-white transition-colors text-sm">
                Calculadora de Juros
              </Link>
              <Link href="/artigos" className="text-white/70 hover:text-white transition-colors text-sm">
                Últimos Artigos
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="/privacidade" className="text-white/70 hover:text-white transition-colors text-sm">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="text-white/70 hover:text-white transition-colors text-sm">
                Termos de Uso
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/20 text-center text-white/60 text-sm">
          <p>© {currentYear} {SITE_CONFIG.siteName}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
