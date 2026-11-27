import {log} from '@augment-vir/common';
import {createHubViteConfig} from 'hub-vir';
import {mkdtemp, rm} from 'node:fs/promises';
import {createServer as createHttpServer} from 'node:http';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {createServer as createViteServer, mergeConfig} from 'vite';

/**
 * Serves the hub and every app from one origin with the same `/edu/` paths as the deployed site, so
 * the hub's relative app links work. The `hub-vir --dev` server alone only serves the hub page.
 */

const packagesDirPath = resolve(import.meta.dirname, '..', '..');
const hubRootDirPath = await mkdtemp(join(tmpdir(), 'edu-hub-'));
const httpServer = createHttpServer();
const devServerOptions = {
    middlewareMode: true,
    /** Vite tells each server's live reload socket apart by its base path. */
    hmr: {
        server: httpServer,
    },
};

const hubServer = await createViteServer(
    mergeConfig(
        await createHubViteConfig({
            configPath: join(import.meta.dirname, 'hub.config.ts'),
            rootDir: hubRootDirPath,
        }),
        {
            configFile: false,
            server: devServerOptions,
        },
    ),
);

const appServers = await Promise.all(
    [
        'cosmos',
        'molecules',
    ].map(async (appName) => {
        return {
            pathPrefix: `/edu/${appName}`,
            server: await createViteServer({
                configFile: join(
                    packagesDirPath,
                    `${appName}-frontend`,
                    'configs',
                    'vite.config.ts',
                ),
                base: `/edu/${appName}/`,
                server: devServerOptions,
            }),
        };
    }),
);

httpServer.on('request', (request, response) => {
    const url = request.url || '/';

    if (url === '/' || url === '/edu') {
        response.writeHead(302, {
            location: '/edu/',
        });
        response.end();
        return;
    }

    const appServer = appServers.find((app) => {
        return url === app.pathPrefix || url.startsWith(`${app.pathPrefix}/`);
    });

    if (appServer) {
        appServer.server.middlewares(request, response);
        return;
    }

    /** The hub serves its page from `/` but its own dev files (like `/@vite/client`) from the root. */
    request.url = url.startsWith('/edu/') ? url.slice('/edu'.length) : url;
    hubServer.middlewares(request, response);
});

/** Recursive, so the return type can't be inferred. */
async function listen(port: number): Promise<number> {
    try {
        return await new Promise<number>((resolvePromise, rejectPromise) => {
            httpServer.once('error', rejectPromise);
            httpServer.listen(port, () => {
                httpServer.off('error', rejectPromise);
                resolvePromise(port);
            });
        });
    } catch (error) {
        if (error instanceof Error && 'code' in error && error.code === 'EADDRINUSE') {
            return await listen(port + 1);
        }
        throw error;
    }
}

const port = await listen(5173);

process.once('SIGINT', async () => {
    await Promise.all([
        hubServer.close(),
        ...appServers.map((app) => app.server.close()),
        rm(hubRootDirPath, {
            recursive: true,
            force: true,
        }),
    ]);
    process.exit();
});

log.success(`EDU dev server: http://localhost:${port}/edu/`);
