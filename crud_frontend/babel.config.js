module.exports = {
  presets: ["next/babel"],
  plugins: [
    ["babel-plugin-relay", { artifactDirectory: "./src/__generated__" }],
  ],
};
