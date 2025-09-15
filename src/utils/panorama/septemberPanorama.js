/*
 * @Author: chenzhikun
 * @Date: 2022-06-08 09:21:54
 * @LastEditTime: 2022-10-24 11:06:44
 * @LastEditors: huangyongcong
 * @Description: 全景图模块
 * @FilePath: \XMXZ_4526\src\utils\AirCityPanorama.js
 *
 */
import {
    getAllGeoSceneValue,
} from "@/api/geoScene";

let panoramaMarkerIds = []; //全景图点位id
let panoramaMarkerDates = []; //全景图点位实体
let panoramaList = [];

//获取全景图数据
const getPanoramaData = async() => {
    const params = {
        name: '202209全景图点位',
        num: 0
    }
    const result = await getAllGeoSceneValue(params);
    console.log(result, '9月全景图点位');
    return result;
};

//创建全景图点位
const createSeptAPanoramicMapPoint = async() => {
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
    // await __g.camera.set(38607705.466094, 2522658.409531, 25738.015, -85.98584, -105.658226, 1);
    await __g.camera.set(12759186.156758,2486375.04375,193166.8,-44.999958,-117.73497,0.000002);
    // await __g.marker.hide(panoramaMarkerIds);
};

//显示全部全景图点位
const showAllPanoramaPoint = async() => {
    await __g.marker.show(panoramaMarkerIds);
    await createPanorama();
};

//隐藏全部全景图点位
const hideSeptAllPanoramaPoint = async() => {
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
        let str = ele.properties.path
            //字符串截取
        let str1 = str.match(/全景照片(\S*)/)[1];
        let o = {
            id: ele.properties.fid,
            imagePath: HostConfig.PanoramaPath + str1, //全景图路径
            coordinate: [ele.geometry.coordinates[0], ele.geometry.coordinates[1], 20],
            yaw: 0, //方向
            // yaw: ele.attributes.direction, //方向
            onTerrain: true, //是否贴地，注意：设置为贴地后offset偏移量的Z轴会失效
            offset: [0, 0, 0], //偏移量
        };
        // panoramaList.push(o);
        __g.panorama.add(o);

        // 添加标签
        panoramaMarkerIds.push(ele.properties.fid);
        return {
            id: ele.properties.fid,
            coordinate: [ele.geometry.coordinates[0], ele.geometry.coordinates[1], 20], //坐标位置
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
            userData: ele.properties.datetime, //用户自定义数据
            userData1: ele.properties.fid, //用户自定义数据
            groupId: "septPanorama", //组id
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

export {
    createSeptAPanoramicMapPoint,
    hideSeptAllPanoramaPoint,
};