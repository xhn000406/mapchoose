/*
 * @Author: chenzhikun
 * @Date: 2022-05-18 10:51:29
 * @LastEditTime: 2022-10-31 17:02:13
 * @LastEditors: huangyongcong
 * @Description: wms服务查询
 * @FilePath: \XMXZ_4526\src\utils\AriCityFeatureServerQuery.js
 * 
 */
import store from '@/store'
import wmtsData from "../../public/wmtsData.json"
import {
    getFeatureServer
} from '../api/FeatureServer'
import { clearBoundaryLine } from "@/utils/defaultLoading.js";

//坐标查询参数
const params = {
        where: "",
        objectIds: "",
        time: "",
        geometry: "", //坐标 支持点、线、面
        geometryType: "esriGeometryPoint",
        inSR: "",
        spatialRel: "esriSpatialRelWithin", //空间几何关系
        distance: "",
        units: "esriSRUnit_Foot",
        relationParam: "",
        outFields: "*", //是否返回字段
        returnGeometry: true,
        maxAllowableOffset: "",
        geometryPrecision: "",
        outSR: "",
        havingClause: "",
        gdbVersion: "",
        historicMoment: "",
        returnDistinctValues: false,
        returnIdsOnly: false,
        returnCountOnly: false,
        returnExtentOnly: false,
        orderByFields: "",
        groupByFieldsForStatistics: "",
        outStatistics: "",
        returnZ: false,
        returnM: false,
        multipatchOption: "xyFootprint",
        resultOffset: "",
        resultRecordCount: "",
        returnTrueCurves: false,
        returnCentroid: false,
        sqlFormat: "none",
        resultType: "",
        datumTransformation: "",
        f: "pjson",
        token: localStorage.getItem('token')
    }
    //包围盒查询参数
const params1 = {
    f: "pjson",
    geometry: {
        "spatialReference": {
            "latestWkid": 4526,
            "wkid": 4526
        },
        "xmin": 0,
        "ymin": 0,
        "xmax": 0,
        "ymax": 0
    },
    outFields: "*",
    outSR: 4526,
    returnM: true,
    returnZ: true,
    spatialRel: "esriSpatialRelIntersects",
    where: "",
    geometryType: "esriGeometryEnvelope",
    inSR: 4526,
    token: localStorage.getItem('token')
}
let elementType = ""

/**
 * @description: 获取要素信息
 * @param {*}  
 */
const getFactorInformation = async(name, data) => {
    const result = await getFeatureServer(name, data);
    return result
}

/**
 * @description:绘制面要素
 * @param {*} e 坐标
 */
const drawFactor = async(e) => {
    let result = {}
    if (store.state.AriCityQuery.layerName && store.state.AriCityQuery.isLayerShow) {
        //点、线、面的查询方式不同
        if (elementType === "esriGeometryPolygon") {
            //获取点坐标
            params.geometry = e.MouseClickPoint[0] + "," + e.MouseClickPoint[1];
            result = await getFeatureServer(store.state.AriCityQuery.layerName, params);
            result.features.forEach(async item => {
                let coordinates = await item.geometry.rings[0]
                let globalid = await item.attributes.globalid
                await drawPolygon(globalid, coordinates)
            })
        }
        //获取要素弹窗数据
        await store.commit("AriCityQuery/setLayerPopData", result.features[0].attributes)
        await store.commit("AriCityQuery/setLayrePopShow", true)
    }
}

/**
 * @description:绘制要素点、线
 * @param {Array} e 
 * 
 */
const drawElementPointLine = async(e) => {
    let result = {}
    if (store.state.AriCityQuery.layerName && store.state.AriCityQuery.isLayerShow) {
        if (elementType === "esriGeometryPoint") {
            //获取坐标包围盒
            params1.geometry.xmax = e[0][0]
            params1.geometry.ymax = e[0][1]
            params1.geometry.xmin = e[1][0]
            params1.geometry.ymin = e[1][1]
            result = await getFactorInformation(store.state.AriCityQuery.layerName, params1)
                //点
            result.features.forEach(async item => {
                let coordinates = []
                await coordinates.push(item.geometry.x)
                await coordinates.push(item.geometry.y)
                await coordinates.push(0)
                let globalid = await item.attributes.fid
                await drawPoint(globalid, coordinates)
            })
        } else if (elementType === "esriGeometryPolyline") {
            //获取坐标包围盒
            params1.geometry.xmax = e[0][0]
            params1.geometry.ymax = e[0][1]
            params1.geometry.xmin = e[1][0]
            params1.geometry.ymin = e[1][1]
            result = await getFactorInformation(store.state.AriCityQuery.layerName, params1)
                //线
            result.features.forEach(async item => {
                let coordinates = await item.geometry.paths[0]
                let globalid = await item.attributes.globalid
                await drawLine(globalid, coordinates)
            })
        }
        //获取要素弹窗数据
        await store.commit("AriCityQuery/setLayerPopData", result.features[0].attributes)
        await store.commit("AriCityQuery/setLayrePopShow", true)
    }
}

//绘制面
const drawPolygon = async(globalid, coordinates) => {
    await __g.polygon.clear();
    let o = {
        id: globalid,
        coordinates: coordinates,
        color: [0, 0, 1, 1], //多边形的填充颜色
        frameColor: Color.Red, //边框颜色
        frameThickness: 5, //边框厚度
        intensity: 1, //亮度
        style: PolygonStyle.SingleColor, //单色 请参照API开发文档选取枚举
        depthTest: false //是否做深度检测
    };
    await __g.polygon.add(o);
    await __g.polygon.focus(o.id);

}

//绘制线
const drawLine = async(globalid, coordinates) => {
    // await __g.polyline.clear();
    await clearBoundaryLine(); // 清空所有线，然后增加边界线
    let o = {
        id: globalid, //折线唯一标识id
        coordinates: coordinates,
        color: Color.Red, //折线颜色
        style: PolylineStyle.Normal, //折线样式 参考样式枚举：PolylineStyle
        thickness: 100, //折线宽度
        intensity: 0.3, //亮度
        flowRate: 0.5, //流速
        tiling: 0, //材质贴图平铺比例
        shape: 0, //折线类型 0：直线， 1：曲线
        depthTest: false //是否做深度检测
    };
    await __g.polyline.add(o);
    await __g.polyline.focus(o.id);
}

//绘制点
const drawPoint = async(globalid, coordinates) => {
    await __g.marker.clear();
    let o = {
        id: globalid,
        coordinate: coordinates, //坐标位置
        coordinateType: 0, //默认0是投影坐标系，也可以设置为经纬度空间坐标系值为1
        anchors: [-16, 32], //锚点
        range: [10, 10000000], //可视范围
        imagePath: HostConfig.window_ip + "/images/实时点位.png", //显示图片路径
        // hoverImagePath:HostConfig.Path + "/samples/images/hilightarea.png", // 鼠标悬停时显示的图片路径
        imageSize: [28, 32], //图片的尺寸
        // hoverImageSize: [28, 28], //鼠标悬停时显示的图片尺寸
        fixedSize: true, //图片固定尺寸，取值范围：false 自适应，近大远小，true 固定尺寸，默认值：false
        text: "", //显示的文字
        useTextAnimation: true, //打开文字展开动画效果
        textRange: [100, 60000000], //文本可视范围[近裁距离, 远裁距离]
        textOffset: [0, 0], // 文本偏移
        textBackgroundColor: "#FFFEEE", //文本背景颜色
        fontSize: 12, //字体大小
        fontOutlineSize: 1, //字体轮廓线大小
        fontColor: "#DC143C", //字体颜色
        fontOutlineColor: "#000000", //字体轮廓线颜色
        showLine: false, //标注点下方是否显示垂直牵引线
        autoHidePopupWindow: true, //失去焦点后是否自动关闭弹出窗口
        autoHeight: false, // 自动判断下方是否有物体
        displayMode: 2, //显示模式
        priority: 0, //避让优先级
        occlusionCull: false, //是否参与遮挡剔除
    }
    await __g.marker.add(o);
    // await __g.marker.focus(o.id);
}

/**
 * @description:查询要素绘制方式
 * @param {*} 
 */
const queryElementDrawingMethod = async(name) => {
    //查找数组中是否包含这个元素
    wmtsData.find((item) => {
        if (item.wmsSettings.layerName === name) {
            elementType = item.wmsSettings.layerType
        }
    })
}



//利用射线求交求采集点高度
const getIntersection = async() => {
    const startEndPointArr = [{
        "start": [38601500, 2526722.75, 1000],
        "end": [38601500, 2526722.75, -1000]
    }];

    let result = await __g.tools.linesIntersect(startEndPointArr, true, true);
}

export {
    getFactorInformation,
    drawFactor,
    getIntersection,
    queryElementDrawingMethod,
    elementType,
    drawElementPointLine
}