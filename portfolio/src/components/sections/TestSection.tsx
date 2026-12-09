import { SpeedTest } from "@/components/SpeedTest";

export function TestSection() {
  return (
    <section id="teste" aria-labelledby="teste-title" className="on-night bg-night py-24 text-on-night lg:py-36">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 id="teste-title" data-reveal className="type-display text-display-l">
              Seu site está perdendo clientes?
            </h2>
            <p data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="mt-6 max-w-md text-lede text-on-night-muted">
              Cole o endereço e veja em segundos a nota, o peso e quanto tempo ele leva para aparecer no celular, que é
              onde o seu cliente está.
            </p>
          </div>
          <div data-reveal style={{ "--reveal-delay": 2 } as React.CSSProperties} className="lg:col-span-7">
            <SpeedTest />
          </div>
        </div>
      </div>
    </section>
  );
}
