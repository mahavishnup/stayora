module.exports = {
    semi: true,
    singleQuote: true,
    singleAttributePerLine: false,
    htmlWhitespaceSensitivity: 'css',
    printWidth: 150,
    tabWidth: 4,
    bracketSameLine: true,
    trailingComma: 'es5',
    plugins: [require.resolve('prettier-plugin-organize-imports', 'prettier-plugin-tailwindcss')],
};
