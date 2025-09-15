/*
 * @Description: 9月全景图
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-10-21 16:38:46
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-24 11:53:43
 */

import {
    getAllGeoSceneValue
} from "@/api/geoScene";
// import { useFooterStore } from "@/store/footer";
import { MarkerClass } from "@/utils/Class/MarkerClass";
let panoramaMarker = {
    ClassName: null
}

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
const addPanoramaPoint = async() => {
    console.log(panoramaMarker, '创建全景图点位');
    deletePanoramaPoint();
    if (panoramaMarker.ClassName) {
        await panoramaMarker.ClassName.add();
    } else {
        let result = await getPanoramaData();
        const panoramaArr = result.features.map((ele) => {
            const userData = {
                url: ele.properties['path'].match(/全景照片(\S*)/)[1],
                name: '',
                date: ele.properties['datetime'],
            }
            return {
                id: 'panorama9' + ele.properties.fid,
                coordinate: [ele.geometry.coordinates[0], ele.geometry.coordinates[1], 20], //坐标位置
                anchors: [-17, 43], //锚点
                imagePath: HostConfig.window_ip + "/images/bulid.png", //显示图片路径
                imageSize: [34, 43],
                fixedSize: true,
                fontSize: 12, //字体大小
                fontColor: "#DC143C", //字体颜色
                occlusionCull: false, //是否遮挡剔除
                userData
            }
        });
        panoramaMarker.ClassName = new MarkerClass(panoramaArr, 'panorama');
        await panoramaMarker.ClassName.add();
    }
}


//删除全景图点位
const deletePanoramaPoint = () => {
    if (panoramaMarker.ClassName) {
        panoramaMarker.ClassName.delete();
    }
}

export {
    addPanoramaPoint as addSeptPanoramaPoint,
    deletePanoramaPoint as deleteSeptPanoramaPoint
}