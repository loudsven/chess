import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import importPlugin from 'eslint-plugin-import'
import prettier from 'eslint-config-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs.flat.recommended,
			reactRefresh.configs.vite,
			prettier,
		],
		settings: {
			react: {
				version: 'detect',
			},
		},
		plugins: {
			react,
			'simple-import-sort': simpleImportSort,
			import: importPlugin,
		},
		languageOptions: {
			globals: globals.browser,
		},
		rules: {
			'react/jsx-sort-props': [
				'error',
				{
					callbacksLast: true,
				},
			],
			'react/jsx-handler-names': [
				'error',
				{
					checkInlineFunction: true,
					checkLocalVariables: true,
				},
			],
			'simple-import-sort/imports': 'error',
			'simple-import-sort/exports': 'error',
			'import/first': 'error',
			'import/newline-after-import': 'error',
			'import/no-duplicates': 'error',
		},
	},
])
