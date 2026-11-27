"use client";

import { useState } from "react";
import { site, waLink } from "@/content/site";
import { Icon } from "./Icon";

const modes = ["Consultoria online", "Personal presencial (Três Rios)", "Ainda não sei"];

// Sem backend: o formulário monta uma mensagem e abre o WhatsApp.
export function ContactForm() {
  const [form, setForm] = useState({ name: "", goal: "", mode: "", message: "" });

  function update(field: keyof typeof form) {
    return (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      `Olá, João! Meu nome é ${form.name}.`,
      form.goal && `Meu objetivo: ${form.goal}.`,
      form.mode && `Tenho interesse em: ${form.mode}.`,
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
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
          placeholder="Como posso te chamar?"
          className={field}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="goal" className="mb-1.5 block text-sm text-muted">
            Objetivo
          </label>
          <select id="goal" value={form.goal} onChange={update("goal")} className={field}>
            <option value="">Selecione</option>
            {site.goals.map((g) => (
              <option key={g.title}>{g.title}</option>
            ))}
            <option>Preparação para campeonato</option>
          </select>
        </div>
        <div>
          <label htmlFor="mode" className="mb-1.5 block text-sm text-muted">
            Modalidade
          </label>
          <select id="mode" value={form.mode} onChange={update("mode")} className={field}>
            <option value="">Selecione</option>
            {modes.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
          Conte um pouco sobre você (opcional)
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Já treina? Tem alguma lesão ou restrição? Qual sua rotina?"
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
