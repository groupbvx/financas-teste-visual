import { Metadata } from 'next';
import { Target, Users, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui';
import { Breadcrumb } from '@/components/seo';
import { Newsletter } from '@/components/sections';
import { generateMetadata as genMeta } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = genMeta(
  'Sobre',
  'Conheça o Finanças Teste, seu portal de educação financeira com artigos, ferramentas e dicas para organizar sua vida financeira.',
  '/sobre'
);

const values = [
  {
    icon: Target,
    title: 'Missão',
    description: 'Democratizar o acesso à educação financeira de qualidade, ajudando pessoas a tomarem melhores decisões com seu dinheiro.',
  },
  {
    icon: Users,
    title: 'Comunidade',
    description: 'Mais de 50.000 leitores confiam em nosso conteúdo para aprender sobre finanças pessoais e investimentos.',
  },
  {
    icon: Award,
    title: 'Qualidade',
    description: 'Conteúdo revisado por especialistas, atualizado constantemente e baseado em fontes confiáveis.',
  },
  {
    icon: Heart,
    title: 'Compromisso',
    description: 'Comprometidos em oferecer conteúdo gratuito, sem enrolação e focado no que realmente importa.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Sobre' }]} />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Sobre o {SITE_CONFIG.siteName}
            </h1>
            <p className="text-lg text-muted-foreground">
              Sua fonte confiável de educação financeira desde 2020.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-lg text-foreground leading-relaxed">
                O <strong>{SITE_CONFIG.siteName}</strong> nasceu da vontade de tornar a educação financeira 
                acessível para todos. Acreditamos que entender finanças pessoais não deveria ser complicado 
                ou restrito a especialistas.
              </p>
              <p className="text-foreground leading-relaxed">
                Nossa equipe é formada por profissionais apaixonados por finanças e educação. 
                Trabalhamos diariamente para criar conteúdo que seja ao mesmo tempo informativo, 
                prático e fácil de entender.
              </p>
              <p className="text-foreground leading-relaxed">
                Desde artigos sobre como começar a investir até calculadoras para planejar 
                sua aposentadoria, nosso objetivo é ser seu parceiro na jornada rumo à 
                liberdade financeira.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
