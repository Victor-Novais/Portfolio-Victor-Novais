import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { Footer } from "@/components/sections/Footer";
import { EMAIL, mailtoUrl } from "@/lib/site";

const Privacy = () => (
  <>
    <SkipLink />
    <Header />
    <main id="conteudo" className="container pb-16 pt-[calc(var(--header-h)+3rem)] lg:pb-24">
      <article className="mx-auto max-w-prose">
        <h1 className="type-display text-display-l">Política de privacidade</h1>
        <p className="mt-4 text-sm text-ink-faint">Atualizada em dezembro de 2026</p>
        <div className="mt-10 space-y-8 text-ink-muted [&_h2]:type-title [&_h2]:text-2xl [&_h2]:text-ink">
          <section>
            <h2>O que este site coleta</h2>
            <p className="mt-3">
              O formulário não envia nada para servidor: ele só monta uma mensagem e abre o seu WhatsApp. Se você aceitar os
              cookies, o site usa Google Analytics e Meta Pixel para contar visitas e cliques de forma agregada.
            </p>
          </section>
          <section>
            <h2>Teste de velocidade</h2>
            <p className="mt-3">
              Quando você usa o "Teste o seu site", o endereço digitado é enviado à API pública do PageSpeed Insights, do
              Google, para gerar o relatório. A Novais não guarda esse endereço.
            </p>
          </section>
          <section>
            <h2>Seus direitos</h2>
            <p className="mt-3">
              Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail{" "}
              <a href={mailtoUrl("Meus dados · Novais")} className="text-go-ink underline">
                {EMAIL}
              </a>
              , conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
            </p>
          </section>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default Privacy;
