/*
 * @Description: 
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-08-10 15:59:28
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-08-22 22:18:03
 */
import _ from "lodash";

export class PolylineClass {
    // 默认参数
    polylineOption = {
        id: '', //折线唯一标识id
        coordinates: [], //构成折线的坐标点数组
        color: [128 / 255, 0, 128 / 255, 1], //折线颜色
        style: 5, //折线样式 参考样式枚举：PolylineStyle
        thickness: 10, //折线宽度
        intensity: 10, //亮度
        flowRate: 0.5, //流速
        tiling: 0, //材质贴图平铺比例
        shape: 0, //折线类型 0：直线， 1：曲线
        depthTest: true, //是否做深度检测
        groupId: '',
        userData: null, //自定义数据
    };
    // 点位坐标数据
    coordinateArr = [];
    // 遍历点位坐标数据后得到得到点位对象数据
    polylineObjArr = [];
    // 识别id
    groudId = "";
    // 描述
    describe = "";
    constructor(coordinateArr, groudId, describe) {
        this.coordinateArr = coordinateArr;
        if (groudId) {
            this.groudId = groudId;
            this.polylineOption.groupId = groudId;
        }
        if (describe) {
            this.describe = describe;
        }
    }
    async add() {
        this.polylineObjArr = this.coordinateArr.map((item, index) => {
            const makerOpt = _.cloneDeep(this.polylineOption);
            makerOpt.id = this.groudId + this.describe + index;
            for (const key in item) {
                if (key !== 'groupId' && key !== 'userData') {
                    // 手动操作的属性不要赋值
                    makerOpt[key] = item[key];
                }
            }
            if (item.userData) makerOpt.userData = JSON.stringify(item.userData); //存在用户自定义数据时，属性赋值
            return makerOpt;
        });
        await __g.polyline.add(this.polylineObjArr);
    }
    async delete() {
        const ids = this.polylineObjArr.map((item) => item.id);
        await __g.polyline.delete(ids);
    }
}