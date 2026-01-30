import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-heading font-bold text-primary mb-4">404</div>
        <h1 className="text-2xl font-heading font-bold text-foreground mb-4">
          Página não encontrada
        </h1>
        <p className="text-muted-foreground mb-8">
          Desculpe, a página que você está procurando não existe ou foi movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button>
              <Home className="w-4 h-4 mr-2" />
              Voltar ao início
            </Button>
          </Link>
          <Link href="/artigos">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Ver artigos
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
