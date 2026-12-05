
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Allow Metro to bundle WebAssembly files.
if (!config.resolver.assetExts.includes('wasm')) {
    config.resolver.assetExts.push('wasm');
}

// Required headers for SQLite Web and SharedArrayBuffer.
const previousMiddleware = config.server.enhanceMiddleware;

config.server.enhanceMiddleware = (middleware, server) => {
    const enhancedMiddleware = previousMiddleware
        ? previousMiddleware(middleware, server)
        : middleware;

    return (req, res, next) => {
        res.setHeader(
            'Cross-Origin-Embedder-Policy',
            'credentialless'
        );

        res.setHeader(
            'Cross-Origin-Opener-Policy',
            'same-origin'
        );

        return enhancedMiddleware(req, res, next);
    };
};

module.exports = config;
