import type { ComponentProps, ReactNode } from "react";
import { ButtonLink } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { whatsappUrl } from "@/lib/whatsapp";

type WhatsAppButtonProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "icon" | "children"> & {
  /** Pre-filled enquiry text. */
  message: string;
  children?: ReactNode;
};

export function WhatsAppButton({ message, children = "Chat on WhatsApp", ...rest }: WhatsAppButtonProps) {
  return (
    <ButtonLink href={whatsappUrl(message)} icon={<Icon name="whatsapp" size={18} />} {...rest}>
      {children}
    </ButtonLink>
  );
}
