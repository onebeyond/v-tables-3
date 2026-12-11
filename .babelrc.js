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
        // required (rather than referenced by name) so that the plugin's CommonJS build is always used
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
