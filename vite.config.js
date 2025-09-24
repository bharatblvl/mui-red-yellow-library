import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig(({ command }) => {
  if (command === 'serve') {
    // Config for development server (`npm run dev`)
    return {
      plugins: [react()],
    };
  } else {
    // Config for production build (`npm run build`)
    return {
      build: {
        lib: {
          entry: resolve(__dirname, 'src/index.js'),
          name: 'MUIRedYellowLibrary',
          fileName: (format) => `mui-red-yellow-library.${format}.js`,
        },
        rollupOptions: {
          external: ['react', 'react-dom', '@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
          output: {
            globals: {
              react: 'React',
              'react-dom': 'ReactDOM',
              '@mui/material': 'MaterialUI',
              '@mui/icons-material': 'MaterialUIIcons',
              '@emotion/react': 'emotionReact',
              '@emotion/styled': 'emotionStyled',
            },
          },
        }
      }
    };
  }
});