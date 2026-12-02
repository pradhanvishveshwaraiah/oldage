import { defineConfig } from 'vite';

export default defineConfig({
  base: '/oldage/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        'coming-soon': 'coming-soon.html',
      },
    },
  },
});
