import baseVbetsch from '@vbetsch/config-jest/base';
import domVbetsch from '@vbetsch/config-jest/dom';
import strictVbetsch from '@vbetsch/config-jest/strict';
import nextJest from 'next/jest.js';

const globalCoverageThreshold = 90;

const createJestConfig = nextJest({
  dir: './',
});

/** @type {import('jest').Config} */
const customJestConfig = {
  ...baseVbetsch,
  ...domVbetsch,
  ...strictVbetsch,

  coverageThreshold: {
    global: {
      branches: globalCoverageThreshold,
      functions: globalCoverageThreshold,
      lines: globalCoverageThreshold,
      statements: globalCoverageThreshold,
    },
  },

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/projects/ui/components/$1',
    '^@dto/(.*)$': '<rootDir>/src/lib/dto/$1',
  },
};

export default createJestConfig(customJestConfig);
