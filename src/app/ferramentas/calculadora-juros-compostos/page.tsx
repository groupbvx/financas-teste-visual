'use client';

import { useState } from 'react';
import { Calculator, TrendingUp, PiggyBank, Calendar } from 'lucide-react';
import { Card, CardContent, Button, Input } from '@/components/ui';
import { Breadcrumb } from '@/components/seo';
import { formatCurrency } from '@/lib/utils';
import { calculateCompoundInterest } from '@/lib/calculations';

export default function CompoundInterestCalculatorPage() {
  const [initialAmount, setInitialAmount] = useState('1000');
  const [monthlyDeposit, setMonthlyDeposit] = useState('500');
  const [annualRate, setAnnualRate] = useState('12');
  const [months, setMonths] = useState('60');
  const [result, setResult] = useState<ReturnType<typeof calculateCompoundInterest> | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const calcResult = calculateCompoundInterest(
      parseFloat(initialAmount) || 0,
      parseFloat(monthlyDeposit) || 0,
      parseFloat(annualRate) || 0,
      parseInt(months) || 0
    );
    setResult(calcResult);
  };

  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb 
            items={[
              { label: 'Ferramentas', href: '/ferramentas' },
              { label: 'Calculadora de Juros Compostos' }
            ]} 
          />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Calculadora de Juros Compostos
            </h1>
            <p className="text-lg text-muted-foreground">
              Descubra o poder dos juros compostos e veja como seu dinheiro pode crescer ao longo do tempo.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Calculator Form */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-heading font-semibold">Dados do investimento</h2>
                </div>

                <form onSubmit={handleCalculate} className="space-y-4">
                  <Input
                    label="Valor inicial (R$)"
                    type="number"
                    value={initialAmount}
                    onChange={(e) => setInitialAmount(e.target.value)}
                    min="0"
                    step="100"
                  />
                  <Input
                    label="Aporte mensal (R$)"
                    type="number"
                    value={monthlyDeposit}
                    onChange={(e) => setMonthlyDeposit(e.target.value)}
                    min="0"
                    step="50"
                  />
                  <Input
                    label="Taxa de juros anual (%)"
                    type="number"
                    value={annualRate}
                    onChange={(e) => setAnnualRate(e.target.value)}
                    min="0"
                    max="100"
                    step="0.5"
                  />
                  <Input
                    label="Período (meses)"
                    type="number"
                    value={months}
                    onChange={(e) => setMonths(e.target.value)}
                    min="1"
                    max="600"
                  />
                  <Button type="submit" className="w-full" size="lg">
                    Calcular
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="space-y-6">
              {result ? (
                <>
                  <Card className="border-2 border-primary">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Valor final</p>
                          <p className="text-2xl font-heading font-bold text-foreground">
                            {formatCurrency(result.finalAmount)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <PiggyBank className="w-4 h-4 text-primary" />
                          <p className="text-sm text-muted-foreground">Total investido</p>
                        </div>
                        <p className="text-lg font-semibold text-foreground">
                          {formatCurrency(result.totalInvested)}
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-accent" />
                          <p className="text-sm text-muted-foreground">Juros ganhos</p>
                        </div>
                        <p className="text-lg font-semibold text-accent">
                          {formatCurrency(result.totalInterest)}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <p className="text-sm text-muted-foreground">Rendimento sobre investimento</p>
                      </div>
                      <p className="text-lg font-semibold text-foreground">
                        {((result.totalInterest / result.totalInvested) * 100).toFixed(1)}%
                      </p>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="bg-muted/50">
                  <CardContent className="p-12 text-center">
                    <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Preencha os dados e clique em calcular para ver os resultados.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-12 prose prose-lg max-w-none">
            <h2 className="text-2xl font-heading font-bold text-foreground">
              Como funcionam os juros compostos?
            </h2>
            <p className="text-muted-foreground">
              Os juros compostos são considerados a &ldquo;oitava maravilha do mundo&rdquo; por Albert Einstein. 
              Diferente dos juros simples, onde os juros são calculados apenas sobre o valor inicial, 
              nos juros compostos os rendimentos são calculados sobre o valor acumulado, incluindo os 
              juros anteriores.
            </p>
            <p className="text-muted-foreground">
              Por exemplo: se você investir R$ 1.000 a uma taxa de 1% ao mês com juros simples, 
              você terá sempre R$ 10 de juros por mês. Com juros compostos, no primeiro mês você 
              terá R$ 10, mas no segundo mês os juros serão calculados sobre R$ 1.010, resultando 
              em R$ 10,10 de juros, e assim por diante.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
