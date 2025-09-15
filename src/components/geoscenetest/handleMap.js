/*
 * @Description: im
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-09-19 10:06:21
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-31 16:37:11
 */

import { MarkerClass } from '@/utils/Class/MarkerClass';
import { PolylineClass } from '@/utils/Class/PolylineClass';
import { Polygon3dClass } from '@/utils/Class/Polygon3dClass';
import { PolygonClass } from '@/utils/Class/PolygonClass';
import { getAllGeoSceneValue } from "@/api/geoScene";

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

// 存储所有地图对象操作
const list = [
    // {name: '', className: ''}
];

// 添加操作
export async function addFreedoObj(params) {
    const name = params.name + params.num;
    const isHaveName = list.some((item) => {
        return item.name == name
    })
    if (isHaveName) { // 判断对象是否已经加载过
        for (let i = 0; i < list.length; i++) {
            const element = list[i];
            if (element.name == name) {
                await element.className.add();
            }
        }
    } else {
        const geoJson = await getGeosceneGeojson(params);
        judgeType(geoJson, name);
    }
}

// 删除操作
export async function deleteFreedoObj(params) {
    const name = params.name + params.num;
    for (let i = 0; i < list.length; i++) {
        const element = list[i];
        if (element.name == name) {
            await element.className.delete();
        }
    }
}

// 根据数据类型判断，返回不同的类方法
async function judgeType(data, name) {
    // console.log(data, 'judgeTypejudgeType')
    if (data && data.length > 0) {
        const type = data[0].geometry.type; // Point
        const markerType = ['Point'];
        const polygonType = ['MultiPolygon', 'Polygon'];
        const polylineType = ['LineString', 'MultiLineString'];
        if (markerType.includes(type)) { // 点
            handleMarker(data, name);
        } else if (polygonType.includes(type)) { // 面
            await handlePolyline(data, name, 'polygonLine'); // 贴地线
            await handlePolygon(data, name);
        } else if (polylineType.includes(type)) { // 线
            handlePolyline(data, name);
        }
    } else {
        this.$message({
            message: '查询数据为空！',
            type: 'warning'
        });
    }
}

// 点位数据处理
async function handleMarker(data, name) {
    let className = null;
    const arr = data.map((item) => {
        const coord = item.geometry ? item.geometry.coordinates : [];
        return {
            coordinate: [...coord, 5],
            imagePath: HostConfig.window_ip + "/images/poi.png",
            imageSize: [43.2, 56.8],
            anchors: [-21.5, 56.8],
            text: item.properties.name ? item.properties.name : '',
            textOffset: [0, -5],
            fontSize: 16
        }
    })
    className = new MarkerClass(arr, name + '_ID');
    list.push({
        name,
        className
    })
    await className.add();
}

// 面数据处理
async function handlePolygon(data, name) {
    let className = null;
    const arr = data.map((item) => {
            return {
                coordinates: item.geometry ? item.geometry.coordinates : [],
                style: 10,
                color: [170 / 255, 91 / 255, 1, 0.5],
                frameThickness: 1, //边框厚度
                frameColor: Color.Red,
                intensity: 1, //亮度
            }
        })
        // console.log(arr, 'arr');
    className = new PolygonClass(arr, name + '_ID');
    list.push({
        name,
        className
    })
    await className.add();
}

// 线数据处理
async function handlePolyline(data, name, type) {
    let className = null;
    const arr = [];
    const coordHeight = 10; // 点位高度
    let defultStyle = {
        // color: [0, 1, 1, 1],
        color: type == 'polygonLine' ? [1, 1, 1, 1] : Color.Red,
        style: 5,
        thickness: type == 'polygonLine' ? 0.5 : 8, //折线宽度
        intensity: 0, //亮度
    }
    data.forEach((item, index) => {
            const dataType = item.geometry ? item.geometry.type : ''; // 数据类型
            if (type == 'polygonLine') {
                if (dataType == 'Polygon') {
                    arr.push(Object.assign({
                        id: name + '_' + index,
                        coordinates: item.geometry.coordinates[0] || []
                    }, defultStyle))
                } else if (dataType == 'MultiPolygon') {
                    arr.push(Object.assign({
                        id: name + '_' + index,
                        coordinates: item.geometry.coordinates[0][0] || []
                    }, defultStyle))
                }
            } else {
                if (dataType == 'LineString') {
                    const coord = item.geometry.coordinates.map((el) => {
                        return [...el, 10]
                    })
                    arr.push(Object.assign({
                        // id: name + '_' + index,
                        coordinates: coord
                    }, defultStyle))
                } else if (dataType == 'MultiLineString') {
                    item.geometry.coordinates.forEach((item2, index2) => {
                        const coord = item2.map((item3, index3) => {
                            return [...item3, 10]
                        })
                        arr.push(Object.assign({
                            // id: name + '_' + index,
                            coordinates: coord
                        }, defultStyle))
                    })
                }
            }
        })
        // console.log(arr, 'handlePolylinehandlePolyline');
    className = new PolylineClass(arr, name + '_ID');
    list.push({
        name,
        className
    })
    await className.add();
}