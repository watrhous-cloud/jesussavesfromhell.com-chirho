// For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16

export interface PostChirho {
	slugChirho: string;
	titleChirho: string;
	dateChirho: string;
	excerptChirho: string;
	authorChirho: string;
}

export const POSTS_CHIRHO: PostChirho[] = [
	{
		slugChirho: 'the-chocolate-soldier-chirho',
		titleChirho: 'The Chocolate Soldier',
		dateChirho: '2024-04-19',
		excerptChirho:
			'A stirring essay by C.T. Studd contrasting genuine Christian commitment with superficial religious practice. Heroism is the lost chord of modern Christianity.',
		authorChirho: 'C.T. Studd'
	}
];

export function getPostBySlugChirho(slugChirho: string): PostChirho | undefined {
	return POSTS_CHIRHO.find((postChirho) => postChirho.slugChirho === slugChirho);
}

export function formatDateChirho(dateStringChirho: string): string {
	const dateChirho = new Date(dateStringChirho);
	return dateChirho.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});
}
