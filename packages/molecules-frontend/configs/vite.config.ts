import {defineConfig} from '@virmator/frontend/configs/vite.config.base.js';
import {resolve} from 'node:path';

export default defineConfig(
    {
        forGitHubPages: false,
        packageDirPath: resolve(import.meta.dirname, '..'),
    },
    (baseConfig) => {
        return {
            ...baseConfig,
            build: {
                ...baseConfig.build,
                outDir: resolve(import.meta.dirname, '..', '..', '..', 'dist-pages', 'molecules'),
            },
            /** The EDU GitHub Pages build serves this app from a sub directory of the hub. */
            base: process.env.CI ? '/edu/molecules/' : baseConfig.base,
        };
    },
);
