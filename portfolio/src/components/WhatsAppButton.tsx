import { ArrowUpRight } from "lucide-react";
import { Button, ButtonOrb, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
import { MESSAGES, whatsappUrl, type MessageKey } from "@/lib/site";
import { track } from "@/lib/track";

type Props = Omit<ButtonProps, "asChild" | "children"> & {
  label: string;
  message?: MessageKey;
  text?: string;
  origin: string;
  orb?: "go" | "ink" | "paper";
  icon?: "whatsapp" | "arrow";
};

/** Todo CTA de WhatsApp passa por aqui: mensagem certa + evento de conversão por origem. */
export function WhatsAppButton({ label, message = "geral", text, origin, orb = "go", icon = "whatsapp", ...rest }: Props) {
  return (
    <Button asChild {...rest}>
      <a
        href={whatsappUrl(text ?? MESSAGES[message])}
        target="_blank"
        rel="noopener noreferrer"
        data-origin={origin}
        onClick={() => track("whatsapp_click", { origem: origin })}
      >
        {label}
        <span className="sr-only"> (abre o WhatsApp)</span>
        <ButtonOrb tone={orb}>{icon === "whatsapp" ? <WhatsAppIcon /> : <ArrowUpRight strokeWidth={2} />}</ButtonOrb>
      </a>
    </Button>
  );
}
