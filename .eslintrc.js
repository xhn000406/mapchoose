/*
 * @Author: chenzhikun
 * @Date: 2022-04-24 09:54:41
 * @LastEditTime: 2022-05-23 19:28:28
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\.eslintrc.js
 * 
 */
module.exports = {
  root: true,
  env: {
    node: true
  },
  'extends': [
    'plugin:vue/essential',
    'eslint:recommended'
  ],
  parserOptions: {
    parser: 'babel-eslint'
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
  },
  //配置未声明的全局变量
  globals: {
    "__g": true,
    "MapMode": true,
    "PolygonStyle": true,
    "Color": true,
    "PolylineStyle": true,
    "HostConfig": true,
  }
}
