// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://azuredblue.github.io',
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Google Sans Flex',
			cssVariable: '--font',
			weights: ['400 700'],
			styles: ['normal'],
			subsets: ['latin'],
		},
	],
});
