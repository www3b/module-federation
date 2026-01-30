import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import webpack from "webpack";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export default {
  mode: "development",
  entry: path.resolve(__dirname, "src", "index.tsx"),
  devtool: "cheap-module-source-map",

  output: {
    publicPath: "auto",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },

  devServer: {
    port: 3001,
    historyApiFallback: true,
    hot: true,
    static: { directory: path.resolve(__dirname, "dist") },
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },

  resolve: { extensions: [".ts", ".tsx", ".js"] },

  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              ["@babel/preset-env", { targets: "defaults" }],
              ["@babel/preset-react", { runtime: "automatic" }],
              ["@babel/preset-typescript"],
            ],
          },
        },
      },
    ],
  },

  plugins: [
    new webpack.container.ModuleFederationPlugin({
      name: "home",
      filename: "homeEntry.js",
      remotes: {
        core: "core@http://localhost:3000/coreEntry.js",
      },
      exposes: {
        "./Home": "./src/components/Home",
      },
      shared: {
        react: { eager: true, singleton: true, requiredVersion: false },
        "react-dom": { eager: true, singleton: true, requiredVersion: false },
        "react-router": { eager: true, singleton: true, requiredVersion: false },
      },
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "public", "index.html"),
    }),
  ],
};
