
  import { defineConfig } from 'vite';
  import react from '@vitejs/plugin-react-swc';
  import path from 'path';

  export default defineConfig({
    plugins: [react()],
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
      alias: {
        'vaul@1.1.2': 'vaul',
        'sonner@2.0.3': 'sonner',
        'recharts@2.15.2': 'recharts',
        'react-hook-form@7.55.0': 'react-hook-form',
        'figma:asset/bed9492bd04f3e873af6530d20cba91f5422f80b.png': path.resolve(__dirname, './src/assets/bed9492bd04f3e873af6530d20cba91f5422f80b.png'),
        'figma:asset/4e59d674c3b29c8a3cfeae4a541851721abe79bd.png': path.resolve(__dirname, './src/assets/4e59d674c3b29c8a3cfeae4a541851721abe79bd.png'),
        'class-variance-authority@0.7.1': 'class-variance-authority',
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      target: 'esnext',
      outDir: 'build',
    },
    server: {
      port: 3000,
      open: true,
    },
  });