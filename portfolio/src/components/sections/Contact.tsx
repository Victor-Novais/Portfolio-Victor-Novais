import { useMemo, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { ButtonOrb } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
import { EMAIL, mailtoUrl, projectMessage, whatsappUrl, type ProjectForm } from "@/lib/site";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

const BUSINESS = ["Profissional liberal", "Saúde e bem-estar", "Beleza e estética", "Eventos e criativos", "Loja ou comércio", "Outro"];
const HAS_SITE = ["Sim", "Não"];
const NEEDS = ["Landing page", "Site completo", "Redesign", "Manutenção", "Não sei ainda"];

const legend = "mb-3 block text-sm text-on-night-muted";

function Chips({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label
          key={o}
          className={cn(
            "inline-flex h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition-[background-color,color,border-color] duration-[var(--dur-fast)] ease-out",
            "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-go-light",
            value === o ? "border-go bg-go text-ink" : "border-line-night hover:border-on-night/60",
          )}
        >
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
          {o}
        </label>
      ))}
    </div>
  );
}

/** Formulário-relâmpago: monta a mensagem e abre o WhatsApp. Nada é enviado para servidor. */
export function Contact() {
  const [f, setF] = useState<ProjectForm>({ negocio: "", temSite: "", precisa: "", site: "" });
  const [tried, setTried] = useState(false);
  const message = useMemo(() => projectMessage(f), [f]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!f.negocio) return;
    track("whatsapp_click", { origem: "formulario" });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" aria-labelledby="contato-title" className="pb-6 lg:pb-10">
      <div className="container">
        <div className="on-night grid gap-10 rounded-[1.75rem] bg-night p-5 text-on-night sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-16">
          <div className="lg:col-span-5">
            <h2 id="contato-title" data-reveal className="type-display text-display-xl">
              Bora fazer o seu?
            </h2>
            <p data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="mt-6 max-w-sm text-lede text-on-night-muted">
              Três toques e a mensagem chega pronta no meu WhatsApp. Eu respondo por lá.
            </p>
            <a
              data-reveal
              style={{ "--reveal-delay": 2 } as React.CSSProperties}
              href={mailtoUrl("Projeto de site · Novais")}
              className="mt-8 inline-flex items-center gap-2 text-on-night-muted underline-offset-4 hover:text-on-night hover:underline"
            >
              <Mail className="size-4" /> Prefere e-mail? {EMAIL}
            </a>
          </div>

          <form onSubmit={submit} noValidate className="grid gap-7 lg:col-span-7">
            <fieldset>
              <legend className={legend}>Qual é o seu negócio?</legend>
              <Chips name="negocio" options={BUSINESS} value={f.negocio} onChange={(negocio) => setF({ ...f, negocio })} />
              {tried && !f.negocio && (
                <p role="alert" className="mt-2 text-sm text-go-light">
                  Escolha uma opção para eu entender o seu caso.
                </p>
              )}
            </fieldset>
            <fieldset>
              <legend className={legend}>Você já tem site?</legend>
              <Chips name="temSite" options={HAS_SITE} value={f.temSite} onChange={(temSite) => setF({ ...f, temSite })} />
              {f.temSite === "Sim" && (
                <div className="mt-3 animate-in fade-in duration-300">
                  <label htmlFor="site-atual" className="sr-only">
                    Endereço do site atual
                  </label>
                  <input
                    id="site-atual"
                    type="text"
                    inputMode="url"
                    autoCapitalize="none"
                    placeholder="seusite.com.br (opcional)"
                    value={f.site}
                    onChange={(e) => setF({ ...f, site: e.target.value })}
                    className="h-12 w-full rounded-xl border border-line-night bg-night-2 px-4 text-on-night placeholder:text-on-night-muted/70 focus:border-on-night focus:outline-none"
                  />
                </div>
              )}
            </fieldset>
            <fieldset>
              <legend className={legend}>Do que você precisa?</legend>
              <Chips name="precisa" options={NEEDS} value={f.precisa} onChange={(precisa) => setF({ ...f, precisa })} />
            </fieldset>

            <div className="rounded-xl border border-dashed border-line-night p-4">
              <p className="text-xs text-on-night-muted">Prévia da mensagem</p>
              <p className="mt-2 whitespace-pre-line text-sm">{message}</p>
            </div>

            <button
              type="submit"
              className="group/btn flex h-14 w-full items-center justify-between rounded-full bg-go pl-6 pr-2 font-medium text-ink transition-[background-color,transform] duration-[var(--dur-fast)] ease-out hover:bg-go-light active:scale-[0.98]"
            >
              <span className="flex items-center gap-2">
                <WhatsAppIcon className="size-5" /> Enviar no WhatsApp
              </span>
              <ButtonOrb tone="ink">
                <ArrowUpRight strokeWidth={2} />
              </ButtonOrb>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
