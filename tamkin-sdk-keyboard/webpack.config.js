import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import webpack from "webpack";
import path from "node:path";

export default {
  entry: {
    app: "./index.js",
  },
    resolve: {
      extensions: [".js", ".jsx", ".ts", ".tsx",'.scss'],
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
    static: {
      // directory: path.resolve("./arsha"),
      // publicPath: "/arsha",
    },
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
        test: /\.scss$/,
        use: ["style-loader", "css-loader", "sass-loader"] 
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
        test: /\.png$/,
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
        test: /\.svg$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
              outputPath: "images/",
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
    ],
  },
  plugins: [
    new MiniCssExtractPlugin(),
    new HtmlWebpackPlugin({
      template: "test.html",
    }),
    new webpack.HotModuleReplacementPlugin(),
  ],
};
