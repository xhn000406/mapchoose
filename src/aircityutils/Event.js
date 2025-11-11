/*
 * @Author: your name
 * @Date: 2021-08-02 01:30:11
 * @LastEditTime: 2022-10-24 11:22:23
 * @LastEditors: huangyongcong
 * @Description: In User Settings Edit
 * @FilePath: \XMXZ_4526\src\aircityutils\Event.js
 */

import store from "@/store";
import {
    drawFactor,
    elementType
} from "@/utils/AriCityFeatureServerQuery"
import {
    getASinglePanoramaData
} from "@/utils/panorama/AirCityPanorama";

// 防抖函数
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// 防抖处理CameraMoving事件的主要逻辑
const handleCameraMoving = debounce(async (event) => {
    // 只有当LinkAgeStore的isSetTwo为false时才执行CameraMoving的逻辑
    if (!store.state.LinkAgeStore.isSetTwo) {
        // console.log(event, 'event');
        console.log('逻辑CameraMoving')
        if (event.Position[2] <= 2000) {
            __g.infoTree.hideByGroupId('line1');
            __g.infoTree.hideByGroupId('line3');
        } else {
            __g.infoTree.showByGroupId('line1');
            __g.infoTree.showByGroupId('line3');
        }
        
        console.log(event.Position, '三维坐标三维坐标三维坐标三维坐标三维坐标三维坐标');
        const praseCrood = await __g.coord.pcs2gcs([event.Position[0], event.Position[1]]);
        console.log(praseCrood, '经纬度坐标经纬度坐标经纬度坐标经纬度坐标经纬度坐标');
        const pObj = {
          type: 'posite',
          param: [praseCrood.coordinates[0][0], praseCrood.coordinates[0][1], Number((event.Position[2] * 7.08).toFixed(2))],
          callback: null
        }
        console.log(pObj, 'pObjpObjpObjpObj');
        setTimeout(() => {
          parent.postMessage(pObj, "*");
        }, 10)
    }
}, 100); // 100毫秒的防抖延迟

let polygonTypesData = []
const OnEvent = async(e) => {
    console.log(e, 'eeeeeeeeeeeee');
    const lowerCaseObj = Object.fromEntries(
        Object.entries(e).map(([key, value]) => [key.toLowerCase(), value])
      );
    await store.commit("MousePos/setEditHelperValue", lowerCaseObj)
    console.log("新的值",e)
    // 判断是否为左键点击的交互
    if (e.eventtype == "LeftMouseButtonClick") {
      console.log('e点击了左键',e)
        //面要素查询
        if (elementType == "esriGeometryPolygon") {
            console.log('逻辑esriGeometryPolygon')

            drawFactor(e)
        }

        //全景图
        if (e.Type == "marker" && e.GroupID == "panorama") {
            console.log('逻辑全景图')

            // // __g.marker.focus(e.Id, 20, 1);
            // await store.commit("MousePos/setIsPanoramaPopShow", true)
            // await store.commit("MousePos/setPanoramaTime", e.UserData.split('.')[0])
            // let name = await getASinglePanoramaData(e.Id)
            // await store.commit("MousePos/setPanoramaName", name)
            // __g.panorama.enter(e.Id);
            if (e.UserData) {
                await store.dispatch("PanoramaPhoto/SetContent", JSON.parse(e.UserData))
            }
            await store.dispatch("PanoramaPhoto/SetDialogVisible", true)
        }

        // 9月份全景图
        // if (e.Type == "marker" && e.GroupID == "septPanorama") {
        //     // __g.marker.focus(e.Id, 20, 1);
        //     await store.commit("MousePos/setIsPanoramaPopShow", true)
        //     await store.commit("MousePos/setPanoramaTime", e.UserData.split('.')[0])
        //         // let name = await getASinglePanoramaData(e.Id)
        //     await store.commit("MousePos/setPanoramaName", '')
        //     __g.panorama.enter(e.Id);
        // }

        // switch开关后的面高亮
        if (e.Type === "Polygon" && e.GroupID === "switch_Polygon") {
            console.log("点击的是面", JSON.parse(e.UserData).type);
            console.log(store.state.Sjsx.polygonType, "vuex里的Type");

            store.dispatch("Sjsx/setHighlightLoading_act", true)
                // 类型的过滤
            let polygonTypes = await store.state.Sjsx.polygonType.filter(item => {
                // console.log(item,"item的值");
                // 当item.userData的值为null时，即为其他类型
                // if (item.userData == null) {
                //   item.userData = ''
                // }
                // console.log(JSON.parse(item.userData).type, "item.userData.type的值");
                return JSON.parse(item.userData).type == JSON.parse(e.UserData).type;
            })
            console.log(polygonTypes, "polygonTypes的值");

            // 让点击的图层高亮
            console.log(polygonTypesData, "一开始进来的polygonTypesData");
            let beforePolygonId = [] // 保留的上一个高亮图层的id
            let currentPolygonId = [] // 保留当前高亮图层的id
            polygonTypesData.forEach(item => {
                beforePolygonId.push(item.id)
            })
            console.log(beforePolygonId, "上一个高亮面的id");
            await __g.polygon.delete(beforePolygonId)

            polygonTypesData = []
                // await __g.highlightArea.clear();
            polygonTypes.forEach((element, index) => {
                // let o = {
                //   id: element.id + "_" + index,
                //   coordinates: element.coordinates,
                //   color: [1, 0, 0, 0.8],      //多边形高亮颜色
                //   heightRange: [0.0, 300.0],  //高亮染色区域可以限定一个高度范围，也就是Z坐标的区间，只有Z值这这个区间的模型才会被染色
                //   intensity: 10.0,             //高亮颜色的强度
                //   depthTest: false,             //深度检测
                // };
                // console.log(element.coordinates,"KKKKKKKKKKKKKKKKKKKKKK");

                // 让高亮的面的高度为1，避免出现被遮挡
                element.coordinates && element.coordinates.forEach(item => {
                    if (item instanceof Array && item[0] instanceof Array && item[0][0] instanceof Array) {
                        item.forEach(mon => {
                            // console.log(mon, "mon的值--KKK");
                            mon.forEach(element => {
                                // console.log(element[2], "element的值--KKK");
                                element[2] = 1
                            })
                        })
                    } else {
                        // console.log(item, "item的值--KKK");
                        item[2] = 1
                    }
                })

                let o = {
                    id: element.id + "_" + index,
                    coordinates: element.coordinates,
                    color: [1, 0, 0, 0.8],
                    frameColor: [1, 1, 0, 0.8], //边框颜色
                    frameThickness: 1, //边框厚度
                    intensity: 1, //亮度
                    // style: window.PolygonStyle.SingleColor, //单色 请参照API开发文档选取枚举
                    style: 0,
                    depthTest: false, //是否做深度检测
                    //   coordinateType: 1,
                };
                polygonTypesData.push(o)
            })

            // 循环保存当前高亮图层的id
            polygonTypesData.forEach(item => {
                currentPolygonId.push(item.id)
            })
            console.log(currentPolygonId, "当前高亮面的id");
            store.dispatch("Sjsx/setPolygonTypeId_act", currentPolygonId)

            console.log(polygonTypesData, "polygonTypesData的值");
            await __g.polygon.add(polygonTypesData);
            // await __g.highlightArea.add(polygonTypesData);
            store.dispatch("Sjsx/setHighlightLoading_act", false)

        }
        // 图层树现状及规划的弹窗信息
        if (e.Type === "Polygon" && e.GroupID === "geojson") {
            console.log("点击的是图层树的面", JSON.parse(e.UserData));
            store.dispatch("Sjsx/setIsShowBoune_act", true)
            store.dispatch("Sjsx/setBounceData_act", JSON.parse(e.UserData))

        }

        // 判断是选择工具的点还是线等
        if (store.state.Sjsx.toolsType == 'point' || store.state.Sjsx.toolsType == 'line') {
            // console.log(store.state.Sjsx.toolsType, e, "vuex里的toolsType");
            // MouseClickPoints.push(e.MouseClickPoint)
            // console.log(MouseClickPoints, "MouseClickPoints");
            // MouseClickPoints = []
            console.log("逻辑判断是选择工具的点还是线等")
            store.commit("Sjsx/setMouseClickPoints_mut", e.MouseClickPoint)
            console.log(store.state.Sjsx.mouseClickPoints, "mouseClickPoints");
        }

    }


    if (e.eventtype === "CameraMoving") {
        // 调用防抖处理函数
        handleCameraMoving(e);

        // 相机移动完成后重置isSetTwo为false
        setTimeout(() => {
            store.commit('LinkAgeStore/SetIsSetTwo', false);
        }, 200); // 稍微延长重置时间以确保防抖逻辑执行完毕

    }
//   LinkAgeStore.SetIsSetTwo(false)
   
    if (e.eventtype === "CameraTourFinished") {
        console.log("导览播放结束");
    }
     if( e.eventtype == "Measurement"){
       console.log(e)
     }
};
export default OnEvent;