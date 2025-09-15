/*
 * @Description: 
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-10-31 15:30:58
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-31 17:17:30
 */
import { getGeoScencToken } from "@/api/geoScene.js";
import { getAllGeoSceneValue } from "@/api/geoScene";
import { PolylineClass } from '@/utils/Class/PolylineClass';

let AreaLineClass = null; // 区界线类，用于增加或删除区界线

// 查询JSON数据
async function getGeosceneGeojson(params) {
    let data = [];
    await getAllGeoSceneValue(params).then((res) => {
        if (res.features) {
            data = res.features;
        }
    });
    return data;
}

// 查询geosceneToken
// export function getGeoSceneTokenValue() {
//     getGeoScencToken().then((res) => {
//         console.log(res, "resres");
//         const token = res.token;
//         localStorage.setItem("token", token);
//     });
// }

// 绘制区界线
export async function drawBoundaryLine() {
    const params = {
        name: '区界_line',
        num: 0
    }
    const data = await getGeosceneGeojson(params);
    const arr = [];
    let defultStyle = {
        color: [216 / 255, 211 / 255, 107 / 255, 1],
        style: 5,
        thickness: 8, //折线宽度
        intensity: 0, //亮度
    }
    data.forEach((item, index) => {
        let id = 'loadingAreaLine' + index;
        if (item.geometry.type == 'LineString') {
            const coord = item.geometry.coordinates.map((el) => {
                return [...el, 10]
            })
            arr.push(Object.assign({
                id,
                coordinates: coord
            }, defultStyle))
        } else if (item.geometry.type == 'MultiLineString') {
            item.geometry.coordinates.forEach((item2, index2) => {
                const coord = item2.map((item3, index3) => {
                    return [...item3, 10]
                })
                arr.push(Object.assign({
                    id,
                    coordinates: coord
                }, defultStyle))
            })
        }
    })
    AreaLineClass = new PolylineClass(arr, 'loadingAreaLine');
    await AreaLineClass.add();
}

// 清空线条时，把区界限加载出来
export async function clearBoundaryLine() {
    await __g.polyline.clear();
    await drawBoundaryLine();
}