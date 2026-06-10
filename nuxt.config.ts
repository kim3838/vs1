// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    app: {
        baseURL: "/",
        head: {
            link: [
                {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
                {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'use-credentials'},
                {rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Funnel+Sans:ital,wght@0,300..800;1,300..800&display=swap'},
            ],
        },
    },
    compatibilityDate: '2025-07-15',
    devtools: {
        enabled: true
    },
    css: [
        '@@/assets/css/tailwind.css',
        '@@/assets/css/main.css',
    ],
    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
    imports: {
        presets: [
            {
                from: 'lodash-es',
                imports: [
                    { name: 'find', as: '_find'},
                    { name: 'toLower', as: '_toLower'},
                ]
            }
        ]
    },
})
