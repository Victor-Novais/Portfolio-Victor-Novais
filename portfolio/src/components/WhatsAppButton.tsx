import { ArrowUpRight } from "lucide-react";
import { Button, ButtonOrb, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
import { MESSAGES, whatsappUrl, type MessageKey } from "@/lib/site";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

type Props = Omit<ButtonProps, "asChild" | "children"> & {
  label: string;
  message?: MessageKey;
  text?: string;
  origin: string;
  /** Bolinha com ícone à direita: só nos CTAs principais. Sem ela, o ícone fica à esquerda do texto. */
  orb?: "go" | "ink" | "paper" | false;
  icon?: "whatsapp" | "arrow";
};

/** Todo CTA de WhatsApp passa por aqui: mensagem certa + evento de conversão por origem. */
export function WhatsAppButton({ label, message = "geral", text, origin, orb = false, icon = "whatsapp", className, size, ...rest }: Props) {
  const Icon = icon === "whatsapp" ? WhatsAppIcon : ArrowUpRight;
  return (
    <Button asChild size={orb ? size : (size ?? "plain")} className={cn(!orb && "gap-2.5 px-5", className)} {...rest}>
      <a
        href={whatsappUrl(text ?? MESSAGES[message])}
        target="_blank"
        rel="noopener noreferrer"
        data-origin={origin}
        onClick={() => track("whatsapp_click", { origem: origin })}
      >
        {!orb && <Icon className="size-[1.1rem]" strokeWidth={2} />}
        {label}
        <span className="sr-only"> (abre o WhatsApp)</span>
        {orb && (
          <ButtonOrb tone={orb}>
            <Icon strokeWidth={2} />
          </ButtonOrb>
        )}
      </a>
    </Button>
  );
}
