/*
 * @Author: chenzhikun
 * @Date: 2022-05-13 10:48:06
 * @LastEditTime: 2022-09-23 16:05:16
 * @LastEditors: huangyongcong
 * @Description: 
 * @FilePath: \XMXZ_4526\src\utils\AriCityLayerManagement.js
 * 
 */
import wmtsData from "../../public/wmtsData.json";
const serverURLList = []

/**
 * @description:设置图层服务数组
 */
const setServerURLList = () => {
    wmtsData.forEach(item => {
        serverURLList.push(item.wmtsSettings);
    })
    console.log(serverURLList, 'serverURLListserverURLList');
    return serverURLList
}

/**
 * @description:添加wmts图层服务
 */
const addWmtsLayer = async() => {
    await __g.settings.setMapMode(MapMode.BigMap, {
        //地图模式相关的参数，具体请参考API帮助文档
        /**
         *  serviceType: 服务类型，0：MVT矢量切片； 1：WMTS(ArcGis) （默认值是0）
         *  coordType: 坐标系类型，0：经纬度；1：本地（默认值是0）
         *  mapPoint: 同名点，取值范围：[x,y]，（默认值是[0, 0]）
         *  longitude: 经度，取值范围：[0~180]（默认值是0.0）
         *  latitude: 纬度，取值范围：[0~90]（默认值是0.0）
         *  cache: 缓存路径，字符串地址，（默认值是 ":memory:"）
         *  style: 风格路径，字符串地址，（默认值是 "mapbox://styles/mapbox/streets-v10"）
         *  groundHeight: 地面高度，取值范围：[0~任意数值]（默认值是0.0）
         *  renderMode: 渲染模式，0：正常；1：透明；2：标注；3：贴地（默认值是0）
         *  serverURL: WMTS风格路径，二维数组，元素说明：index[0]服务id，index[1]服务地址；取值示例：[['111', 'http://192.168.1.29:81'], ['222', 'http://192.168.1.29:82'], ['333', 'http://192.168.1.29:83']]
         *  coordOrder: 坐标顺序，0: XY; 1: YX（默认值为0）
         *  maxLevel: WMTS服务最大显示层级，取值范围：[0~22]，默认值：10
         */
        'coordType': 1,
        'serviceType': 1,
        'mapPoint': [0, 0],
        'longitude': 0.0,
        'latitude': 0.0,
        'style': '',
        'serverURL': setServerURLList(),
        'coordOrder': 1,
        'renderMode': 3,
        'maxLevel': 18
    }, () => {
        console.log('设置大地图模式完成');
    });
}

/**
 * @description:设置全部图层不可见
 */
const setAllLayerVisible = async() => {
    const serverVisibleURLList = await serverURLList.map((item) => {
        return [item[0], false]
    })
    await __g.settings.setwmtsLayerVisible(serverVisibleURLList);
}

/**
 * @description:设置图层显隐
 * @param {Array} layer 图层数组
 */
const setLayerVisible = async(layer) => {
    console.log(layer, 'setLayerVisiblesetLayerVisible');
    await __g.settings.setwmtsLayerVisible([layer]);
}

/**
 * @description:关闭大地图模式
 */
const closeBigMap = async() => {
    await __g.settings.setMapMode(MapMode.Campass, {})
}
export {
    addWmtsLayer,
    setAllLayerVisible,
    setLayerVisible,
    closeBigMap
}