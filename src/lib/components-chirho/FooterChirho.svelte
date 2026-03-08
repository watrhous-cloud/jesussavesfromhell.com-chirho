<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<script lang="ts">
	import { SITE_TITLE_CHIRHO, COPYRIGHT_YEAR_CHIRHO, CONTACT_EMAIL_CHIRHO } from '$lib/data-chirho/site-chirho';
</script>

<footer class="footer-chirho">
	<div class="footer-inner-chirho">
		<div class="footer-verse-chirho">
			<p class="verse-text-chirho">
				&#8220;For God so loved the world, that he gave his only begotten Son, that whosoever
				believeth in him should not perish, but have everlasting life.&#8221;
			</p>
			<p class="verse-ref-chirho">&mdash; John 3:16</p>
		</div>

		<div class="footer-divider-chirho">&#10013;</div>

		<div class="footer-bottom-chirho">
			<p>{SITE_TITLE_CHIRHO} &copy; {COPYRIGHT_YEAR_CHIRHO}</p>
			<p>
				<a href="mailto:{CONTACT_EMAIL_CHIRHO}" class="footer-link-chirho">{CONTACT_EMAIL_CHIRHO}</a>
			</p>
		</div>
	</div>
</footer>

<style>
	.footer-chirho {
		background: linear-gradient(135deg, var(--color-deep-purple-chirho), var(--color-midnight-chirho));
		color: var(--color-text-light-chirho);
		border-top: 3px solid var(--color-gold-chirho);
		padding: 3rem var(--spacing-chirho) 2rem;
		margin-top: 4rem;
	}

	.footer-inner-chirho {
		max-width: var(--max-width-chirho);
		margin: 0 auto;
		text-align: center;
	}

	.verse-text-chirho {
		font-family: var(--font-body-chirho);
		font-style: italic;
		font-size: 1.15rem;
		line-height: 1.8;
		color: var(--color-gold-light-chirho);
		max-width: 600px;
		margin: 0 auto;
	}

	.verse-ref-chirho {
		margin-top: 0.5rem;
		font-family: var(--font-heading-chirho);
		font-size: 0.9rem;
		color: var(--color-gold-chirho);
		letter-spacing: 0.1em;
	}

	.footer-divider-chirho {
		margin: 1.5rem 0;
		font-size: 1.2rem;
		color: var(--color-gold-dark-chirho);
		opacity: 0.6;
	}

	.footer-bottom-chirho {
		font-size: 0.9rem;
		color: rgba(232, 213, 183, 0.6);
		line-height: 1.8;
	}

	.footer-link-chirho {
		color: var(--color-gold-dark-chirho);
	}

	.footer-link-chirho:hover {
		color: var(--color-gold-light-chirho);
	}
</style>
