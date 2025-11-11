/*
 * @Author: your name
 * @Date: 2021-08-02 00:14:12
 * @LastEditTime: 2022-10-24 10:48:38
 * @LastEditors: huangyongcong
 * @Description: In User Settings Edit
 * @FilePath: \XMXZ_4526\src\store\index.js
 */
import Vue from "vue";
import Vuex from "vuex";

// 导入模块
import { AirCity } from "./modules/AirCity"
import {
    Sjsx
} from "./modules/sjsx"
import {
    szy
} from "./modules/szy"
import {
    AriCityQuery
} from "./modules/AriCityQuery"
import {
    MousePos
} from "./modules/MousePos"
import {
    PanoramaPhoto
} from "./modules/PanoramaPhoto"
import {
    LinkAgeStore
} from "./modules/LinkAgeStore"

Vue.use(Vuex);

export default new Vuex.Store({
    state: {},
    mutations: {

    },
    actions: {

    },
    modules: {
        AirCity,
        Sjsx,
        szy,
        AriCityQuery,
        MousePos,
        PanoramaPhoto,
        LinkAgeStore
    }
});