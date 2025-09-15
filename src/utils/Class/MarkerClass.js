/*
 * @Description: 
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-09-19 10:02:54
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-09-19 10:05:54
 */
import _ from 'lodash'

/**
 * @description: 
 * @param {any} coordinateArr 坐标数组 tips: 对象属性要求和markerOption对象的属性一致
 * @param {string} groudId 识别组id
 * @param {string} describe 识别组描述
 * @return {*}
 */
export class MarkerClass {
    // 默认参数
    markerOption = {
        id: '',
        coordinate: [], //坐标位置
        coordinateType: 0, //默认0是投影坐标系，也可以设置为经纬度空间坐标系值为1
        anchors: [-16, 32], //锚点
        range: [0, 990000], //可视范围
        imagePath: HostConfig.Path + '/samples/images/tag.png', //显示图片路径
        // hoverImagePath: HostConfig.Path + '/samples/images/hilightarea.png',// 鼠标悬停时显示的图片路径
        imageSize: [82, 73], //图片的尺寸
        // hoverImageSize: [28, 28],//鼠标悬停时显示的图片尺寸
        fixedSize: false, //图片固定尺寸，取值范围：false 自适应，近大远小，true 固定尺寸，默认值：false 

        text: '', //显示的文字
        // useTextAnimation: true,//打开文字展开动画效果
        textRange: [0, 990000], //文本可视范围[近裁距离, 远裁距离]
        textOffset: [-5, 0], // 文本偏移
        textBackgroundColor: [0, 0, 0, 0], //文本背景颜色
        fontSize: 18, //字体大小
        fontOutlineSize: 1, //字体轮廓线大小
        fontColor: [1, 1, 1, 1], //字体颜色
        fontOutlineColor: Color.Black, //字体轮廓线颜色

        // popupURL: HostConfig.Path + '/samples/popup/interact.html',//弹窗HTML链接
        // popupBackgroundColor: [1.0, 1.0, 1.0, 0.5],//弹窗背景颜色
        // popupSize: [600, 400],//弹窗大小
        // popupOffset: [0, 0],//弹窗偏移

        showLine: false, //标注点下方是否显示垂直牵引线
        lineSize: [2, 100], //垂直牵引线宽度和高度[width, height]
        lineColor: Color.SpringGreen, //垂直牵引线颜色
        lineOffset: [0, 0], //垂直牵引线偏移

        // autoHidePopupWindow: true,//失去焦点后是否自动关闭弹出窗口
        autoHeight: true, // 自动判断下方是否有物体
        displayMode: 1, //显示模式 
        priority: 0, //避让优先级
        occlusionCull: true, //是否参与遮挡剔除
        groupId: "",
        userData: null, //自定义数据

    };
    // 点位坐标数据 
    coordinateArr = [];
    // 遍历点位坐标数据后得到得到点位对象数据
    mrkerObjArr = [];
    // 识别id
    groudId = "";
    // 描述
    describe = "";

    constructor(coordinateArr, groudId, describe, markerOption) {
        this.coordinateArr = coordinateArr;
        if (markerOption) {
            Object.keys(markerOption).forEach(key => {
                this.markerOption[key] = markerOption[key];
            })
        }
        if (groudId) {
            this.groudId = groudId;
            this.markerOption.groupId = groudId;
        }
        if (describe) {
            this.describe = describe;
        }
    }

    // 新增点位
    async add() {
            this.mrkerObjArr = this.coordinateArr.map((item, index) => {
                const makerOpt = _.cloneDeep(this.markerOption);
                makerOpt.id = this.groudId + this.describe + index;
                for (const key in item) {
                    if (key !== 'groupId' && key !== 'userData') { // 手动操作的属性不要赋值
                        makerOpt[key] = item[key];
                    }
                }
                if (item.userData) makerOpt.userData = JSON.stringify(item.userData); //存在用户自定义数据时，属性赋值
                return makerOpt;
            });
            await __g.marker.add(this.mrkerObjArr);
        }
        // 删除点位
    async delete() {
        const ids = this.mrkerObjArr.map((item) => item.id);
        await __g.marker.delete(ids);
    }
}