import { defineConfig, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
// import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
	plugins: [
		react(),
		// sitemap({
		// 	hostname: 'website link',
		// 	exclude: ['routes to exclude'],
		// 	robots: [
		// 		{ userAgent: '*', allow: '/' },
		// 		{ userAgent: '*', disallow: 'routes to disallow crawling' },
		// 	],
		// }),
	],
	server: {
		host: '0.0.0.0',
	},
	test: { environment: 'jsdom', globals: true, setupFiles: './tests/setup.js' },
} as UserConfig);
