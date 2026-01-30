import { Metadata } from 'next';
import Link from 'next/link';
import { Calculator, TrendingUp, PiggyBank, ArrowRight } from 'lucide-react';
import { Card, CardContent, Button } from '@/components/ui';
import { Breadcrumb } from '@/components/seo';
import { generateMetadata as genMeta } from '@/lib/seo';
import { CTAS } from '@/lib/constants';

export const metadata: Metadata = genMeta(
  'Ferramentas',
  'Ferramentas gratuitas para calcular juros compostos, planejar metas financeiras e organizar suas finanças.',
  '/ferramentas'
);

const tools = [
  {
    icon: Calculator,
    title: 'Calculadora de Juros Compostos',
    description: 'Calcule o crescimento do seu dinheiro ao longo do tempo com aportes mensais e juros compostos.',
    href: '/ferramentas/calculadora-juros-compostos',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: PiggyBank,
    title: 'Planejador de Reserva de Emergência',
    description: 'Descubra quanto você precisa poupar para ter uma reserva de emergência adequada.',
    href: '/ferramentas/calculadora-juros-compostos',
    color: 'bg-accent/10 text-accent',
    comingSoon: true,
  },
  {
    icon: TrendingUp,
    title: 'Simulador de Aposentadoria',
    description: 'Planeje sua aposentadoria e descubra quanto precisa investir mensalmente.',
    href: '/ferramentas/calculadora-juros-compostos',
    color: 'bg-secondary/20 text-secondary',
    comingSoon: true,
  },
];

export default function ToolsPage() {
  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Ferramentas' }]} />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Ferramentas Financeiras
            </h1>
            <p className="text-lg text-muted-foreground">
              Calculadoras e simuladores gratuitos para ajudar você a tomar melhores decisões financeiras.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <Card key={index} hover={!tool.comingSoon} className="relative">
                {tool.comingSoon && (
                  <div className="absolute top-4 right-4 bg-secondary text-white text-xs font-medium px-2 py-1 rounded-full">
                    Em breve
                  </div>
                )}
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-lg ${tool.color} flex items-center justify-center mb-4`}>
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
                    {tool.title}
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    {tool.description}
                  </p>
                  {!tool.comingSoon && (
                    <Link href={tool.href}>
                      <Button variant="outline" className="w-full">
                        Usar ferramenta
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
