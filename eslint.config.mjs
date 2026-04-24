import baseVbetsch from '@vbetsch/config-eslint/base';
import jsxVbetsch from '@vbetsch/config-eslint/jsx';
import namingVbetsch from '@vbetsch/config-eslint/naming';
import prettierVbetsch from '@vbetsch/config-eslint/prettier';
import strictVbetsch from '@vbetsch/config-eslint/strict';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...baseVbetsch,
  ...strictVbetsch,
  ...namingVbetsch,
  ...jsxVbetsch,
  ...prettierVbetsch,

  {
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  ...nextVitals,
  ...nextTs,

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),

  /* --- Overrides --- */
  // {
  //   settings: {
  //     'import/resolver': {
  //       typescript: {
  //         alwaysTryTypes: true,
  //         project: './tsconfig.json',
  //       },
  //     },
  //   },
  // }
]);

export default eslintConfig;
