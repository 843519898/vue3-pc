module.exports = {
  plugins: [
    '@babel/plugin-syntax-jsx',
    'macros',
    'babel-plugin-proposal-pattern-matching',
    '@babel/plugin-proposal-do-expressions',
    '@babel/plugin-proposal-optional-chaining',
    ['@babel/plugin-proposal-pipeline-operator', { proposal: 'minimal' }],
    'module:partial-application.macro/plugin'
  ]
}
