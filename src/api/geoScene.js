/*
 * @Description: 
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-08-31 10:49:08
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-31 14:45:16
 */
import axios from "../utils/HTTP";
import qs from 'qs';
import { Service } from "../utils/service"; // 把请求地址模块化统一管理
const data = {
        username: "CIMAdmin",
        password: "test2022@",
        client: "ip",
        ip: "19.103.11.92",
        referer: "19.103.11.92",
        expiration: "1440",
        f: "pjson",
    }
    /**
     * @description 获取geoSceneToken
     * @param {*} 
     * @returns 
     */
// export const getGeoScencToken = () => {
//     return axios({
//         method: "post",
//         url: `/geoscene/sharing/rest/generateToken`,
//         data: qs.stringify(data),
//         headers: { 'content-type': 'application/x-www-form-urlencoded' },
//     })
// }

/**
 * @description: 获取所有群组内容
 * @return {*}
 */
export const getGeoScencAllmenu = (params) => {
    const data = {
        "token": localStorage.getItem('token'),
        "f": "json",
        // "countFields": "tags",
        // "countSize": 200,
        // "num": 0,
        // "q": 'group: (135ffa9a203a4efc9ef22a3d8259a8f0 OR 8663746c5a6046f6ad65c8503443ebf6 )  -owner:"esri_nav"  -owner:"esri_apps"  -owner:"esri"    -type:"Code Attachment" -type:"Featured Items" -type:"Symbol Set" -type:"Color Set" -type:"Windows Viewer Add In" -type:"Windows Viewer Configuration" -type:"Map Area" -typekeywords:"MapAreaPackage"',
        // "dojo.preventCache": 1663225600401,
    }
    return axios({
        method: "post",
        url: `/geoscene/sharing/rest/search?start=${params.start}&num=${params.num}&sortField=modified&sortOrder=desc&q=        group: (135ffa9a203a4efc9ef22a3d8259a8f0 OR 8663746c5a6046f6ad65c8503443ebf6 )                      -type:"Code Attachment" -type:"Featured Items" -type:"Symbol Set" -type:"Color Set" -type:"Windows Viewer Add In" -type:"Windows Viewer Configuration" -type:"Map Area" -typekeywords:"MapAreaPackage"&bbox=&srSort=false&spatialFilter=false&srsConfig=&categories=`,
        data: qs.stringify(data),
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
    })
}

/**
 * @description: 查询群组下的目录内容
 * @param {*} params
 * @return {*}
 */
export const getGeoSceneSecondMenu = (params) => {
    const data = {
        token: localStorage.getItem('token'),
        f: "json",
    }
    return axios({
        method: "get",
        url: `https://ythpt.nr.gdgov.cn/gtkjgh/txsw8090/geoscene/rest/services/Hosted/${params.name}/FeatureServer`,
        params: data,
    })
}

/**
 * @description: 数据查询
 * @param {*} params
 * @return {*}
 */
export const getAllGeoSceneValue = (params) => {
    return axios({
        method: "get",
        url: `https://ythpt.nr.gdgov.cn/gtkjgh/txsw8090/geoscene/rest/services/Hosted/${params.name}/FeatureServer/${params.num}/query`,
        params: {
            f: "geojson",
            where: "1=1",
            outFields: "*",
            // returnGeometry: true,
            outSR: 4526,
            token: localStorage.getItem('token'),
            // geometry: {
            //     "spatialReference": {
            //         "latestWkid": 4526,
            //         "wkid": 4526
            //     },
            //     "xmin": 0,
            //     "ymin": 0,
            //     "xmax": 0,
            //     "ymax": 0
            // },
            // inSR: 4526,
        }
    })
}