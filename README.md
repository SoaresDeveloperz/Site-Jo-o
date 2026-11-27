# Site João Gabriel | Personal Trainer

Site (one-page) do personal trainer e coach João Gabriel de Oliveira, de Três Rios (RJ), feito com **Next.js 15**, **TypeScript** e **Tailwind CSS 4**, com visual escuro e destaque em dourado.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Editando o conteúdo

Todo o texto do site (serviços, conquistas, formação, planos, FAQ, WhatsApp, Instagram) está em
[`src/content/site.ts`](src/content/site.ts). Basta editar esse arquivo.

- Foto do topo: salve uma foto vertical em `public/fotos/joao.jpg` e ela aparece automaticamente.
- `whatsapp`: número só com dígitos, com DDI e DDD (ex.: `5511999999999`).
- O formulário de contato não precisa de servidor: ele monta a mensagem e abre o WhatsApp.

## Estrutura

- `src/app/page.tsx`: seções da página (topo, serviços, conquistas, sobre, planos, como funciona, FAQ, contato)
- `src/components/`: cabeçalho, formulário e ícones
- `src/app/globals.css`: cores do tema (variáveis `--accent`, `--background` etc.)

## Publicação

O jeito mais simples é importar o repositório na [Vercel](https://vercel.com/new), que detecta o Next.js automaticamente.
