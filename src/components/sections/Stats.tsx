import { Users, FileText, Star, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '50.000+',
    label: 'Leitores mensais',
  },
  {
    icon: FileText,
    value: '200+',
    label: 'Artigos publicados',
  },
  {
    icon: Star,
    value: '4.9',
    label: 'Avaliação média',
  },
  {
    icon: TrendingUp,
    value: '98%',
    label: 'Taxa de satisfação',
  },
];

export function Stats() {
  return (
    <section className="py-16 bg-foreground text-white">
      <div className="max-w-container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <div className="text-3xl md:text-4xl font-heading font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-white/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
