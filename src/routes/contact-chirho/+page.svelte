<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<script lang="ts">
	import { CONTACT_EMAIL_CHIRHO } from '$lib/data-chirho/site-chirho';
</script>

<svelte:head>
	<title>Contact - Jesus Saves From Hell</title>
	<meta name="description" content="Contact Jesus Saves From Hell - Reach out to us with questions about the Gospel, faith in Jesus Christ, or anything else." />
</svelte:head>

<section class="page-header-chirho">
	<h1 class="page-title-chirho">Contact</h1>
	<p class="page-subtitle-chirho">We would love to hear from you</p>
</section>

<section class="content-chirho">
	<div class="contact-content-chirho">
		<div class="section-ornament-chirho">&#10013;</div>

		<p class="intro-chirho">
			If you have questions about the Gospel, about salvation through Jesus Christ, or simply
			wish to get in touch, please reach out. We are here to help point you to the Saviour.
		</p>

		<div class="contact-card-chirho">
			<h2 class="contact-heading-chirho">Email</h2>
			<a href="mailto:{CONTACT_EMAIL_CHIRHO}" class="email-link-chirho">{CONTACT_EMAIL_CHIRHO}</a>
		</div>

		<blockquote class="scripture-chirho">
			<p>
				&#8220;Come unto me, all ye that labour and are heavy laden, and I will give you
				rest.&#8221;
			</p>
			<cite>&mdash; Matthew 11:28</cite>
		</blockquote>

		<p class="closing-chirho">
			The Lord Jesus Christ invites all who are weary and burdened to come to Him. No matter who
			you are or what you have done, the arms of Christ are open wide.
		</p>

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

	.contact-content-chirho {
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

	.intro-chirho {
		font-size: 1.15rem;
		text-align: center;
		line-height: 1.9;
		max-width: 600px;
		margin: 0 auto 2rem;
		color: var(--color-deep-purple-chirho);
	}

	.contact-card-chirho {
		text-align: center;
		padding: 2.5rem;
		background: linear-gradient(135deg, var(--color-deep-purple-chirho), var(--color-royal-purple-chirho));
		border-radius: 8px;
		margin: 2rem 0;
	}

	.contact-heading-chirho {
		font-size: 1rem;
		color: var(--color-gold-dark-chirho);
		letter-spacing: 0.15em;
		text-transform: uppercase;
		margin-bottom: 0.8rem;
	}

	.email-link-chirho {
		font-family: var(--font-heading-chirho);
		font-size: 1.4rem;
		color: var(--color-gold-light-chirho);
		letter-spacing: 0.05em;
	}

	.email-link-chirho:hover {
		color: var(--color-white-chirho);
	}

	.scripture-chirho {
		margin: 2rem 0;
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

	.closing-chirho {
		text-align: center;
		font-size: 1.1rem;
		line-height: 1.8;
		color: var(--color-text-chirho);
	}

	@media (max-width: 640px) {
		.contact-content-chirho {
			padding: 2rem 1.5rem;
		}
	}
</style>
