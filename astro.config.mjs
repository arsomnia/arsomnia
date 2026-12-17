// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://arsomnia.dev',
    base: '/',
    integrations: [
        // Lists every built page with its fr/en/es alternates. The dev-only styleguide and OG pages are never built.
        sitemap({
            i18n: {
                defaultLocale: 'fr',
                locales: { fr: 'fr-FR', en: 'en-GB', es: 'es-ES' },
            },
        }),
    ],
    i18n: {
        defaultLocale: 'fr',
        locales: ['fr', 'en', 'es'],
        routing: {
            prefixDefaultLocale: false
        }
    }
});
