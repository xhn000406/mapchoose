/*
 * @Author: your name
 * @Date: 2021-08-02 00:30:53
 * @LastEditTime: 2022-05-18 11:19:54
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \XMXZ_4526\src\utils\service.js
 */
const Mock = {
    // mock模块 (test)
    aircity: "/mock",
};
const Service = {
    // 请求地址 开发环境下使用代理
    mdoel1: process.env.VUE_APP_URL,
    WeatherId: process.env.VUE_APP_WEATHERId,
    WeatherData: process.env.VUE_APP_WEATHERData,
    Sjsx: process.env.VUE_APP_Sjsx,
    Geojson: process.env.VUE_APP_Geojson,
    featureServer: "https://ythpt.nr.gdgov.cn/gtkjgh/txsw8090",
    // Sjsx: "http://192.168.137.196:8090",
    geoScene: process.env.VUE_APP_GeoScene
};
export { Service, Mock };