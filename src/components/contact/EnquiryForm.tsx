"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { categories } from "@/data/categories";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./EnquiryForm.module.css";

/** `phrase` completes "I’m looking for … for <phrase>"; null leaves the occasion out. */
const occasions = [
  { label: "Wedding", phrase: "a wedding" },
  { label: "Festival", phrase: "a festival" },
  { label: "Everyday wear", phrase: "everyday wear" },
  { label: "Something else", phrase: null },
] as const;
const NAME_MAX = 60;
const MESSAGE_MAX = 500;

/** Removes control characters and collapses whitespace so the message stays tidy. */
const clean = (value: string, max: number) =>
  value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);

/**
 * Builds a WhatsApp message from the answers and opens WhatsApp. Nothing is stored or
 * sent by this website: the visitor reviews and sends the message inside WhatsApp.
 */
export function EnquiryForm() {
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState<string>(occasions[0].label);
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const safeName = clean(name, NAME_MAX);
    const safeMessage = clean(message, MESSAGE_MAX);

    const lines = [`Hi Vagmi Fashions${safeName ? `, I’m ${safeName}` : ""}.`];
    const looking = `I’m looking for ${interest ? interest.toLowerCase() : "jewellery"}`;
    const phrase = occasions.find((item) => item.label === occasion)?.phrase;
    lines.push(phrase ? `${looking} for ${phrase}.` : `${looking}.`);
    if (safeMessage) lines.push(safeMessage);

    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.field}>
        <label htmlFor="enquiry-name">Your name (optional)</label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={NAME_MAX}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-occasion">Occasion</label>
          <select id="enquiry-occasion" name="occasion" value={occasion} onChange={(event) => setOccasion(event.target.value)}>
            {occasions.map((item) => (
              <option key={item.label} value={item.label}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="enquiry-interest">Looking for</label>
          <select id="enquiry-interest" name="interest" value={interest} onChange={(event) => setInterest(event.target.value)}>
            <option value="">Not sure yet</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="enquiry-message">Anything else we should know?</label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          maxLength={MESSAGE_MAX}
          aria-describedby="enquiry-message-count"
          placeholder="Your outfit, colours, budget or a design you have seen"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <p className={styles.hint} id="enquiry-message-count">
          {message.length}/{MESSAGE_MAX}
        </p>
      </div>

      <Button type="submit" icon={<Icon name="whatsapp" size={18} />}>
        Continue on WhatsApp
      </Button>
      <p className={styles.hint}>
        This opens WhatsApp with your message ready to send. Nothing is sent until you press send there, and this website does not store your answers.
      </p>
    </form>
  );
}
