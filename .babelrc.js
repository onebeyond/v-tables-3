module.exports = {
    presets: [
        [
            "@babel/preset-env",
            {
                modules: "commonjs",
                // The oldest browsers the published code supports. Vue 3 needs Proxy and the
                // library uses IntersectionObserver (Safari 12.1+), so nothing older can run it.
                // Explicit versions rather than a query such as "defaults": compiled/ is committed,
                // and a moving query would change the output whenever the browser data updates.
                targets: {
                    chrome: "87",
                    edge: "88",
                    firefox: "78",
                    safari: "14"
                }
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
