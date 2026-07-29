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


// import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';
// import react from '@vitejs/plugin-react-swc';
// import electron from 'vite-plugin-electron';
// import renderer from 'vite-plugin-electron-renderer';
// // import path from 'path';
// import { resolve } from 'node:path';
// import javascriptObfuscator from 'vite-plugin-javascript-obfuscator';

// const obfuscatorOptions = {
//   compact: true,
//   controlFlowFlattening: true,
//   controlFlowFlatteningThreshold: 0.75,
//   deadCodeInjection: true,
//   deadCodeInjectionThreshold: 0.4,
//   debugProtection: false,
//   disableConsoleOutput: true,
//   identifierNamesGenerator: 'hexadecimal',
//   rotateStringArray: true,
//   selfDefending: true,
//   stringArray: true,
//   stringArrayEncoding: ['rc4'],
//   stringArrayThreshold: 0.75,
//   transformObjectKeys: false,
//   unicodeEscapeSequence: false,
// };

// const obfuscatorPlugin = () => javascriptObfuscator({
//   apply: 'build',
//   options: obfuscatorOptions,
// } as any);

// export default defineConfig({
//   plugins: [
//     // react({
//     //     jsxRuntime: "automatic", // 使用新的 JSX 转换（React 17+），无需显式导入 React
//     // }),
//     react(),
//     electron([
//       {
//         entry: resolve(__dirname, 'electron/preload.ts'),
//         onstart(options) {
//           options.reload();
//         },
//         vite: {
//           root: __dirname,
//           plugins: [obfuscatorPlugin()],
//           build: {
//             outDir: resolve(__dirname, 'dist/electron-preload'),
//             lib: {
//               entry: resolve(__dirname, 'electron/preload.ts'),
//               formats: ['cjs'],
//               fileName: () => 'preload.js',
//             },
//             rollupOptions: {
//               external: ['electron'],
//             },
//           },
//         },
//       },
//       {
//         entry: resolve(__dirname, 'electron/main.ts'),
//         onstart(options) {
//           options.startup([
//             // '--disable-gpu',
//             // '--disable-gpu-compositing',
//             // '--disable-features=VizDisplayCompositor',
//             // '--in-process-gpu',
//             '.',
//             '--no-sandbox',
//           ], {
//             cwd: __dirname,
//             env: {
//               ...process.env,
//               ELECTRON_RUN_AS_NODE: undefined,
//             },
//           });
//         },
//         vite: {
//           root: __dirname,
//           plugins: [obfuscatorPlugin()],
//           build: {
//             outDir: resolve(__dirname, 'dist/electron-main'),
//             rollupOptions: {
//               external: ['electron', 'node:*'],
//             },
//           },
//         },
//       },
//     ]),
//     renderer(),
//     obfuscatorPlugin(),
//     /*
//     javascriptObfuscator({
//       // 高级混淆配置选项
//       compact: true,
//       controlFlowFlattening: true, // 控制流扁平化（大幅增加阅读难度）
//       controlFlowFlatteningThreshold: 0.75,
//       deadCodeInjection: true, // 注入死代码
//       deadCodeInjectionThreshold: 0.4,
//       debugProtection: false, // 调试保护（慎用，可能会阻止浏览器正常运行）
//       disableConsoleOutput: true, // 禁用 console
//       identifierNamesGenerator: 'hexadecimal', // 变量名改为 16 进制
//       rotateStringArray: true,
//       selfDefending: true, // 防止代码被格式化
//       stringArray: true, // 字符串阵列
//       stringArrayEncoding: ['rc4'], // 字符串加密 (可选 base64 或 rc4)
//       stringArrayThreshold: 0.75,
//       transformObjectKeys: true, // 对象键名转换
//       unicodeEscapeSequence: false
//     } as any)
//     */
//   ],
//   root: resolve(__dirname, 'web'),
//   base: './',
  
//   build: {
//     outDir: resolve(__dirname, 'dist/renderer'),
//     emptyOutDir: true,
//     // sourcemap: true, // 生成 source map
//     rolldownOptions: {
//         output: {
//             manualChunks(id) {
//                 if (id.includes('pages/')) {
//                     const match = id.match(/pages\/([^/]+)/);
//                     if (match) return `page-${match[1]}`;
//                 }

//                 if (id.includes('node_modules')) {
//                     if (id.includes('react') || id.includes('react-dom')) {
//                         return 'react-vendor'
//                     }
//                     if (id.includes('react-router-dom') || id.includes('@remix-run/router')) {
//                         return 'router-vendor'
//                     }
//                     // 其他第三方
//                     return 'vendor'
//                 }
//             },
//             // manualChunks: {
//             //     'vendor-react': ['react', 'react-dom', 'react-router-dom'],
//             // }
//         }
//     },
//     chunkSizeWarningLimit: 1000,
//     target:'baseline-widely-available',
//     cssCodeSplit:true,
//     reportCompressedSize:true,
//     assetsDir:'assets',
//     minify: 'terser', // 明确指定使用 terser
//     terserOptions: {
//       compress: {
//         // 删除 console.log (生产环境常用)
//         drop_console: true,
//         // 删除 debugger
//         drop_debugger: true,
//         // 移除无用代码
//         pure_funcs: ['console.log'], 
//       },
//       format: {
//         // 移除注释
//         comments: false,
//       },
//       // 使得 mangle (变量名混淆) 更彻底
//       mangle: {
//         safari10: true, 
//       }
//     } as any,
//   },
//     css:{
//         modules:{
//             localsConvention:'camelCaseOnly',
//         },
//     },
//   // ✅ Vite 处理路径别名（替代 TS baseUrl/paths）
//   resolve: {
//     alias: {
//       '@': resolve(__dirname, 'web'),
//     //   '@components': resolve(__dirname, 'src/components'),
//     //   '@shared': resolve(__dirname, 'src/shared'),
//     },
//   },
//   server: {
//     port: 3002
//   }
// });


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import electron from 'vite-plugin-electron';
import renderer from 'vite-plugin-electron-renderer';
import { resolve } from 'node:path';
import javascriptObfuscator from 'vite-plugin-javascript-obfuscator';

// 基础混淆配置
const baseObfuscatorOptions = {
  compact: true,
  controlFlowFlattening: true, // 主进程可以开高一点
  deadCodeInjection: true,
  stringArray: true,
  stringArrayEncoding: ['rc4'], // 🔴 RC4 会让代码体积变大，解密消耗 CPU
  selfDefending: true,
  stringArrayThreshold: 0.75,
  transformObjectKeys: true, // 对象键名转换
  unicodeEscapeSequence: false
};

const createObfuscatorPlugin = () => javascriptObfuscator({
  ...baseObfuscatorOptions,
  apply: 'build',
} as any);

export default defineConfig({
  plugins: [
    react(),
    electron([
      {
        // Preload 配置
        entry: resolve(__dirname, 'electron/preload.ts'),
        onstart(options) { options.reload(); },
        vite: {
          root: __dirname,
          plugins: [createObfuscatorPlugin()], // ✅ 混淆 Preload
          build: {
            outDir: resolve(__dirname, 'dist/electron-preload'),
            lib: {
              entry: resolve(__dirname, 'electron/preload.ts'),
              formats: ['cjs'],
              fileName: () => 'preload.js',
            },
            rollupOptions: { external: ['electron'] },
          },
        },
      },
      {
        // Main 配置
        entry: resolve(__dirname, 'electron/main.ts'),
        onstart(options) {
          options.startup(['.', '--no-sandbox'], {
            cwd: __dirname,
            env: { ...process.env, ELECTRON_RUN_AS_NODE: undefined },
          });
        },
        vite: {
          root: __dirname,
          plugins: [createObfuscatorPlugin()], // ✅ 混淆主进程
          build: {
            outDir: resolve(__dirname, 'dist/electron-main'),
            rollupOptions: { external: ['electron', 'node:*'] },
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
    minify: 'terser', // ✅ 渲染进程只使用 Terser 压缩
    terserOptions: {
      // compress: { drop_console: true, drop_debugger: true },
      format: { comments: false },
    } as any,
    chunkSizeWarningLimit: 1000,
    // ... 你的 chunk 分割配置保持不变
    rolldownOptions: {
        output: {
            manualChunks(id) {
                if (id.includes('pages/')) {
                    const match = id.match(/pages\/([^/]+)/);
                    if (match) return `page-${match[1]}`;
                }
                if (id.includes('node_modules')) {
                    if (id.includes('react') || id.includes('react-dom')) return 'react-vendor';
                    if (id.includes('react-router-dom') || id.includes('@remix-run/router')) return 'router-vendor';
                    return 'vendor';
                }
            },
        }
    },
  },
  
  css: {
    modules: { localsConvention: 'camelCaseOnly' },
  },
  resolve: {
    alias: { '@': resolve(__dirname, 'web') },
  },
  server: { port: 3002 }
});
