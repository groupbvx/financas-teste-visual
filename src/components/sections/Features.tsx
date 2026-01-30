import { TrendingUp, Calculator, BookOpen, PiggyBank, Target, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui';

const features = [
  {
    icon: TrendingUp,
    title: 'Investimentos',
    description: 'Aprenda a investir seu dinheiro de forma inteligente e segura, desde a renda fixa até a renda variável.',
  },
  {
    icon: Calculator,
    title: 'Calculadoras',
    description: 'Ferramentas gratuitas para calcular juros compostos, metas de economia e aposentadoria.',
  },
  {
    icon: BookOpen,
    title: 'Artigos',
    description: 'Conteúdo educativo e atualizado sobre finanças pessoais, economia e planejamento financeiro.',
  },
  {
    icon: PiggyBank,
    title: 'Economia',
    description: 'Dicas práticas para economizar dinheiro no dia a dia sem abrir mão da qualidade de vida.',
  },
  {
    icon: Target,
    title: 'Metas',
    description: 'Defina e alcance seus objetivos financeiros com estratégias comprovadas.',
  },
  {
    icon: Shield,
    title: 'Segurança',
    description: 'Proteja seu patrimônio e aprenda a evitar armadilhas financeiras comuns.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Tudo que você precisa para suas finanças
          </h2>
          <p className="text-lg text-muted-foreground">
            Recursos completos para você aprender, planejar e conquistar sua liberdade financeira.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} hover className="border border-muted">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
