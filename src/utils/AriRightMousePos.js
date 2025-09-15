/*
 * @Author: chenzhikun
 * @Date: 2022-05-26 15:20:47
 * @LastEditTime: 2022-10-31 17:02:14
 * @LastEditors: huangyongcong
 * @Description: 
 * @FilePath: \XMXZ_4526\src\utils\AriRightMousePos.js
 * 
 */
import store from '@/store'
import {
    drawElementPointLine,
    elementType
} from "./AriCityFeatureServerQuery"
import { clearBoundaryLine } from "@/utils/defaultLoading.js";

/**
 * @description:自定义包围盒查询
 * @param {*} id dom元素id
 */
const getMousePos = (id) => {
    document.getElementById(id);
    // 自定义body元素的鼠标事件处理函数
    document.body.oncontextmenu = (e) => {

        var ele = e || window.event;
        ele.preventDefault(); //阻止系统右键菜单 IE8-不支持

        // 显示自定义的菜单调整位置
        // let scrollTop = document.documentElement.scrollTop || document.body.scrollTop; // 获取垂直滚动条位置
        // let scrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft; // 获取水平滚动条位置

        // menu.style.display = 'block';
        // let x = e.clientX + scrollLeft + 'px';
        // let y = e.clientY + scrollTop + 'px';
        //锁定屏幕坐标
        if (store.state.MousePos.isLockShow) return
        store.commit("MousePos/setPointerEvent", e)
    }
}

/**
 * @description: 清除绘制要素
 * @param {*} 
 */
const clearDrawingElements = () => {
    __g.polygon.clear();
    // __g.polyline.clear();
    clearBoundaryLine(); // 清空所有线，然后增加边界线
    __g.marker.clear();
}

/**
 * @description:自定义包围盒查询
 * @param {*} 
 */
const customizedEncirclementBoxQuery = async() => {
    let lineType = 0; // 0：直线，1：曲线
    let buildType = 0; // 0：画多点线段，1：画多边形
    let color = "#FFFEEE"; // 绘制颜色
    await __g.editHelper.setParam(lineType, buildType, color); // 设置手绘参数
    await __g.editHelper.start(); // 开启手绘功能
}

/**
 * @description:结束绘制
 * @param {*}
 */
const endDrawing = async() => {
    let res = await __g.editHelper.finish(true);
    console.log(res, "----res2----");
    let o = {
        id: "endDrawing_polyline", //折线唯一标识id
        coordinates: res.coordinates, //构成折线的坐标点数组
        color: "#FF0000", //折线颜色
        style: 0, //折线样式 参考样式枚举：PolylineStyle
        thickness: 20, //折线宽度
        intensity: 0.8, //亮度
        flowRate: 0.5, //流速
        tiling: 0, //材质贴图平铺比例
        shape: 0, //折线类型 0：直线， 1：曲线
        depthTest: false, //是否做深度检测
    };
    await __g.polyline.add(o);
    //点、线要素查询
    if (elementType != "esriGeometryPolygon") {
        drawElementPointLine(res.coordinates)
    }
}

export {
    getMousePos,
    clearDrawingElements,
    customizedEncirclementBoxQuery,
    endDrawing
}