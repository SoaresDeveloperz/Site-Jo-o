# Site João Tech

Site institucional (one-page) feito com **Next.js 15**, **TypeScript** e **Tailwind CSS 4**, com visual escuro e tecnológico.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Editando o conteúdo

Todo o texto do site (nome, serviços, planos, depoimentos, FAQ, WhatsApp, e-mail) está em
[`src/content/site.ts`](src/content/site.ts). Basta editar esse arquivo.

- `whatsapp`: número só com dígitos, com DDI e DDD (ex.: `5511999999999`).
- O formulário de contato não precisa de servidor: ele monta a mensagem e abre o WhatsApp.

## Estrutura

- `src/app/page.tsx`: seções da página (hero, serviços, processo, planos, depoimentos, FAQ, contato)
- `src/components/`: cabeçalho, formulário e ícones
- `src/app/globals.css`: cores do tema (variáveis `--accent`, `--background` etc.)

## Publicação

O jeito mais simples é importar o repositório na [Vercel](https://vercel.com/new), que detecta o Next.js automaticamente.
