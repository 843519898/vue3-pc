/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard', // 配置 stylelint 拓展插件
    'stylelint-config-html/vue', // 配置 vue 中 template 样式格式化
    'stylelint-config-standard-scss', // 配置 stylelint scss 插件
    'stylelint-config-recommended-vue/scss' // 配置 vue 中 scss 样式格式化
    // "stylelint-config-prettier", // 配置 stylelint 和 prettier 兼容
  ],
  rules: {
    'no-descending-specificity': null,
    'selector-class-pattern': null,
    'font-family-no-missing-generic-family-keyword': null,
    'scss/at-function-pattern': null,
    'scss/dollar-variable-pattern': null,
    'property-no-unknown': null,
    'scss/double-slash-comment-whitespace-inside': null,
    'no-empty-source': null,
    'custom-property-pattern': null,
    'keyframes-name-pattern': null
  }
}
