import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'i.imgur.com',
            },
        ],
    },
    turbopack: {
        rules: {
            '*.{glsl,vs,fs,vert,frag}': {
                loaders: ['raw-loader', 'glslify', 'glslify-loader'],
                as: '*.js', // Treats the imported file as a JS string
            },
        },
    },
};

export default nextConfig;
