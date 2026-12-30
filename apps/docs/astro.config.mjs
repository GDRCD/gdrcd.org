// @ts-check
import site from '@jaamd/site'
import { defineConfig, fontProviders } from 'astro/config'

export default defineConfig({
    site: 'https://docs.gdrcd.org',
    fonts: [
        // Con le variabili dei font di JAAMD, questi ne prendono il posto e gli originali restano fuori dalla build.
        {
            provider: fontProviders.google(),
            name: 'DM Sans',
            cssVariable: '--font-inter',
            weights: [400, 500, 700],
            styles: ['normal', 'italic'],
            subsets: ['latin'],
            fallbacks: ['Helvetica', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            // La dimensione ottica: titoli e testo hanno ciascuno il proprio disegno.
            options: { experimental: { variableAxis: { opsz: [['9', '40']] } } },
        },
        {
            provider: fontProviders.google(),
            name: 'JetBrains Mono',
            cssVariable: '--font-merriweather',
            weights: [400, 600],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['ui-monospace', 'monospace'],
        },
    ],
    integrations: [
        site({
            title: 'GDRCD',
            lang: 'it',
            logo: '/brand/gdrcd-wordmark.png',

            social: { github: 'https://github.com/GDRCD/GDRCD' },

            theme: { light: 'vitesse-light', dark: 'vitesse-dark' },

            docs: {},
        }),
    ],
})
