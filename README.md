# Portfolio

Portfolio personnel construit avec Next.js 16 et Tailwind CSS, en ligne sur
[www.ludovicblondon.fr](https://www.ludovicblondon.fr).

## Stack Technique

- Next.js 16 (App Router, Turbopack)
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui (menu mobile)

## Développement

```bash
pnpm install
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Projets

Les fiches projet viennent de l'API GitHub, complétées par `config/project-overrides.ts`. Après un
changement côté GitHub (nouveau repo, topics…), régénérer puis commiter
`lib/generated/projects.json` :

```bash
pnpm project:update
```

La commande utilise le [GitHub CLI](https://cli.github.com), à authentifier avec `gh auth login`.

## Build

```bash
pnpm build
pnpm start
```

## Qualité du Code

```bash
pnpm format
pnpm lint
pnpm type:check
```
