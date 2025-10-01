/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {
		turbo: {
			rules: {
				'*.css': {
					loaders: ['@tailwindcss/vite'],
					as: '*.css',
				},
			},
		},
	},
	transpilePackages: ['@repo/ui', '@repo/utils'],
}

module.exports = nextConfig
