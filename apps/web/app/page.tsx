import { Button } from '@repo/ui'

export default function Home() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-24">
			<div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
				<h1 className="text-4xl font-bold text-center mb-8">
					Next.js 15 + Tailwind v4
				</h1>
				<p className="text-center mb-8 text-gray-600">
					모노레포 구조로 구성된 웹 애플리케이션
				</p>
				<div className="flex justify-center">
					<Button variant="primary">
						시작하기
					</Button>
				</div>
			</div>
		</main>
	)
}
