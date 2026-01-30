import { Metadata } from 'next';
import { Breadcrumb } from '@/components/seo';
import { generateMetadata as genMeta } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = genMeta(
  'Política de Privacidade',
  'Saiba como coletamos, usamos e protegemos seus dados pessoais no Finanças Teste.',
  '/privacidade'
);

export default function PrivacyPage() {
  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Política de Privacidade' }]} />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Política de Privacidade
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
            <h2>1. Introdução</h2>
            <p>
              O {SITE_CONFIG.siteName} está comprometido em proteger sua privacidade. 
              Esta política descreve como coletamos, usamos e protegemos suas informações pessoais.
            </p>

            <h2>2. Informações que Coletamos</h2>
            <p>Podemos coletar os seguintes tipos de informações:</p>
            <ul>
              <li><strong>Informações de contato:</strong> nome, e-mail quando você se inscreve na newsletter ou entra em contato.</li>
              <li><strong>Dados de uso:</strong> páginas visitadas, tempo no site, cliques e interações.</li>
              <li><strong>Dados técnicos:</strong> endereço IP, tipo de navegador, sistema operacional.</li>
            </ul>

            <h2>3. Como Usamos suas Informações</h2>
            <p>Utilizamos suas informações para:</p>
            <ul>
              <li>Enviar newsletters e atualizações (com seu consentimento)</li>
              <li>Melhorar nosso conteúdo e experiência do usuário</li>
              <li>Responder suas dúvidas e solicitações</li>
              <li>Analisar o desempenho do site</li>
            </ul>

            <h2>4. Cookies</h2>
            <p>
              Utilizamos cookies para melhorar sua experiência no site. 
              Você pode configurar seu navegador para recusar cookies, 
              mas algumas funcionalidades podem não funcionar corretamente.
            </p>

            <h2>5. Compartilhamento de Dados</h2>
            <p>
              Não vendemos suas informações pessoais. Podemos compartilhar dados com:
            </p>
            <ul>
              <li>Provedores de serviço (hospedagem, e-mail marketing)</li>
              <li>Ferramentas de análise (Google Analytics, PostHog)</li>
            </ul>

            <h2>6. Seus Direitos</h2>
            <p>Você tem direito a:</p>
            <ul>
              <li>Acessar seus dados pessoais</li>
              <li>Solicitar correção de dados incorretos</li>
              <li>Solicitar exclusão dos seus dados</li>
              <li>Cancelar inscrição na newsletter a qualquer momento</li>
            </ul>

            <h2>7. Segurança</h2>
            <p>
              Implementamos medidas de segurança para proteger suas informações, 
              incluindo criptografia e acesso restrito aos dados.
            </p>

            <h2>8. Contato</h2>
            <p>
              Para dúvidas sobre esta política, entre em contato pelo e-mail: 
              privacidade@financas-teste.com.br
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
