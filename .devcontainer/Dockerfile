FROM mcr.microsoft.com/devcontainers/typescript-node:24-bookworm

# pnpm version comes from "packageManager" in package.json.
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable

# Language servers for Helix (launched in the container by container-lsp).
# TypeScript 7 native LSP; the project's own TypeScript stays at 5.9.
ARG TYPESCRIPT_VERSION=7.1.2
ARG ASTRO_LANGUAGE_SERVER_VERSION=2.17.5
ARG SVELTE_LANGUAGE_SERVER_VERSION=0.19.3
RUN npm install --global --no-audit --no-fund \
    "typescript@${TYPESCRIPT_VERSION}" \
    "@astrojs/language-server@${ASTRO_LANGUAGE_SERVER_VERSION}" \
    "svelte-language-server@${SVELTE_LANGUAGE_SERVER_VERSION}"
