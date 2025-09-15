/*
 * @Description:
 * @Version:
 * @Author: huangyongcong
 * @Date: 2022-07-01 17:32:53
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-07-23 11:29:39
 */
import _ from "lodash";

export class PolygonClass {
    // 默认参数
    polygonOption = {
        id: '',
        coordinates: [],
        color: [], //多边形的填充颜色
        frameThickness: 10, //边框厚度
        frameColor: 'RGB(255,0,0)', //边框颜色
        intensity: 1, //亮度
        style: 0, //单色 请参照API开发文档选取枚举
        depthTest: false, //是否做深度检测
        groupId: ''
    };
    // 点位坐标数据
    coordinateArr = [];
    // 遍历点位坐标数据后得到得到点位对象数据
    polygonObjArr = [];
    // 识别id
    groudId = "";
    // 描述
    describe = "";
    constructor(coordinateArr, groudId, describe) {
        this.coordinateArr = coordinateArr;
        if (groudId) {
            this.groudId = groudId;
            this.polygonOption.groupId = groudId;
        }
        if (describe) {
            this.describe = describe;
        }
    }
    async add() {
        //
        this.polygonObjArr = this.coordinateArr.map((item, index) => {
            const makerOpt = _.cloneDeep(this.polygonOption);
            makerOpt.id = this.groudId + this.describe + index;
            for (const key in item) {
                if (key !== "id" && key !== "groupId") {
                    // 手动操作的属性不要赋值
                    makerOpt[key] = item[key];
                }
            }
            return makerOpt;
        });
        await __g.polygon.add(this.polygonObjArr);
    }
    async delete() {
        //
        const ids = this.polygonObjArr.map((item) => item.id);
        await __g.polygon.delete(ids);
    }
}