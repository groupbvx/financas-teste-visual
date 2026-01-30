import { Metadata } from 'next';
import { Breadcrumb } from '@/components/seo';
import { generateMetadata as genMeta } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = genMeta(
  'Termos de Uso',
  'Termos e condições de uso do site Finanças Teste.',
  '/termos'
);

export default function TermsPage() {
  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Termos de Uso' }]} />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Termos de Uso
            </h1>
            <p className="text-lg text-muted-foreground">
              Última atualização: Janeiro de 2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <h2>1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e usar o {SITE_CONFIG.siteName}, você concorda em cumprir estes termos de uso. 
              Se você não concordar com qualquer parte destes termos, não use nosso site.
            </p>

            <h2>2. Natureza do Conteúdo</h2>
            <p>
              O conteúdo disponibilizado neste site tem caráter <strong>exclusivamente educativo e informativo</strong>. 
              Nenhum conteúdo deve ser interpretado como:
            </p>
            <ul>
              <li>Aconselhamento financeiro personalizado</li>
              <li>Recomendação de investimentos</li>
              <li>Indicação de compra ou venda de ativos</li>
              <li>Consultoria financeira profissional</li>
            </ul>

            <h2>3. Isenção de Responsabilidade</h2>
            <p>
              O {SITE_CONFIG.siteName} não se responsabiliza por decisões financeiras 
              tomadas com base no conteúdo do site. Recomendamos sempre consultar 
              um profissional qualificado antes de tomar decisões de investimento.
            </p>

            <h2>4. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo do site, incluindo textos, imagens, logos e ferramentas, 
              é protegido por direitos autorais. É proibida a reprodução sem autorização prévia.
            </p>

            <h2>5. Uso das Ferramentas</h2>
            <p>
              As calculadoras e ferramentas disponíveis são fornecidas &ldquo;como estão&rdquo;, 
              para fins educacionais. Os resultados são estimativas e não devem ser 
              considerados como projeções garantidas.
            </p>

            <h2>6. Links Externos</h2>
            <p>
              Podemos incluir links para sites externos. Não nos responsabilizamos 
              pelo conteúdo ou práticas de privacidade desses sites.
            </p>

            <h2>7. Newsletter</h2>
            <p>
              Ao se inscrever em nossa newsletter, você concorda em receber 
              comunicações por e-mail. Você pode cancelar a inscrição a qualquer momento.
            </p>

            <h2>8. Modificações</h2>
            <p>
              Reservamos o direito de modificar estes termos a qualquer momento. 
              Alterações significativas serão comunicadas no site.
            </p>

            <h2>9. Lei Aplicável</h2>
            <p>
              Estes termos são regidos pelas leis da República Federativa do Brasil.
            </p>

            <h2>10. Contato</h2>
            <p>
              Para dúvidas sobre estes termos, entre em contato pelo e-mail: 
              contato@financas-teste.com.br
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
