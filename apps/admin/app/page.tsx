import { Button } from '@repo/ui'

export default function AdminHome() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-24">
			<div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
				<h1 className="text-4xl font-bold text-center mb-8 text-red-600">
					Admin Dashboard
				</h1>
				<p className="text-center mb-8 text-gray-600">
					관리자 전용 대시보드
				</p>
				<div className="flex justify-center gap-4">
					<Button variant="primary">
						사용자 관리
					</Button>
					<Button variant="secondary">
						설정
					</Button>
				</div>
			</div>
		</main>
	)
}
