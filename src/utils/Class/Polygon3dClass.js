/*
 * @Description:
 * @Version:
 * @Author: huangyongcong
 * @Date: 2022-07-01 17:32:53
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-09-19 10:13:22
 */
import _ from "lodash";

export class Polygon3dClass {
    // 默认参数
    polygonOption = {
        id: "",
        coordinates: [],
        color: "RGB(255,0,0)", //颜色值
        height: 2000, //3D多边形的高度
        intensity: 4.0, //亮度
        style: 4, //3DPolygon的样式 请参照API开发文档选取枚举
        tillingX: 0, //可选，仅当3DPolygon的样式支持贴图显示，贴图横向平铺
        tillingY: 0, //可选，仅当3DPolygon的样式支持贴图显示，贴图纵向平铺
        groupId: "",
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
        await __g.polygon3d.add(this.polygonObjArr);
    }
    async delete() {
        const ids = this.polygonObjArr.map((item) => item.id);
        await __g.polygon3d.delete(ids);
    }
}