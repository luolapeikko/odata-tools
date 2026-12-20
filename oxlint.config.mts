import {defineConfig} from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'warn',
	},
	options: {
		typeAware: true,
		typeCheck: true,
	},
	rules: {
		'restrict-template-expressions': ['warn', {allowNever: true}],
		'no-redundant-type-constituents': 'off',
	},
	overrides: [
		{
			files: ['**/*.test.ts', '**/*.test-d.ts'],
			rules: {
				'typescript/no-explicit-any': 'off',
				'no-useless-undefined': 'off',
				'no-inferrable-types': 'off',
				'unbound-method': 'off',
			},
		},
	],
});
