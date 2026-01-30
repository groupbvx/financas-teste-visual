'use client';

import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { CTAS } from '@/lib/constants';
import { subscribeNewsletter } from '@/lib/api';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const result = await subscribeNewsletter(email);

    if (result.success) {
      setSuccess(true);
      setEmail('');
    } else {
      setError(result.message);
    }

    setIsLoading(false);
  };

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            {CTAS.newsletter}
          </h2>

          {/* Description */}
          <p className="text-lg text-white/80 mb-8">
            Receba semanalmente dicas exclusivas, análises de mercado e estratégias 
            para multiplicar seu dinheiro. Sem spam, só conteúdo de valor.
          </p>

          {/* Form */}
          {success ? (
            <div className="flex items-center justify-center gap-3 text-white bg-accent/20 rounded-lg p-4">
              <CheckCircle className="w-6 h-6 text-accent" />
              <span className="font-medium">Inscrição realizada com sucesso!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus-visible:ring-white"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                isLoading={isLoading}
                className="bg-accent hover:bg-accent/90 text-white"
              >
                Inscrever-se
              </Button>
            </form>
          )}

          {error && (
            <p className="mt-4 text-red-300 text-sm">{error}</p>
          )}

          {/* Privacy Note */}
          <p className="mt-6 text-sm text-white/60">
            Respeitamos sua privacidade. Cancele quando quiser.
          </p>
        </div>
      </div>
    </section>
  );
}
