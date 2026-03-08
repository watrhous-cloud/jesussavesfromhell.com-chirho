<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<script lang="ts">
	import { POSTS_CHIRHO, formatDateChirho } from '$lib/data-chirho/posts-chirho';
</script>

<svelte:head>
	<title>Blog - Jesus Saves From Hell</title>
	<meta name="description" content="Articles and writings on the Christian faith, the Gospel of Jesus Christ, and following Him wholeheartedly." />
</svelte:head>

<section class="page-header-chirho">
	<h1 class="page-title-chirho">Blog</h1>
	<p class="page-subtitle-chirho">Writings on the faith once delivered to the saints</p>
</section>

<section class="content-chirho">
	{#if POSTS_CHIRHO.length === 0}
		<p class="empty-chirho">No posts yet. Check back soon.</p>
	{:else}
		<div class="posts-list-chirho">
			{#each POSTS_CHIRHO as postChirho}
				<article class="post-item-chirho">
					<time class="post-date-chirho" datetime={postChirho.dateChirho}>
						{formatDateChirho(postChirho.dateChirho)}
					</time>
					<h2 class="post-title-chirho">
						<a href="/blog-chirho/{postChirho.slugChirho}">{postChirho.titleChirho}</a>
					</h2>
					<p class="post-author-chirho">by {postChirho.authorChirho}</p>
					<p class="post-excerpt-chirho">{postChirho.excerptChirho}</p>
					<a href="/blog-chirho/{postChirho.slugChirho}" class="read-more-chirho">
						Continue Reading &rarr;
					</a>
				</article>
			{/each}
		</div>
	{/if}
</section>

<style>
	.page-header-chirho {
		background: linear-gradient(135deg, var(--color-deep-purple-chirho), var(--color-royal-purple-chirho));
		padding: 4rem var(--spacing-chirho);
		text-align: center;
		border-bottom: 3px solid var(--color-gold-chirho);
	}

	.page-title-chirho {
		font-size: 2.5rem;
		color: var(--color-white-chirho);
		letter-spacing: 0.08em;
	}

	.page-subtitle-chirho {
		font-family: var(--font-body-chirho);
		font-style: italic;
		font-size: 1.15rem;
		color: var(--color-gold-light-chirho);
		margin-top: 0.5rem;
	}

	.content-chirho {
		max-width: var(--max-width-chirho);
		margin: 0 auto;
		padding: 3rem var(--spacing-chirho);
	}

	.posts-list-chirho {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.post-item-chirho {
		background: var(--color-white-chirho);
		border-radius: 8px;
		padding: 2.5rem;
		box-shadow: 0 2px 15px rgba(0, 0, 0, 0.06);
		border: 1px solid rgba(212, 168, 67, 0.15);
		transition: transform 0.3s ease, box-shadow 0.3s ease;
	}

	.post-item-chirho:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 25px rgba(0, 0, 0, 0.1);
	}

	.post-date-chirho {
		font-family: var(--font-heading-chirho);
		font-size: 0.8rem;
		color: var(--color-gold-dark-chirho);
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.post-title-chirho {
		font-size: 1.6rem;
		margin: 0.5rem 0;
	}

	.post-title-chirho a {
		color: var(--color-deep-purple-chirho);
		text-decoration: none;
	}

	.post-title-chirho a:hover {
		color: var(--color-crimson-chirho);
	}

	.post-author-chirho {
		font-family: var(--font-heading-chirho);
		font-size: 0.85rem;
		color: var(--color-gold-dark-chirho);
		letter-spacing: 0.05em;
		margin-bottom: 0.8rem;
	}

	.post-excerpt-chirho {
		color: #555;
		line-height: 1.8;
		margin-bottom: 1.2rem;
	}

	.read-more-chirho {
		font-family: var(--font-heading-chirho);
		font-size: 0.85rem;
		color: var(--color-crimson-chirho);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		font-weight: 600;
	}

	.read-more-chirho:hover {
		color: var(--color-gold-dark-chirho);
	}

	.empty-chirho {
		text-align: center;
		color: #888;
		font-style: italic;
		padding: 3rem;
	}
</style>
