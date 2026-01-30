'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { Card, CardContent, Button, Input } from '@/components/ui';
import { Breadcrumb } from '@/components/seo';
import { submitContactForm } from '@/lib/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const result = await submitContactForm(formData);

    if (result.success) {
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } else {
      setError(result.message);
    }

    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Contato' }]} />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Entre em Contato
            </h1>
            <p className="text-lg text-muted-foreground">
              Tem alguma dúvida, sugestão ou quer falar conosco? Preencha o formulário abaixo.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-heading font-semibold">Envie sua mensagem</h2>
                </div>

                {success ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Mensagem enviada!
                    </h3>
                    <p className="text-muted-foreground">
                      Obrigado pelo contato. Responderemos em breve.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      label="Nome"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Seu nome completo"
                    />
                    <Input
                      label="E-mail"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="seu@email.com"
                    />
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Como podemos ajudar?"
                        className="flex w-full rounded-lg border border-muted-foreground/30 bg-white px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent"
                      />
                    </div>
                    {error && (
                      <p className="text-red-500 text-sm">{error}</p>
                    )}
                    <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                      <Send className="w-4 h-4 mr-2" />
                      Enviar mensagem
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">E-mail</h3>
                      <p className="text-muted-foreground">contato@financas-teste.com.br</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-muted rounded-card p-6">
                <h3 className="font-heading font-semibold text-foreground mb-3">
                  Tempo de resposta
                </h3>
                <p className="text-muted-foreground text-sm">
                  Normalmente respondemos em até 48 horas úteis. Para assuntos urgentes, 
                  indique no campo de mensagem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
