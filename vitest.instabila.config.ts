import { defineConfig } from 'vitest/config';

// Testerna i tests/instabila står i karantän. Orsak, ansvarig och datum står i docs/karantan.md.
export default defineConfig({
  test: {
    include: ['tests/instabila/**/*.test.ts'],
  },
});
