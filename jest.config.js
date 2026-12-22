module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  resetMocks: true,
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    '^lightweight-charts$': '<rootDir>/src/__mocks__/lightweight-charts.ts',
  },
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/index.tsx', '!src/**/*.d.ts'],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
};
