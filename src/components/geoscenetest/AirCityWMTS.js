/*
 * @Description: geoScene-wmts服务加载
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-09-26 14:28:32
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-27 16:47:55
 */

// 存储当前展示的WMTS
let wmtsList = [
    // ['name', 'url']
];

// 判断WMTS服务是否存在
// tips: 由于explorer无法加载不同切片方案的wmts服务，所以每次只能加载一个wmts,不做叠加处理
/**
 * @description: 
 * @param {*} params {name: '', url: ''}
 * @return {*}
 */
const toShowwmts = async(params) => {
    // console.log(params, 'paramsparams');
    // if (wmtsList.length > 0 && params.name == wmtsList[0][0]) {
    //     showWmts([params.name])
    // } else {
    //     wmtsList = [];
    //     const { name, url } = params;
    //     wmtsList.push([name, url]);
    //     await addWmtsLayer();
    // }
    wmtsList = [];
    const { name, url } = params;
    wmtsList.push([name, url]);
    await addWmtsLayer();
}

// 添加wmts服务
const addWmtsLayer = async() => {
    console.log('wmtsList', wmtsList);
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
        'serverURL': wmtsList,
        'coordOrder': 1,
        'renderMode': 3,
        'maxLevel': 18
    });
}

// 显示wmts服务
/**
 * @description: 
 * @param {Array} list 图层名称
 * @return {*}
 */
const showWmts = async(list) => {
    const layer = [];
    list.forEach((item) => {
        layer.push([item, true]);
    })
    await __g.settings.setwmtsLayerVisible(layer);
}

// 隐藏wmts服务
/**
 * @description: 
 * @param {Array} list 图层名称
 * @return {*}
 */
const hideWmts = async(list) => {
    console.log('hideWmts', list);
    const layer = [];
    list.forEach((item) => {
        layer.push([item, false]);
    })
    await __g.settings.setwmtsLayerVisible(layer);
    await closeBigMap();
}

/**
 * @description:关闭大地图模式
 */
const closeBigMap = async() => {
    await __g.settings.setMapMode(MapMode.Campass, {})
}

export {
    toShowwmts,
    hideWmts
}