import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { merge } from 'webpack-merge';
import nodeExternals from 'webpack-node-externals';
import 'webpack-dev-server';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const commonConfig: webpack.Configuration = {
  mode: 'development',
  devtool: 'inline-source-map',
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.json'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: {
          loader: 'esbuild-loader',
          options: {
            loader: 'ts',
            target: 'es2022',
          },
        },
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpe?g|gif|svg|woff2?|ttf|eot)$/,
        type: 'asset/resource',
      },
    ],
  },
};

const rendererConfig: webpack.Configuration = merge(commonConfig, {
  name: 'renderer',
  target: 'web',
  entry: './web/render.ts',
  output: {
    filename: 'render.js',
    path: path.resolve(__dirname, 'dist'),
    globalObject: 'globalThis',
  },
  plugins: [
    new HtmlWebpackPlugin({
      inject: 'body',
      scriptLoading: 'defer',
      minify: false,
      filename: 'index.html',
      template: path.join(__dirname, './web/index.html'),
    }),
  ],
  devtool: 'inline-source-map',
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 8080,
  },
});

const mainConfig: webpack.Configuration = merge(commonConfig, {
  name: 'main',
  target: 'electron-main',
  entry: {
    main: './electron/main.ts',
    preload: './electron/preload.ts',
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
  },
  externals: [
    nodeExternals(),
    { electron: 'commonjs electron' },
  ],
    plugins: [  
        new webpack.EnvironmentPlugin({  
            NODE_ENV: 'production', // 默认值
            // NODE_ENV: 'development' // 可以在运行时通过环境变量覆盖
        })  
    ],
  node: {
    __dirname: false,
    __filename: false,
  },
});

export default [rendererConfig, mainConfig];
