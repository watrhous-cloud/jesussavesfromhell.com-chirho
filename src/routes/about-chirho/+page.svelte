<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<svelte:head>
	<title>About - Jesus Saves From Hell</title>
	<meta name="description" content="About Jesus Saves From Hell - A ministry dedicated to proclaiming the Gospel of Jesus Christ and calling sinners to repentance and faith." />
</svelte:head>

<section class="page-header-chirho">
	<h1 class="page-title-chirho">About</h1>
	<p class="page-subtitle-chirho">To God be the glory</p>
</section>

<section class="content-chirho">
	<div class="about-content-chirho">
		<div class="section-ornament-chirho">&#10013;</div>

		<h2 class="section-heading-chirho">Our Purpose</h2>

		<p>
			<strong>Jesus Saves From Hell</strong> exists for one purpose: to proclaim the Gospel of
			the Lord Jesus Christ to every creature. We believe the Bible is the infallible, inspired
			Word of God and the sole authority for faith and practice.
		</p>

		<p>
			The name of this ministry says it plainly: <em>Jesus saves from hell.</em> There is a
			literal hell prepared for the devil and his angels, and all who die without Christ shall
			perish in everlasting punishment. But God, being rich in mercy, sent His only begotten Son
			to bear the penalty that we deserved, so that everyone who believes on Him might not perish
			but have eternal life.
		</p>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;For the wages of sin is death; but the gift of God is eternal life through
				Jesus Christ our Lord.&#8221;
			</p>
			<cite>&mdash; Romans 6:23</cite>
		</blockquote>

		<h2 class="section-heading-chirho">What We Believe</h2>

		<ul class="beliefs-list-chirho">
			<li>
				<strong>The Bible</strong> &mdash; The Holy Scriptures of the Old and New Testaments
				are the inspired, inerrant, and authoritative Word of God.
			</li>
			<li>
				<strong>God</strong> &mdash; There is one God, eternally existing in three persons:
				Father, Son, and Holy Ghost.
			</li>
			<li>
				<strong>Jesus Christ</strong> &mdash; He is God manifest in the flesh, born of a
				virgin, who lived a sinless life, died for our sins, was buried, and rose again the
				third day. He ascended to heaven and will return in glory.
			</li>
			<li>
				<strong>Salvation</strong> &mdash; Salvation is by grace alone, through faith alone,
				in Christ alone. It is not of works, lest any man should boast.
			</li>
			<li>
				<strong>The Church</strong> &mdash; The body of Christ, composed of all believers,
				called to worship God, proclaim the Gospel, and make disciples of all nations.
			</li>
			<li>
				<strong>Eternity</strong> &mdash; There is a literal heaven and a literal hell. Those
				who believe on the Lord Jesus Christ shall have everlasting life; those who reject Him
				shall face everlasting punishment.
			</li>
		</ul>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;Jesus saith unto him, I am the way, the truth, and the life: no man cometh
				unto the Father, but by me.&#8221;
			</p>
			<cite>&mdash; John 14:6</cite>
		</blockquote>

		<div class="section-ornament-chirho">&#10013;</div>
	</div>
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

	.about-content-chirho {
		background: var(--color-white-chirho);
		border-radius: 8px;
		padding: 3rem;
		box-shadow: 0 2px 20px rgba(0, 0, 0, 0.06);
		border: 1px solid rgba(212, 168, 67, 0.2);
	}

	.section-ornament-chirho {
		text-align: center;
		font-size: 1.5rem;
		color: var(--color-gold-chirho);
		margin: 2rem 0;
		opacity: 0.7;
	}

	.section-heading-chirho {
		font-size: 1.6rem;
		color: var(--color-crimson-chirho);
		margin: 2rem 0 1rem;
		padding-bottom: 0.5rem;
		border-bottom: 2px solid rgba(212, 168, 67, 0.3);
	}

	p {
		margin-bottom: 1rem;
	}

	.beliefs-list-chirho {
		margin: 1rem 0 1.5rem 1.5rem;
		list-style: none;
	}

	.beliefs-list-chirho li {
		margin-bottom: 1rem;
		padding-left: 1.5rem;
		position: relative;
	}

	.beliefs-list-chirho li::before {
		content: '\2020';
		position: absolute;
		left: 0;
		color: var(--color-gold-chirho);
		font-weight: bold;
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

	@media (max-width: 640px) {
		.about-content-chirho {
			padding: 2rem 1.5rem;
		}
	}
</style>
