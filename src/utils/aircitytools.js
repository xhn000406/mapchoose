let PolylineList = []
let polygonList = []
let markerIds = []
let markerDates = []
/* 测量的方法：垂直测量/直线测量/地表面积/坐标点 */
const measurement = async (type) => {
    await __g.tools.setMeasurement(type, {
        pointSize: 30,
        textColor: [1, 1, 0, 1],
        pointColor: [0, 0, 1, 0.3],
        lineColor: [1, 0, 0, 1],
        areaColor: [0, 1, 0, 0.3],
        showCoordinateText: false,
    });
    __g.tools.startMeasurement();
};

/* 等高线分析方法 */
const contourLineAnalysis = async () => {
    __g.tools.startContourLineAnalysis({
        isShowContourPlane: true, //是否显示等高面，{boolean}，默认值：true
        contourPlaneOpacity: 1, //等高面颜色不透明度，仅当isShowContourPlane设置为true时生效，{number}，取值范围：[0~1]，默认值：1
        isShowContourLine: true, //是否显示等高线，{boolean}，默认值：true
        contourLineColor: [1, 1, 1, 1], //等高线颜色值，仅当isShowContourLine设置为true时生效，{Color}，默认值：[1,1,1,1]
        contourLineSpacing: 20, //等高线的间距，仅当isShowContourLine设置为true时生效，{number}，单位：米，默认值：20米
        contourLineRangeMax: 1000000, //等高线最大可视高度，{number}，单位：米，默认值：1000000米
        contourLineRangeMin: -1000000, //等高线最小可视高度，{number}，单位：米，默认值：-1000000米
    });
};

/* 填挖方分析方法 */
const cutFillAnalysis = async () => {
    __g.tools.startCutFillAnalysis({
        height: 100, //高度 米
        gridSize: 20, //网格大小
        lineThickness: 1, //宽度
        pointSize: 5, //点的大小
        gridLineThickness: 1, //网格线的宽度
        cutLineColor: [1, 0, 0, 1], //挖方线的颜色
        fillLineColor: [0, 1, 0, 1], //填方线的颜色
        cutPointColor: [0, 0, 0, 1], //挖方点的颜色
        fillPointColor: [0, 0, 1, 1], //填方点的颜色
        gridColor: [0, 1, 1, 1], //网格线的颜色
    });
};

/* 日照分析方法 */
const sunShineAnalysis = async () => {
    __g.tools.startSunshineAnalysis({
        year: 2022, //年，取值范围：[1970~至今年份]，默认值：当前日期
        month: 1, //月，取值范围：[1~12]，默认值：当前日期
        day: 12, //日，取值范围：[1~31]，默认值：当前日期
        spacing: -1, //间距，取值范围：[任意负数~任意正数]，默认值：-1米
        undersideHeight: 0, //底面高度，取值范围：[任意负数~任意正数]，默认值：0米
        height: 5000, //高度，取值范围：[0~任意正数]，默认值：5000米
        sphereRadius: 10, //日照效果球半径，取值范围：[0~任意正数]
    });
};

/* 通视分析方法 */
const visiblityAnalysis = async () => {
    __g.tools.startVisiblityAnalysis({
        height: 1.8, //视点高度（距离场景交互所拾取点的高度）
        visibleColor: [0, 1, 0, 1], //可见区域的颜色，默认值：红色
        invisibleColor: [1, 0, 1, 1], //不可见区域的颜色，默认值：绿色
    });
};

/* 添加/删除marker */
const addMarker = async (res) => {
    //获取当前时间戳
    let time = new Date().getTime();
    res.coordinates.map((ele, index) => {
        let o = {
            id: "marker" + index + "-" + time,
            coordinate: ele, //坐标位置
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
        markerIds.push(o.id)
        markerDates.push(o)
    })
    __g.marker.add(markerDates)
    __g.marker.focusAll(0, 2);
};

/**
 * @description: 删除marker
 * @param {*}
 */
const deleteMarker = async () => {
    __g.marker.delete(markerIds)
}

/* 添加/删除polyline及聚焦 */
const addPolyline = async (res, type) => {
    //获取当前时间戳
    let time = new Date().getTime();
    let o = {
        id: "polyline" + "_" + time, //折线唯一标识id
        coordinates: res.coordinates, //构成折线的坐标点数组
        color: "#FF0000", //折线颜色
        style: 0, //折线样式 参考样式枚举：PolylineStyle
        thickness: 100, //折线宽度
        intensity: 0, //亮度
        flowRate: 0.5, //流速
        tiling: 0, //材质贴图平铺比例
        shape: 0, //折线类型 0：直线， 1：曲线
        depthTest: false, //是否做深度检测
    };
    if (type == "add") {
        // await __g.polyline.delete(o.id);
        await __g.polyline.add(o);
        await PolylineList.push(o.id);
        await __g.polyline.focus(o.id);
    } else if (type == "del" && PolylineList.length > 0) {
        for (let i in PolylineList) {
            await __g.polyline.delete(PolylineList[i])
        }
    }
};

/* 添加/删除polygon及聚焦 */
const addPolygon = async (res, type) => {
    //获取当前时间戳
    let time = new Date().getTime();
    let i = {
        id: "polygon" + "_" + time,
        coordinates: res.coordinates,
        color: Color.Red, //多边形的填充颜色
        frameColor: Color.Blue, //边框颜色
        frameThickness: 5, //边框厚度
        intensity: 1, //亮度
        style: PolygonStyle.SingleColor, //单色 请参照API开发文档选取枚举
        depthTest: false //是否做深度检测
    };
    if (type == "add") {
        // await __g.polygon.delete(i.id)
        await __g.polygon.add(i);
        await polygonList.push(i.id);
        await __g.polygon.focus(i.id);
    } else if (type == "del" && polygonList.length > 0) {
        for (let i in polygonList) {
            await __g.polygon.delete(polygonList[i])
        }
    }
};

/* 添加/删除辐射圈 */
const addRadiationPoint = async (res, type) => {
    let radiationIds = []
    let radiationDates = []
    res.coordinates.map((ele, index) => {
        let k = {
            id: "radiationPoint" + index,
            coordinate: ele, //辐射圈坐标位置
            radius: 800, //辐射半径
            rippleNumber: 5, //波纹数量
            color: [0.28, 0.83, 0.86, 0.8], //颜色
            intensity: 0.8, //亮度
            autoHeight: false, //自动判断下方是否有物体 
        }
        radiationIds.push(k.id);
        radiationDates.push(k)
    })
    if (type == "add") {
        await __g.radiationPoint.delete(radiationIds);
        __g.radiationPoint.add(radiationDates)
        __g.radiationPoint.focusAll(); // 聚焦
    } else if (type == "del") {
        await __g.radiationPoint.delete(radiationIds);
    }

};

/* 开启手动绘制功能 */
const startEditHelper = async () => {
    let lineType = 0; // 0：直线，1：曲线
    let buildType = 0; // 0：画多点线段，1：画多边形
    let color = "#FFFEEE"; // 绘制颜色
    await __g.editHelper.setParam(lineType, buildType, color); // 设置手绘参数
    await __g.editHelper.start(); // 开启手绘功能
}

export {
    measurement,
    contourLineAnalysis,
    cutFillAnalysis,
    sunShineAnalysis,
    visiblityAnalysis,
    addMarker,
    deleteMarker,
    addPolyline,
    addPolygon,
    addRadiationPoint,
    startEditHelper

}