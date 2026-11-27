"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Icon } from "./Icon";

// Sem backend: o formulário monta uma mensagem e abre o WhatsApp.
export function ContactForm() {
  const [form, setForm] = useState({ name: "", service: "", message: "" });

  function update(field: keyof typeof form) {
    return (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      `Olá! Meu nome é ${form.name}.`,
      form.service && `Tenho interesse em: ${form.service}.`,
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const field =
    "w-full rounded-lg border border-line bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
          Seu nome
        </label>
        <input
          id="name"
          required
          value={form.name}
          onChange={update("name")}
          placeholder="Como podemos te chamar?"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm text-muted">
          Serviço de interesse
        </label>
        <select
          id="service"
          value={form.service}
          onChange={update("service")}
          className={field}
        >
          <option value="">Selecione (opcional)</option>
          {site.services.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
          Conte um pouco sobre o projeto
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="O que você precisa? Tem prazo?"
          className={field}
        />
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-black transition hover:brightness-110"
      >
        <Icon name="whatsapp" className="size-5" />
        Enviar pelo WhatsApp
      </button>
    </form>
  );
}
