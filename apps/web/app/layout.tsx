import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
	title: 'Web App',
	description: 'Next.js 15 Web Application',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="ko">
			<body>{children}</body>
		</html>
	)
}
