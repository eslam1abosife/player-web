import HtmlWebpackPlugin from "html-webpack-plugin";
// import FileManagerPlugin from "filemanager-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import webpack from "webpack";
import path from "node:path";
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export default {
  entry: {
    app: "./index.js",
  },
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx",'.scss'],
    // alias: {
    //   "@": path.resolve(__dirname, "assets"),
    // }
  },
  output: {
    path: path.resolve("./dist"), 
    filename: "[name].js", 
    library: "MyLibrary",
    clean: true,
    libraryTarget: "umd", 
  },
  devtool: "source-map",
  optimization: {
    runtimeChunk: {
      name: "runtime",
    },
    splitChunks: {
      chunks: "async",
      minSize: 20000,
      minRemainingSize: 0,
      minChunks: 1,
      maxAsyncRequests: 30,
      maxInitialRequests: 30,
      enforceSizeThreshold: 50000,
      cacheGroups: {
        defaultVendors: {
          test: /[\\/]node_modules[\\/]/,
          priority: -10,
          reuseExistingChunk: true,
        },
        default: {
          minChunks: 2,
          priority: -20,
          reuseExistingChunk: true,
        },
      },
    },
  },
  devServer: {
    hot: true,
    open: true,
    historyApiFallback: {
      index: "test.html",
    },
    static: [
      path.join(__dirname, "public"),
      // {
      //   directory: path.join(__dirname, "assets"),
      //   publicPath: "/assets/",
      // },
    ],
  },
  module: {
    rules: [
      {
        test: /\.(riot|riot.html)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: "@riotjs/webpack-loader",
            options: {
              hot: true,
              style: "scss" 
            },
          },
        ],
      }, 
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
      {
        test: /\.json$/,
        use: "json-loader",
        type: "javascript/auto",
      },
      {
        test: /\.fbx$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
              outputPath: "files3D/",
            },
          },
        ],
      },
      {
        test: /\.glb$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
              outputPath: "files3D/",
            },
          },
        ],
      },
      {
        test: /\.(mp3|wav)$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
              outputPath: "audio/",
            },
          },
        ],
      },
      {
        test: /\.scss$/,
        use: ["style-loader", "css-loader", "sass-loader"] 
      },
      {
        test: /\.(jpg|jpeg|png|svg|gif)$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[hash].[ext]',
              outputPath: 'images/',
            },
          },
        ],
      },
    ],
  },
  plugins: [ 
    new webpack.HotModuleReplacementPlugin(),
    new MiniCssExtractPlugin(),
    // new FileManagerPlugin({
    //   events: {
    //     onEnd: {
    //       copy: [{ source: "assets", destination: "dist/assets/" }],
    //     },
    //   },
    // }),
    new webpack.DefinePlugin({
      'process.env.API_URL': JSON.stringify('https://api.tamkin.app/v1/api')
    }),
    new HtmlWebpackPlugin({
      template: "test.html",
    }),   
  ],
};

