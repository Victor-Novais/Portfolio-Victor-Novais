import { useState } from "react";
import { ArrowUpRight, Loader2, Search } from "lucide-react";
import { ButtonOrb } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

type Result = { url: string; score: number; lcp: number; bytes: number };
type State = { status: "idle" } | { status: "loading" } | { status: "done"; result: Result } | { status: "error"; url: string };

const API = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

function normalize(raw: string) {
  const v = raw.trim();
  if (!v) return "";
  const withProto = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withProto);
    return u.hostname.includes(".") ? u.toString() : "";
  } catch {
    return "";
  }
}

function verdict(r: Result) {
  const s = r.score;
  if (s >= 90) return { tone: "go", title: "Rápido. Agora é fazer ele vender.", text: "A velocidade está ótima. O próximo passo é ver se cada botão leva o cliente até você." };
  if (s >= 50)
    return {
      tone: "warn",
      title: "Dá pra melhorar, e o cliente sente.",
      text: `No celular, a parte principal leva ${(r.lcp / 1000).toFixed(1).replace(".", ",")} s para aparecer. Cada segundo a mais é gente desistindo.`,
    };
  return {
    tone: "bad",
    title: "Lento. Tem cliente indo embora antes de ver o seu trabalho.",
    text: `No celular, a parte principal leva ${(r.lcp / 1000).toFixed(1).replace(".", ",")} s para aparecer e a página pesa ${(r.bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB.`,
  };
}

/** "Teste o seu site": consulta a API pública do PageSpeed Insights (Google) no celular. */
export function SpeedTest() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const [invalid, setInvalid] = useState(false);

  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = normalize(value);
    if (!url) return setInvalid(true);
    setInvalid(false);
    setState({ status: "loading" });
    track("speedtest_run", { dominio: new URL(url).hostname });
    try {
      const res = await fetch(`${API}?url=${encodeURIComponent(url)}&strategy=mobile&category=performance&locale=pt_BR`);
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      const lh = data.lighthouseResult;
      setState({
        status: "done",
        result: {
          url,
          score: Math.round((lh.categories.performance.score ?? 0) * 100),
          lcp: lh.audits["largest-contentful-paint"].numericValue,
          bytes: lh.audits["total-byte-weight"].numericValue,
        },
      });
    } catch {
      setState({ status: "error", url });
    }
  };

  const result = state.status === "done" ? state.result : null;
  const v = result ? verdict(result) : null;

  return (
    <div className="rounded-[1.75rem] bg-paper p-5 text-ink sm:p-8">
      <form onSubmit={run} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="speed-url" className="sr-only">
          Endereço do seu site
        </label>
        <div className="relative flex-1">
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-faint" />
          <input
            id="speed-url"
            type="url"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="seusite.com.br"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "speed-erro" : "speed-nota"}
            className="h-14 w-full rounded-full border border-line bg-white pl-12 pr-4 text-base outline-none transition-colors placeholder:text-ink-faint focus:border-ink"
          />
        </div>
        <button
          type="submit"
          disabled={state.status === "loading"}
          className="group/btn inline-flex h-14 items-center justify-between gap-3 rounded-full bg-ink pl-6 pr-2 font-medium text-paper transition-[background-color,transform] duration-[var(--dur-fast)] hover:bg-ink/85 active:scale-[0.97] disabled:opacity-60"
        >
          {state.status === "loading" ? "Testando…" : "Testar velocidade"}
          <ButtonOrb tone="go">{state.status === "loading" ? <Loader2 className="animate-spin" /> : <ArrowUpRight strokeWidth={2} />}</ButtonOrb>
        </button>
      </form>
      {invalid ? (
        <p id="speed-erro" role="alert" className="mt-3 text-sm text-destructive">
          Digite um endereço como seusite.com.br
        </p>
      ) : (
        <p id="speed-nota" className="mt-3 text-sm text-ink-faint">
          Usa o PageSpeed Insights do Google, no celular. Leva uns 20 segundos.
        </p>
      )}

      <div aria-live="polite" className="mt-6">
        {state.status === "loading" && (
          <div className="grid gap-2" aria-label="Carregando resultado">
            <div className="h-24 animate-pulse rounded-2xl bg-paper-2" />
            <div className="h-5 w-2/3 animate-pulse rounded bg-paper-2" />
          </div>
        )}

        {result && v && (
          <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500 md:grid-cols-[auto_1fr] md:items-center">
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line md:w-[26rem]">
              {[
                ["Nota (celular)", String(result.score)],
                ["Aparece em", `${(result.lcp / 1000).toFixed(1).replace(".", ",")} s`],
                ["Peso", `${(result.bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`],
              ].map(([k, val], i) => (
                <div key={k} className="bg-paper p-4">
                  <dt className="text-xs text-ink-faint">{k}</dt>
                  <dd
                    className={cn(
                      "type-measure mt-1 text-2xl font-medium",
                      i === 0 && (v.tone === "go" ? "text-go-ink" : v.tone === "warn" ? "text-ink" : "text-destructive"),
                    )}
                  >
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="type-title text-2xl">{v.title}</p>
              <p className="mt-2 max-w-prose text-ink-muted">{v.text}</p>
              <WhatsAppButton
                className="mt-5"
                label="Quero que a Novais resolva"
                origin="speedtest"
                orb="go"
                text={`Oi, Victor! Testei meu site no site da Novais:\n• Site: ${result.url}\n• Nota no celular: ${result.score}\n• Aparece em: ${(result.lcp / 1000).toFixed(1).replace(".", ",")} s\nVocê consegue melhorar?`}
              />
            </div>
          </div>
        )}

        {state.status === "error" && (
          <div className="animate-in fade-in duration-300">
            <p className="type-title text-2xl">Não consegui testar agora.</p>
            <p className="mt-2 max-w-prose text-ink-muted">
              O serviço do Google pode estar ocupado ou o site bloqueia testes. Me manda o link que eu analiso pra você.
            </p>
            <WhatsAppButton
              className="mt-5"
              label="Mandar meu site"
              origin="speedtest-erro"
              text={`Oi, Victor! Tentei testar meu site no site da Novais e não deu certo. Você analisa pra mim? ${state.url}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}
