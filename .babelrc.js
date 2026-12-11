module.exports = {
    presets: [
        [
            "@babel/preset-env",
            {
                modules: "commonjs"
            }
        ]
    ],
    plugins: [
        "@babel/plugin-syntax-jsx",
        // required (rather than referenced by name) so that the CommonJS build is used:
        // by name babel resolves the ESM build, which webpack 4's babel-loader can't import
        require("@vue/babel-plugin-jsx")
    ],
    env: {
        // the specs use async functions: target the running node instead of transpiling them
        test: {
            presets: [
                [
                    "@babel/preset-env",
                    {
                        modules: "commonjs",
                        targets: {
                            node: "current"
                        }
                    }
                ]
            ]
        }
    }
};
