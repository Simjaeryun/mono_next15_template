export const cn = (...classes: (string | undefined | null | false)[]): string => {
	return classes.filter(Boolean).join(' ')
}

export const formatDate = (date: Date | string): string => {
	const d = new Date(date)
	return d.toLocaleDateString('ko-KR', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	})
}

export const sleep = (ms: number): Promise<void> => {
	return new Promise(resolve => setTimeout(resolve, ms))
}
