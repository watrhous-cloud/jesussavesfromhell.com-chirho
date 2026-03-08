<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<script lang="ts">
	import { POSTS_CHIRHO, formatDateChirho } from '$lib/data-chirho/posts-chirho';
</script>

<svelte:head>
	<title>What Must I Do To Be Saved? - Jesus Saves From Hell</title>
	<meta name="description" content="Believe on the Lord Jesus Christ, and thou shalt be saved! The Gospel of salvation through faith in Jesus Christ." />
</svelte:head>

<!-- Hero Section -->
<section class="hero-chirho">
	<div class="hero-overlay-chirho"></div>
	<div class="hero-content-chirho">
		<div class="hero-cross-chirho">&#10013;</div>
		<h1 class="hero-title-chirho">What Must I Do To Be Saved?</h1>
		<p class="hero-subtitle-chirho">
			&#8220;Believe on the Lord Jesus Christ, and thou shalt be saved!&#8221;
		</p>
		<p class="hero-ref-chirho">Acts 16:30&#8211;31</p>
	</div>
</section>

<!-- Gospel Message -->
<section class="content-chirho">
	<div class="gospel-section-chirho">
		<div class="section-ornament-chirho">&#10058;</div>

		<p class="opening-chirho">
			Dear reader, you have been granted an opportunity by the grace of God to hear the Gospel
			of Jesus Christ. This is the most important message you will ever receive &mdash; it concerns
			where you will spend eternity.
		</p>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;Moreover, brethren, I declare unto you the gospel which I preached unto you,
				which also ye have received, and wherein ye stand; by which also ye are saved, if ye
				keep in memory what I preached unto you, unless ye have believed in vain. For I
				delivered unto you first of all that which I also received, how that <strong>Christ
				died for our sins according to the scriptures; and that he was buried, and that he
				rose again the third day according to the scriptures.</strong>&#8221;
			</p>
			<cite>&mdash; 1 Corinthians 15:1&#8211;4</cite>
		</blockquote>

		<h2 class="section-heading-chirho">Who is Jesus Christ?</h2>

		<p>
			Jesus Christ is <strong>Lord of all</strong> and <strong>God in the flesh</strong>. He is
			the eternal Word of God who became man to save us from our sins.
		</p>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;In the beginning was the Word, and the Word was with God, and the Word was God.
				&#8230; And the Word was made flesh, and dwelt among us, (and we beheld his glory, the
				glory as of the only begotten of the Father,) full of grace and truth.&#8221;
			</p>
			<cite>&mdash; John 1:1, 14</cite>
		</blockquote>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;And without controversy great is the mystery of godliness: God was manifest in
				the flesh, justified in the Spirit, seen of angels, preached unto the Gentiles,
				believed on in the world, received up into glory.&#8221;
			</p>
			<cite>&mdash; 1 Timothy 3:16</cite>
		</blockquote>

		<h2 class="section-heading-chirho">Salvation Through Faith</h2>

		<p>
			Salvation is not earned by works or human effort &mdash; it is a free gift received through
			faith in Jesus Christ alone. He shed His precious blood on the cross, died, was buried,
			and rose again on the third day so that you might have eternal life.
		</p>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;To him give all the prophets witness, that through his name whosoever believeth
				in him shall receive remission of sins.&#8221;
			</p>
			<cite>&mdash; Acts 10:43</cite>
		</blockquote>

		<div class="highlight-verse-chirho">
			<div class="highlight-cross-chirho">&#10013;</div>
			<blockquote>
				<p>
					&#8220;For God so loved the world, that he gave his only begotten Son, that
					whosoever believeth in him should not perish, but have everlasting life.&#8221;
				</p>
				<cite>&mdash; John 3:16</cite>
			</blockquote>
		</div>

		<h2 class="section-heading-chirho">How To Be Saved</h2>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in
				thine heart that God hath raised him from the dead, thou shalt be saved. For with the
				heart man believeth unto righteousness; and with the mouth confession is made unto
				salvation.&#8221;
			</p>
			<cite>&mdash; Romans 10:9&#8211;10</cite>
		</blockquote>

		<p>
			If you believe on the Lord Jesus Christ &mdash; that He is God, that He died for your sins, and
			that He rose again &mdash; you shall be saved. Call upon His name today. Do not harden your
			heart; today is the day of salvation.
		</p>

		<h2 class="section-heading-chirho">What Now?</h2>

		<p>
			Having believed on the Lord Jesus Christ, connect with a Bible-believing church. Be
			baptised in the name of the Father, and of the Son, and of the Holy Ghost, as the Lord
			commanded.
		</p>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;Go ye therefore, and teach all nations, baptizing them in the name of the
				Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things
				whatsoever I have commanded you: and, lo, I am with you always, even unto the end of
				the world.&#8221;
			</p>
			<cite>&mdash; Matthew 28:19&#8211;20</cite>
		</blockquote>

		<div class="section-ornament-chirho">&#10058;</div>
	</div>

	<!-- Recent Posts -->
	{#if POSTS_CHIRHO.length > 0}
		<section class="recent-posts-chirho">
			<h2 class="posts-heading-chirho">From the Blog</h2>
			<div class="posts-grid-chirho">
				{#each POSTS_CHIRHO as postChirho}
					<article class="post-card-chirho">
						<time class="post-date-chirho" datetime={postChirho.dateChirho}>
							{formatDateChirho(postChirho.dateChirho)}
						</time>
						<h3 class="post-title-chirho">
							<a href="/blog-chirho/{postChirho.slugChirho}">{postChirho.titleChirho}</a>
						</h3>
						<p class="post-excerpt-chirho">{postChirho.excerptChirho}</p>
						<a href="/blog-chirho/{postChirho.slugChirho}" class="read-more-chirho">
							Read More &rarr;
						</a>
					</article>
				{/each}
			</div>
		</section>
	{/if}
</section>

<style>
	.hero-chirho {
		position: relative;
		background: linear-gradient(135deg, var(--color-midnight-chirho) 0%, var(--color-deep-purple-chirho) 40%, var(--color-royal-purple-chirho) 70%, var(--color-crimson-chirho) 100%);
		padding: 6rem var(--spacing-chirho);
		text-align: center;
		overflow: hidden;
	}

	.hero-overlay-chirho {
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse at center, rgba(212, 168, 67, 0.08) 0%, transparent 70%);
	}

	.hero-content-chirho {
		position: relative;
		z-index: 1;
		max-width: var(--max-width-chirho);
		margin: 0 auto;
	}

	.hero-cross-chirho {
		font-size: 3rem;
		color: var(--color-gold-chirho);
		margin-bottom: 1.5rem;
		text-shadow: 0 0 30px rgba(212, 168, 67, 0.4);
	}

	.hero-title-chirho {
		font-family: var(--font-heading-chirho);
		font-size: clamp(2rem, 5vw, 3.2rem);
		font-weight: 900;
		color: var(--color-white-chirho);
		letter-spacing: 0.04em;
		margin-bottom: 1.5rem;
		text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
	}

	.hero-subtitle-chirho {
		font-family: var(--font-body-chirho);
		font-size: clamp(1.1rem, 2.5vw, 1.5rem);
		font-style: italic;
		color: var(--color-gold-light-chirho);
		max-width: 650px;
		margin: 0 auto 0.8rem;
		line-height: 1.6;
	}

	.hero-ref-chirho {
		font-family: var(--font-heading-chirho);
		font-size: 0.9rem;
		color: var(--color-gold-dark-chirho);
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}

	.content-chirho {
		max-width: var(--max-width-chirho);
		margin: 0 auto;
		padding: 3rem var(--spacing-chirho);
	}

	.gospel-section-chirho {
		background: var(--color-white-chirho);
		border-radius: 8px;
		padding: 3rem;
		box-shadow: 0 2px 20px rgba(0, 0, 0, 0.06);
		border: 1px solid rgba(212, 168, 67, 0.2);
	}

	.section-ornament-chirho {
		text-align: center;
		font-size: 1.3rem;
		color: var(--color-gold-chirho);
		margin: 2rem 0;
		opacity: 0.7;
	}

	.opening-chirho {
		font-size: 1.25rem;
		line-height: 1.9;
		text-align: center;
		color: var(--color-deep-purple-chirho);
		max-width: 650px;
		margin: 0 auto 2rem;
		font-weight: 500;
	}

	.section-heading-chirho {
		font-size: 1.6rem;
		color: var(--color-crimson-chirho);
		margin: 2.5rem 0 1rem;
		padding-bottom: 0.5rem;
		border-bottom: 2px solid rgba(212, 168, 67, 0.3);
	}

	.scripture-chirho {
		margin: 1.5rem 0;
		padding: 1.5rem 2rem;
		background: linear-gradient(135deg, rgba(26, 10, 46, 0.03), rgba(139, 26, 26, 0.03));
		border-left: 4px solid var(--color-gold-chirho);
		border-radius: 0 6px 6px 0;
	}

	.scripture-chirho p {
		font-style: italic;
		line-height: 1.9;
		color: var(--color-text-chirho);
	}

	.scripture-chirho cite {
		display: block;
		margin-top: 0.8rem;
		font-family: var(--font-heading-chirho);
		font-size: 0.85rem;
		color: var(--color-gold-dark-chirho);
		letter-spacing: 0.08em;
		font-style: normal;
	}

	.highlight-verse-chirho {
		margin: 2.5rem 0;
		padding: 2.5rem;
		background: linear-gradient(135deg, var(--color-deep-purple-chirho), var(--color-royal-purple-chirho));
		border-radius: 8px;
		text-align: center;
		box-shadow: 0 4px 25px rgba(26, 10, 46, 0.2);
	}

	.highlight-cross-chirho {
		font-size: 2rem;
		color: var(--color-gold-chirho);
		margin-bottom: 1rem;
		text-shadow: 0 0 20px rgba(212, 168, 67, 0.3);
	}

	.highlight-verse-chirho blockquote p {
		font-family: var(--font-body-chirho);
		font-size: 1.3rem;
		font-style: italic;
		color: var(--color-gold-light-chirho);
		line-height: 1.8;
		max-width: 550px;
		margin: 0 auto;
	}

	.highlight-verse-chirho cite {
		display: block;
		margin-top: 1rem;
		font-family: var(--font-heading-chirho);
		font-size: 0.9rem;
		color: var(--color-gold-chirho);
		letter-spacing: 0.12em;
		font-style: normal;
	}

	p {
		margin-bottom: 1rem;
	}

	/* Recent Posts */
	.recent-posts-chirho {
		margin-top: 4rem;
	}

	.posts-heading-chirho {
		font-size: 1.8rem;
		color: var(--color-deep-purple-chirho);
		text-align: center;
		margin-bottom: 2rem;
	}

	.posts-grid-chirho {
		display: grid;
		gap: 1.5rem;
	}

	.post-card-chirho {
		background: var(--color-white-chirho);
		border-radius: 8px;
		padding: 2rem;
		box-shadow: 0 2px 15px rgba(0, 0, 0, 0.06);
		border: 1px solid rgba(212, 168, 67, 0.15);
		transition: transform 0.3s ease, box-shadow 0.3s ease;
	}

	.post-card-chirho:hover {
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
		font-size: 1.4rem;
		margin: 0.5rem 0;
	}

	.post-title-chirho a {
		color: var(--color-deep-purple-chirho);
		text-decoration: none;
	}

	.post-title-chirho a:hover {
		color: var(--color-crimson-chirho);
	}

	.post-excerpt-chirho {
		color: #555;
		margin-bottom: 1rem;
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

	@media (max-width: 640px) {
		.hero-chirho {
			padding: 4rem var(--spacing-chirho);
		}

		.gospel-section-chirho {
			padding: 2rem 1.5rem;
		}

		.scripture-chirho {
			padding: 1rem 1.2rem;
		}

		.highlight-verse-chirho {
			padding: 1.8rem 1.5rem;
		}
	}
</style>
