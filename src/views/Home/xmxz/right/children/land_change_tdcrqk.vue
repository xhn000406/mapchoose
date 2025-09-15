<template>
  <div class="tdcrqk">
    <div class="tdcrqk_top">
      <div class="tdcrqk_top_text">土地出让情况</div>
      <el-switch
        v-model="switchValue"
        active-color="#409EFF"
        inactive-color="#d1d1d1"
        @change="switchChange"
        :disabled="isdisabled"
      >
      </el-switch>
    </div>
    <div class="tdcrqk_middle">
      <div class="tdcrqk_middle_button">
        <div
          class="tdcrqk_middle_button_image"
          :class="boxBlockItem == 1 ? 'image_active' : ''"
        >
          <div
            class="tdcrqk_middle_content"
            @click="box_blockClick(1)"
            v-if="parseFloat(areaDataHa)"
          >
            <div class="tdcrqk_middle_content_top">选址涉及已出让用地</div>
            <div class="tdcrqk_middle_content_bottom">
              {{ areaDataHa }} 公顷 (合 {{ areaDataMu }} 亩)
            </div>
          </div>
          <div v-else class="tdcrqk_middle_content">
            <div class="tdcrqk_middle_content_top">选址不涉及已出让用地</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import { getXzRegion } from "../../../../../api/connect.js";
import tableNames from "../../left/tableNames.json";
import { editMap } from "../../../../../utils/map.js";

export default {
  data() {
    return {
      boxBlockItem: 0,

      // 换算单位
      units: "",

      // 获取到占地面积的值
      areaDatas: "",

      // 获取到占地面积平方的值
      areaDataSquare: "",
      // 获取到占地面积亩的值
      areaDataMu: "",
      // 获取到占地面积公顷的值
      areaDataHa: "",

      //switch的值
      switchValue: false,
      isdisabled: false, //是否禁用

      // 土地出让情况图层的loading
      tdcrqkLoading: false,
    };
  },
  computed: {
    ...mapState("Sjsx", ["tdcrData", "unit", "isRegion"]),
  },
  mounted() {
    this.changeUnit();
  },
  methods: {
    ...mapActions({
      setTdcrqkLoading_act: "Sjsx/setTdcrqkLoading_act",
    }),
    // 判断选中了哪个盒子
    box_blockClick(val) {
      this.boxBlockItem = val;
    },

    // 改变单位，改变值
    changeUnit() {
      this.areaDataSquare = this.tdcrData.m2.toFixed(1); //获取到平方单位的数据
      this.areaDataMu = this.tdcrData.mu.toFixed(2); //获取到亩单位的数据
      this.areaDataHa = this.tdcrData.ha.toFixed(3); //获取到公顷单位的数据
    },

    // 点击后画面
    async getRegionData() {
      try {
        let temp = tableNames.find(
          (r) => r.layer_chinese_name === "截至2021年10月15日土地供应数据"
        );
        if (this.switchValue == true) {
          const result = await getXzRegion(this.isRegion, temp);
          const polygondata = [];
          const polylinedata = [];

          result.data.map((item, index) => {
            let itemJson = JSON.parse(item);
            const r = parseInt(temp.hex.substr(1, 2), 16) / 255;
            const g = parseInt(temp.hex.substr(3, 2), 16) / 255;
            const b = parseInt(temp.hex.substr(5, 2), 16) / 255;
            const colorArray = [r, g, b, 0.6];
            let o = {
              id: "polygon_" + temp.layer_english_name + "_" + index,
              coordinates: itemJson.geometry.coordinates,
              // color: [
              //   0.2784313725490196,
              //   0.8117647058823529,
              //   0.0745098039215686,
              //   0.7,
              // ], //多边形的填充颜色
              color: colorArray, //多边形的填充颜色

              frameColor: [1, 1, 0, 0.8], //边框颜色
              frameThickness: 2, //边框厚度
              intensity: 1, //亮度
              // style: window.PolygonStyle.SingleColor, //单色 请参照API开发文档选取枚举
              style: 10,
              depthTest: false, //是否做深度检测
              //   coordinateType: 1,
            };
            // if (this.XzTreeDataPolyon.indexOf(o.id) < 0) {
            //   this.XzTreeDataPolyon.push(o.id);
            // }
            polygondata.push(o);
            itemJson.geometry.coordinates.forEach((item) => {
              // console.log(item, "item");
              if (
                item instanceof Array &&
                item[0] instanceof Array &&
                item[0][0] instanceof Array
              ) {
                item.forEach((mon) => {
                  polylinedata.push({
                    id: "polyline_" + temp.layer_english_name + "_" + index,
                    coordinates: mon, //构成折线的坐标点数组
                    color: [1, 1, 1, 1], //折线颜色
                    style: 5, //折线样式 参考样式枚举：PolylineStyle
                    thickness: 5, //折线宽度
                    intensity: 1, //亮度
                    flowRate: 0.5, //流速
                    tiling: 0, //材质贴图平铺比例
                    shape: 0, //折线类型 0：直线， 1：曲线
                    depthTest: false, //是否做深度检测
                    coordinateType: 0,
                  });
                });
              } else {
                polylinedata.push({
                  id: "polyline_" + temp.layer_english_name + "_" + index,
                  coordinates: item, //构成折线的坐标点数组
                  color: [1, 1, 1, 1], //折线颜色
                  style: 5, //折线样式 参考样式枚举：PolylineStyle
                  thickness: 5, //折线宽度
                  intensity: 1, //亮度
                  flowRate: 0.5, //流速
                  tiling: 0, //材质贴图平铺比例
                  shape: 0, //折线类型 0：直线， 1：曲线
                  depthTest: false, //是否做深度检测
                  coordinateType: 0,
                });
              }
            });
          });
          // const polygon3ddata = result.data.map((item, index) => {
          //   let itemJson = JSON.parse(item);
          //   console.log(
          //     itemJson.geometry.coordinates,
          //     "itemJson.geometry.coordinates"
          //   );

          //   let o = {
          //     id: "polygon3d_" + temp.layer_english_name + "_" + index,
          //     coordinates: itemJson.geometry.coordinates,
          //     color: [1, 1, 1, 0.5], //颜色值
          //     height: 150, //3D多边形的高度
          //     intensity: 2.0, //亮度
          //     style: 2,
          //   };
          //   return o;
          // });

          temp["polygondata"] = polygondata;
          temp["polylinedata"] = polylinedata;

          // 调用一次性画3000条数据的方法
          await editMap(polylinedata, 1);
          await editMap(polygondata, 2);

          this.tdcrqkLoading = false;
          this.setTdcrqkLoading_act(this.tdcrqkLoading);
          // this.$store.dispatch("Sjsx/setTdcrqkLoading_act", this.tdcrqkLoading);

          // await window.__g.polyline.add(polylinedata);
          // await window.__g.polygon.add(polygondata);

          // await window.__g.polygon.focus(polygondata.map((r) => r.id));
        } else if (this.switchValue == false) {
          if (temp["polygondata"] && temp["polygondata"] instanceof Array) {
            // debugger;
            // window.__g.polygon.updateBegin();
            let polygondataIds = [];
            let polylinedataIds = [];

            temp["polygondata"].forEach((element) => {
              polygondataIds.push(element.id);
            });
            temp["polylinedata"].forEach((element) => {
              polylinedataIds.push(element.id);
            });
            await window.__g.polygon.delete(polygondataIds);
            await window.__g.polyline.delete(polylinedataIds);

            // window.__g.polygon.updateEnd();
            console.log("已经删除");
          }
        }
      } catch (error) {
        console.log(error);
        this.$message.error("服务器请求异常，图层加载失败！");
        this.switchValue = false; //请求失败后，将switch框设置为false
        this.tdcrqkLoading = false;
        this.setTdcrqkLoading_act(this.tdcrqkLoading); // 请求失败后，将loading窗关闭
      }
    },

    // switch的改变
    async switchChange(val) {
      console.log(val, "switch改变");
      this.isdisabled = true;
      if (val) {
        if (parseFloat(this.areaDataHa)) {
          this.tdcrqkLoading = true;
          this.setTdcrqkLoading_act(this.tdcrqkLoading);
          // this.$store.dispatch("Sjsx/setTdcrqkLoading_act", this.tdcrqkLoading);
          await this.getRegionData();
          // this.tdcrqkLoading = false;
          // this.$store.dispatch("Sjsx/setTdcrqkLoading_act", this.tdcrqkLoading);
        } else {
          this.$message.warning("选址不涉及，暂无图层")
          setTimeout(() => {
            this.switchValue = false
          }, 300);
        }
      } else {
        await this.getRegionData();
      }
      // this.switchValue = val;
      this.isdisabled = false;
    },
  },
  filters: {
    filterUnit(val) {
      if (val == "ha") {
        return "公顷";
      } else if (val == "mu") {
        return "亩";
      } else if (val == "m²") {
        return "平方米";
      }
    },
  },
  // watch:{
  //   AreaData:{
  //     handler(newval){
  //       console.log(newval,"面积的值");

  //     }
  //   }
  // }
};
</script>

<style lang="scss" scoped>
.tdcrqk {
  margin-top: 25px;
  .tdcrqk_top {
    display: flex;
    align-items: center;
    background: url("../../../../../assets/images/home/top.png");
    width: 440px;
    background-size: cover;
    .tdcrqk_top_text {
      padding-left: 16px;
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 20px;
      line-height: 24px;
      color: #ffffff;
      margin-right: 40px;
    }
  }
  .tdcrqk_middle {
    display: flex;
    flex-direction: column;
    padding-left: 15px;
    margin-top: 10px;
    .tdcrqk_middle_title {
    }
    .tdcrqk_middle_button {
      margin-top: 8px;
      display: flex;
      justify-content: center;
      width: 420px;
      .image_active {
        background: url("../../../../../assets/images/home/jianzhuBox.png");
        background-size: 100% 100%;
      }
      .tdcrqk_middle_button_image {
        width: 430px;
        height: 100px;
        .tdcrqk_middle_content {
          width: 430px;
          height: 100px;
          background: linear-gradient(180deg, #1f3e72 0%, #112650 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          border-radius: 4px;
          cursor: pointer;
          .tdcrqk_middle_content_top {
            font-family: OPPOSans;
            font-style: normal;
            font-weight: normal;
            font-size: 18px;
            line-height: 21px;
            color: rgba(255, 255, 255, 0.85);
            // padding-left: 20px;
          }
          .tdcrqk_middle_content_bottom {
            padding-top: 10px;
            font-family: HuXiaoBo-NanShen;
            font-style: normal;
            font-weight: normal;
            font-size: 20px;
            line-height: 19px;
            color: #83fae5;
            // padding-left: 20px;
          }
        }
      }
    }
  }
}
</style>
