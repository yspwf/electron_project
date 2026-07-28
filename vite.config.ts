// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';


// export default defineConfig({
//     plugins:[
//         react()
//     ],
//     server: {
//         port: 3002
//     }
// })

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import electron from 'vite-plugin-electron';
// import renderer from 'vite-plugin-electron-renderer';
// import path from 'path';

// export default defineConfig({
//   plugins: [
//     // React 渲染进程
//     react(),
    
//     // Electron 主进程 + Preload
//     electron([
//       {
//         // 主进程
//         entry: 'electron/main.ts',
//         onstart(options) {
//           options.startup();
//         },
//         vite: {
//           build: {
//             sourcemap: true,
//             minify: false,
//             outDir: 'dist/electron-main',
//             rollupOptions: {
//               external: ['electron', 'node:*'],
//             },
//           },
//         },
//       },
//       {
//         // Preload 脚本
//         entry: 'electron/preload.ts',
//         onstart(options) {
//           options.reload();
//         },
//         vite: {
//           build: {
//             sourcemap: true,
//             minify: false,
//             outDir: 'dist/electron-preload',
//             lib: {
//               entry: 'electron/preload.ts',
//               formats: ['cjs'],
//               fileName: () => 'preload.js',
//             },
//             rollupOptions: {
//               external: ['electron'],
//             },
//           },
//         },
//       },
//     ]),
    
//     // 允许渲染进程使用 Node.js API（通过 Preload 暴露）
//     renderer(),
//   ],
  
//   root: path.resolve(__dirname, 'src'),
//   base: './',
  
//   build: {
//     outDir: path.resolve(__dirname, 'dist/renderer'),
//     emptyOutDir: true,
//   },
  
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, 'src'),
//       '@electron': path.resolve(__dirname, 'electron'),
//     },
//   },
// });


import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
import react from '@vitejs/plugin-react-swc';
import electron from 'vite-plugin-electron';
import renderer from 'vite-plugin-electron-renderer';
// import path from 'path';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    // react({
    //     jsxRuntime: "automatic", // 使用新的 JSX 转换（React 17+），无需显式导入 React
    // }),
    react(),
    electron([
      {
        entry: resolve(__dirname, 'electron/preload.ts'),
        onstart(options) {
          options.reload();
        },
        vite: {
          root: __dirname,
          build: {
            outDir: resolve(__dirname, 'dist/electron-preload'),
            lib: {
              entry: resolve(__dirname, 'electron/preload.ts'),
              formats: ['cjs'],
              fileName: () => 'preload.js',
            },
            rollupOptions: {
              external: ['electron'],
            },
          },
        },
      },
      {
        entry: resolve(__dirname, 'electron/main.ts'),
        onstart(options) {
          options.startup([
            // '--disable-gpu',
            // '--disable-gpu-compositing',
            // '--disable-features=VizDisplayCompositor',
            // '--in-process-gpu',
            '.',
            '--no-sandbox',
          ], {
            cwd: __dirname,
            env: {
              ...process.env,
              ELECTRON_RUN_AS_NODE: undefined,
            },
          });
        },
        vite: {
          root: __dirname,
          build: {
            outDir: resolve(__dirname, 'dist/electron-main'),
            rollupOptions: {
              external: ['electron', 'node:*'],
            },
          },
        },
      },
    ]),
    renderer(),
  ],
  root: resolve(__dirname, 'web'),
  base: './',
  
  build: {
    outDir: resolve(__dirname, 'dist/renderer'),
    emptyOutDir: true,
    sourcemap: true, // 生成 source map
    rolldownOptions: {
        output: {
            manualChunks(id) {
                if (id.includes('pages/')) {
                    const match = id.match(/pages\/([^/]+)/);
                    if (match) return `page-${match[1]}`;
                }

                if (id.includes('node_modules')) {
                    if (id.includes('react') || id.includes('react-dom')) {
                        return 'react-vendor'
                    }
                    if (id.includes('react-router-dom') || id.includes('@remix-run/router')) {
                        return 'router-vendor'
                    }
                    // 其他第三方
                    return 'vendor'
                }
            },
            // manualChunks: {
            //     'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            // }
        }
    },
    chunkSizeWarningLimit: 1000,
    target:'baseline-widely-available',
    cssCodeSplit:true,
    reportCompressedSize:true,
    assetsDir:'assets',
  },
    css:{
        modules:{
            localsConvention:'camelCaseOnly',
        },
    },
  // ✅ Vite 处理路径别名（替代 TS baseUrl/paths）
  resolve: {
    alias: {
      '@': resolve(__dirname, 'web'),
    //   '@components': resolve(__dirname, 'src/components'),
    //   '@shared': resolve(__dirname, 'src/shared'),
    },
  },
  server: {
    port: 3002
  }
});
