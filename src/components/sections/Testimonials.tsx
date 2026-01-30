import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui';

const testimonials = [
  {
    name: 'Maria Silva',
    role: 'Empreendedora',
    content: 'Graças às dicas do site, consegui organizar minhas finanças e começar a investir. Hoje tenho uma reserva de emergência sólida!',
    rating: 5,
  },
  {
    name: 'João Santos',
    role: 'Desenvolvedor',
    content: 'A calculadora de juros compostos me ajudou a entender o poder dos juros. Recomendo para todos que querem começar a investir.',
    rating: 5,
  },
  {
    name: 'Ana Oliveira',
    role: 'Professora',
    content: 'Conteúdo de altíssima qualidade e muito didático. Finalmente entendi como funciona a renda fixa!',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            O que nossos leitores dizem
          </h2>
          <p className="text-lg text-muted-foreground">
            Milhares de pessoas já transformaram suas finanças com nosso conteúdo.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-primary/20 mb-4" />

                {/* Content */}
                <p className="text-foreground mb-6 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Author */}
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
