import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, Target } from 'lucide-react';
import { Button } from '@/components/ui';
import { CTAS, SOCIAL_PROOF } from '@/lib/constants';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center hero-gradient text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRoLTJWMjBoLTh2MTRoLTJ2MmgxMnYtMnptLTgtMTJoNHYxMmgtNFYyMnoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-20" />
      
      <div className="max-w-container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Especialistas em finanças pessoais</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
            Transforme Sua
            <span className="block text-accent">Vida Financeira</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
            Aprenda a investir, economizar e multiplicar seu dinheiro com dicas práticas 
            e ferramentas gratuitas. Junte-se a milhares de leitores que já transformaram 
            suas finanças.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link href="/artigos">
              <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90">
                {CTAS.primary}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/ferramentas">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary">
                {CTAS.secondary}
              </Button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap gap-6">
            {SOCIAL_PROOF.counters.map((counter, index) => (
              <div key={index} className="flex items-center gap-2 text-white/80">
                {index === 0 && <Shield className="w-5 h-5" />}
                {index === 1 && <Target className="w-5 h-5" />}
                {index === 2 && <TrendingUp className="w-5 h-5" />}
                <span className="font-medium">{counter}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
