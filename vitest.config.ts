import { defineConfig } from 'vitest/config';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';

/* ========================================================================== */

export default defineConfig({
	plugins: [{
		name: 'typescript-js-imports',
		resolveId(source, importer) {
			const aliasMatch = /^@helpers\/(.+)\.js$/.exec(source);

			if (aliasMatch) return resolve(process.cwd(), 'helpers', `${aliasMatch[1]}.ts`);

			if (!importer || !source.endsWith('.js') || !source.startsWith('.')) return null;

			const target = resolve(dirname(importer), source.slice(0, -3));

			return existsSync(`${target}.ts`) ? `${target}.ts` : null;
		}
	}],
	test: {
		alias: {
			'@utils': '/utils',
		},
		include: ['**/*.test.ts']
	}
});
