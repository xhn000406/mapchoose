/*
 * @Author: chenzhikun
 * @Date: 2022-06-08 09:21:54
 * @LastEditTime: 2022-10-24 11:06:46
 * @LastEditors: huangyongcong
 * @Description: 全景图模块
 * @FilePath: \XMXZ_4526\src\utils\AirCityPanorama.js
 *
 */
import {
    getAllPanorama,
    getASinglePanoramicMapPointData,
} from "@/api/FeatureServer";

let panoramaMarkerIds = []; //全景图点位id
let panoramaMarkerDates = []; //全景图点位实体
let panoramaList = [];

//获取全景图数据
const getPanoramaData = async() => {
    const result = await getAllPanorama();
    return result;
};

//创建全景图点位
const createAPanoramicMapPoint = async() => {
    // await __g.marker.clear();
    // let result = await getPanoramaData();
    // console.log(result,'result');
    // result.features.map((ele) => {
    //   let o = {
    //     id: ele.attributes.fid,
    //     coordinate: [ele.geometry.x, ele.geometry.y], //坐标位置
    //     coordinateType: 0, //默认0是投影坐标系，也可以设置为经纬度空间坐标系值为1
    //     anchors: [-17, 0], //锚点
    //     range: [10, 10000000], //可视范围
    //     imagePath: HostConfig.window_ip + "/images/bulid.png", //显示图片路径
    //     // hoverImagePath:HostConfig.Path + "/samples/images/hilightarea.png", // 鼠标悬停时显示的图片路径
    //     imageSize: [34, 43], //图片的尺寸
    //     // hoverImageSize: [28, 28], //鼠标悬停时显示的图片尺寸
    //     fixedSize: true, //图片固定尺寸，取值范围：false 自适应，近大远小，true 固定尺寸，默认值：false

    //     text: "", //显示的文字
    //     useTextAnimation: true, //打开文字展开动画效果
    //     textRange: [100, 60000000], //文本可视范围[近裁距离, 远裁距离]
    //     textOffset: [0, 0], // 文本偏移
    //     textBackgroundColor: "#FFFEEE", //文本背景颜色
    //     fontSize: 12, //字体大小
    //     fontOutlineSize: 1, //字体轮廓线大小
    //     fontColor: "#DC143C", //字体颜色
    //     fontOutlineColor: "#000000", //字体轮廓线颜色

    //     showLine: false, //标注点下方是否显示垂直牵引线
    //     lineSize: [2, 30], //垂直牵引线宽度和高度[width, height]
    //     lineOffset: [15, 0], //垂直牵引线偏移

    //     autoHidePopupWindow: true, //失去焦点后是否自动关闭弹出窗口
    //     autoHeight: false, // 自动判断下方是否有物体
    //     displayMode: 2, //显示模式
    //     priority: 0, //避让优先级
    //     occlusionCull: false, //是否参与遮挡剔除
    //     userData: ele.attributes.timestamp, //用户自定义数据
    //     userData1: ele.attributes.fid, //用户自定义数据
    //     groupId: "panorama", //组id
    //   };
    //   panoramaMarkerIds.push(o.id);
    //   panoramaMarkerDates.push(o);
    // });
    // await __g.marker.add(panoramaMarkerDates);
    await createPanorama();
    await __g.camera.set(12759186.156758,2486375.04375,193166.8,-44.999958,-117.73497,0.000002);
    // await __g.camera.set(38607705.466094, 2522658.409531, 25738.015, -85.98584, -105.658226, 1);
    // await __g.marker.hide(panoramaMarkerIds);
};

//显示全部全景图点位
const showAllPanoramaPoint = async() => {
    await __g.marker.show(panoramaMarkerIds);
    await createPanorama();
};

//隐藏全部全景图点位
const hideAllPanoramaPoint = async() => {
    await __g.marker.hide(panoramaMarkerIds);
    await destroyPanorama();
};

//创建全景图
const createPanorama = async() => {
    await __g.panorama.clear();
    let result = await getPanoramaData();
    console.log(result, 'resultgetPanoramaData');
    const Ms = result.features.map((ele) => {
        //正则匹配"\"
        // let str = ele.attributes.directory.replace(/\\/g, "/");
        let str = ele.attributes.photo
            //字符串截取
        let str1 = str.match(/全景照片(\S*)/)[1];
        let o = {
            id: ele.attributes.fid,
            imagePath: HostConfig.PanoramaPath + str1, //全景图路径
            coordinate: [ele.geometry.x, ele.geometry.y, ele.attributes.altitude],
            yaw: 0, //方向
            // yaw: ele.attributes.direction, //方向
            onTerrain: true, //是否贴地，注意：设置为贴地后offset偏移量的Z轴会失效
            offset: [0, 0, 0], //偏移量
        };
        // panoramaList.push(o);
        __g.panorama.add(o);

        // 添加标签
        panoramaMarkerIds.push(ele.attributes.fid);
        return {
            id: ele.attributes.fid,
            coordinate: [ele.geometry.x, ele.geometry.y, 40], //坐标位置
            coordinateType: 0, //默认0是投影坐标系，也可以设置为经纬度空间坐标系值为1
            anchors: [-17, 0], //锚点
            range: [10, 10000000], //可视范围
            imagePath: HostConfig.window_ip + "/images/bulid.png", //显示图片路径
            // hoverImagePath:HostConfig.Path + "/samples/images/hilightarea.png", // 鼠标悬停时显示的图片路径
            imageSize: [34, 43], //图片的尺寸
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
            lineSize: [2, 30], //垂直牵引线宽度和高度[width, height]
            lineOffset: [15, 0], //垂直牵引线偏移

            autoHidePopupWindow: true, //失去焦点后是否自动关闭弹出窗口
            autoHeight: true, // 自动判断下方是否有物体
            displayMode: 1, //显示模式
            priority: 0, //避让优先级
            occlusionCull: false, //是否参与遮挡剔除
            userData: ele.attributes.timestamp, //用户自定义数据
            userData1: ele.attributes.fid, //用户自定义数据
            groupId: "panorama", //组id
        }
    });
    // panoramaMarkerDates.push(o);
    await __g.marker.clear();
    await __g.marker.add(Ms);
};

//销毁全景图
const destroyPanorama = () => {
    __g.panorama.clear();
};

//获取单个全景图数据
const getASinglePanoramaData = async(id) => {
    let params = {
        where: "",
        objectIds: id,
        time: "",
        geometry: "",
        geometryType: "esriGeometryEnvelope",
        inSR: "",
        spatialRel: "esriSpatialRelIntersects",
        distance: "",
        units: "esriSRUnit_Foot",
        relationParam: "",
        outFields: "*",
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
    };
    let result = await getASinglePanoramicMapPointData(params);
    let str = result.features[0].attributes.directory
        //字符串截取
    let str1 = str.match(/全景照片(\S*)/)[1];
    //正则匹配"\"
    // let name = str1.replace(/\\/g, "");
    let name = str1.split("\\")[2]
    console.log(name);
    return name
}
export {
    getPanoramaData,
    createAPanoramicMapPoint,
    showAllPanoramaPoint,
    hideAllPanoramaPoint,
    createPanorama,
    getASinglePanoramaData
};