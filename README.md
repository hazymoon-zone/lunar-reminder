# 🌙 Lunar Reminder

A modern web application for managing reminders based on the lunar calendar.
Built with Astro, Tailwind CSS, DaisyUI, Vite+, and Alchemy for Cloudflare Workers.

## ✨ Features

- 🌙 **Lunar Calendar Integration** - Track events based on the lunar calendar
  system
- 🔐 **Google OAuth Authentication** - Secure sign-in with Google accounts
- 📱 **Responsive Design** - Mobile-first UI with DaisyUI components
- 🎨 **Theme Support** - Beautiful sunset theme powered by DaisyUI
- ⚡ **Hybrid Rendering** - Static pages with on-demand SSR for dynamic routes
- 🎯 **Reminder Management** - Create, edit, and manage lunar-based reminders

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build) - Modern web framework
- **Runtime**: [Cloudflare](https://pages.cloudflare.com/) - Edge
  JavaScript/TypeScript runtime
- **Infrastructure**: [Alchemy](https://alchemy.run/) - Worker deployment and local runtime
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) - Utility-first CSS
- **UI Components**: [DaisyUI](https://daisyui.com) - Tailwind CSS component
  library
- **Rendering**: Hybrid (Static + SSR with Cloudflare adapter)

## 📁 Project Structure

```
lunar_reminder/
├── public/              # Static assets
├── scripts/dev.sh       # Local dev with Infisical secrets
├── src/
│   ├── assets/          # Logo and SVG icons
│   ├── components/      # Astro and Svelte components
│   ├── content/         # Astro live collection loaders
│   ├── db/              # Drizzle schemas, queries, migrations
│   ├── layouts/
│   ├── lib/             # Auth, lunar date helpers
│   ├── pages/           # Login, reminders, admin, API
│   ├── server/          # Hono API
│   └── styles/
├── alchemy.run.ts       # Cloudflare infrastructure
├── astro.config.mjs
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 24.11.1 or newer
- pnpm 10.32.1 (provided through Corepack)
- A Google OAuth application for local sign-in

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd lunar_reminder
```

2. Install dependencies:

```bash
corepack pnpm install
```

3. Add `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `BETTER_AUTH_SECRET`, and
   `DATABASE_URL` to the Infisical `dev` environment, and log in with
   `infisical login` on your Mac.

Register `http://localhost:4321/api/auth/callback/google` as an authorized
Google OAuth redirect URI. Then start the isolated local Worker runtime:

```bash
devcon up   # exit the shell once it opens
./scripts/dev.sh
```

Local development uses Alchemy local state and does not require Cloudflare login.
Keep `.alchemy/` private: local state can contain development bindings in
plaintext. Use only throwaway development credentials and a disposable database.
Open the proxy URL printed by `alchemy dev`.

## 📝 Available Commands

Run `./scripts/dev.sh` on the Mac to start the app. Run everything else in the
dev container with `devcon exec`:

| Command                    | Action                     |
| -------------------------- | -------------------------- |
| `devcon exec pnpm install` | Install dependencies       |
| `devcon exec vpx vp check` | Lint, format and typecheck |
| `devcon exec vpx vp test`  | Run tests with Vitest      |

## ✅ Git Hooks

This project uses Vite+ staged hooks for pre-commit checks.

- `pre-commit`: runs staged-only checks:
  - `prettier --write` for `.astro` files
  - `vp check --fix` for all files

## 🎨 Theming

The app uses DaisyUI's **sunset** theme by default. To change the theme, edit
`src/styles/global.css`:

```css
@plugin "daisyui" {
  themes: yourtheme --prefersdark;
}
```

Available themes: light, dark, cupcake, bumblebee, emerald, corporate,
synthwave, retro, cyberpunk, and more.

## 🔧 Configuration

### Alchemy and Astro

- **Output mode**: `server` (SSR on Cloudflare Workers)
- **Deployment**: `alchemy.run.ts` declares one `Cloudflare.Website.Astro`
- **Runtime URL**: `APP_URL` comes from the Worker URL binding; browser auth
  requests use the current same-origin URL
- **Styling**: Tailwind CSS v4 via Vite plugin

Every stage reads the same keys: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`,
`BETTER_AUTH_SECRET`, and `DATABASE_URL`. Local development takes them from the
Infisical `dev` environment, production from `prod`. The `prod` Worker is named
`lunar-reminder`, and the local runtime cannot run with `--stage prod`.

### Deployment

Merging to `main` deploys to production through the **Deploy** GitHub Actions
workflow, which runs database migrations first. Migrations must stay compatible
with the currently deployed code. The Infisical `prod` environment also needs
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

### SSR Pages

Pages with `export const prerender = false` are rendered on-demand by the Worker:

- `/api/auth/callback/google` - Google OAuth callback (handled by Better Auth)
- `/reminders` and `/admin` - authenticated Worker SSR pages

The home page (`/`) is explicitly prerendered.

## 🚧 Development Status

This project is currently in development. Planned features:

- [ ] Full Google OAuth integration
- [ ] Database integration for user data
- [ ] Lunar calendar API integration
- [ ] Reminder notifications
- [ ] User settings and preferences
- [ ] Multi-language support

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file
for details.

This is a personal hobby project. Feel free to use, modify, and learn from the
code!

## 🤝 Contributing

This is primarily a personal project, but contributions, suggestions, and
feedback are welcome! Feel free to:

- Open an issue for bugs or feature requests
- Submit a Pull Request
- Fork the project and make it your own

---

Built with ❤️ using Astro, Tailwind CSS, DaisyUI, Hono and Vite+
