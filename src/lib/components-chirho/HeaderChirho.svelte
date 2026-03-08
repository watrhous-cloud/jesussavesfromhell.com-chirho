<!-- For God so loved the world that he gave his only begotten Son, that whoever believes in him should not perish but have eternal life. - John 3:16 -->
<script lang="ts">
	import { page } from '$app/state';
	import { NAV_ITEMS_CHIRHO, SITE_TITLE_CHIRHO } from '$lib/data-chirho/site-chirho';

	let menuOpenChirho = $state(false);

	function toggleMenuChirho() {
		menuOpenChirho = !menuOpenChirho;
	}
</script>

<header class="header-chirho">
	<div class="header-inner-chirho">
		<a href="/" class="logo-chirho" aria-label="Home - {SITE_TITLE_CHIRHO}">
			<span class="logo-cross-chirho">&#10013;</span>
			<span class="logo-text-chirho">{SITE_TITLE_CHIRHO}</span>
		</a>

		<button
			class="menu-toggle-chirho"
			onclick={toggleMenuChirho}
			aria-expanded={menuOpenChirho}
			aria-controls="nav-chirho"
			aria-label="Toggle navigation menu"
		>
			<span class="hamburger-chirho" class:open-chirho={menuOpenChirho}></span>
		</button>

		<nav id="nav-chirho" class="nav-chirho" class:open-chirho={menuOpenChirho} aria-label="Main navigation">
			<ul class="nav-list-chirho">
				{#each NAV_ITEMS_CHIRHO as itemChirho}
					<li>
						<a
							href={itemChirho.hrefChirho}
							class="nav-link-chirho"
							class:active-chirho={page.url.pathname === itemChirho.hrefChirho}
							onclick={() => (menuOpenChirho = false)}
						>
							{itemChirho.labelChirho}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	.header-chirho {
		background: linear-gradient(135deg, var(--color-deep-purple-chirho), var(--color-royal-purple-chirho));
		border-bottom: 3px solid var(--color-gold-chirho);
		position: sticky;
		top: 0;
		z-index: 100;
		box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
	}

	.header-inner-chirho {
		max-width: var(--max-width-chirho);
		margin: 0 auto;
		padding: 0.8rem var(--spacing-chirho);
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.logo-chirho {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--color-gold-chirho);
		font-family: var(--font-heading-chirho);
		font-size: 1.2rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-decoration: none;
	}

	.logo-chirho:hover {
		color: var(--color-gold-light-chirho);
	}

	.logo-cross-chirho {
		font-size: 1.6rem;
		line-height: 1;
	}

	.nav-list-chirho {
		list-style: none;
		display: flex;
		gap: 0.3rem;
	}

	.nav-link-chirho {
		display: block;
		padding: 0.5rem 1rem;
		color: var(--color-text-light-chirho);
		font-family: var(--font-heading-chirho);
		font-size: 0.85rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		text-decoration: none;
		border-radius: 4px;
		transition: all 0.3s ease;
	}

	.nav-link-chirho:hover,
	.nav-link-chirho.active-chirho {
		color: var(--color-gold-chirho);
		background: rgba(212, 168, 67, 0.1);
	}

	.menu-toggle-chirho {
		display: none;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0.5rem;
	}

	.hamburger-chirho {
		display: block;
		width: 24px;
		height: 2px;
		background: var(--color-gold-chirho);
		position: relative;
		transition: background 0.3s ease;
	}

	.hamburger-chirho::before,
	.hamburger-chirho::after {
		content: '';
		position: absolute;
		width: 24px;
		height: 2px;
		background: var(--color-gold-chirho);
		transition: transform 0.3s ease;
	}

	.hamburger-chirho::before {
		top: -7px;
	}

	.hamburger-chirho::after {
		top: 7px;
	}

	.hamburger-chirho.open-chirho {
		background: transparent;
	}

	.hamburger-chirho.open-chirho::before {
		transform: translateY(7px) rotate(45deg);
	}

	.hamburger-chirho.open-chirho::after {
		transform: translateY(-7px) rotate(-45deg);
	}

	@media (max-width: 640px) {
		.menu-toggle-chirho {
			display: block;
		}

		.nav-chirho {
			display: none;
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			background: var(--color-deep-purple-chirho);
			border-bottom: 3px solid var(--color-gold-chirho);
			padding: 1rem;
		}

		.nav-chirho.open-chirho {
			display: block;
		}

		.nav-list-chirho {
			flex-direction: column;
			gap: 0;
		}

		.nav-link-chirho {
			padding: 0.8rem 1rem;
			border-bottom: 1px solid rgba(212, 168, 67, 0.15);
		}

		.logo-text-chirho {
			font-size: 0.95rem;
		}
	}
</style>
