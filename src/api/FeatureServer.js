/*
 * @Author: chenzhikun
 * @Date: 2022-05-18 11:11:56
 * @LastEditTime: 2022-06-10 15:33:11
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\api\FeatureServer.js
 * 
 */

import axios from "../utils/HTTP";
import { Service } from "../utils/service"; // 把请求地址模块化统一管理


/**
 * @description 要素信息查询
 * @param {*} name 
 * @param {*} params 
 * @returns 
 */
export const getFeatureServer = (name, params) => {
    return axios({
        method: "get",
        url: Service.featureServer + `/geoscene/rest/services/Hosted/${name}/FeatureServer/0/query`,
        params: params
    })
}

/**
 * @description 获取全部全景图点位数据
 * @param {*} 
 * @returns 
 */
export const getAllPanorama = () => {
    return axios({
        method: "get",
        url: Service.featureServer + `/geoscene/rest/services/Hosted/720全景点位要素服务/FeatureServer/0/query`,
        params: {
            f: "json",
            where: "1=1",
            outFields: "*",
            returnGeometry: true,
            token: localStorage.getItem("token")
        }
    })
}

/**
 * @description 获取单个全景图点位数据
 * @param {*} params
 * @returns 
 */
export const getASinglePanoramicMapPointData = (params) => {
    return axios({
        method: "get",
        url: Service.featureServer + `/geoscene/rest/services/Hosted/720全景点位要素服务/FeatureServer/0/query`,
        params: params
    })
}