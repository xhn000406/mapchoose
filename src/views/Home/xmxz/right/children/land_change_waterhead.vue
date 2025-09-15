<template>
  <div class="waterhead">
    <div class="waterhead_top">
      <div class="waterhead_top_text">一级水源保护区</div>
      <el-switch
        v-model="switchValue"
        active-color="#409EFF"
        inactive-color="#d1d1d1"
        :disabled="isdisabled"
        @change="switchChange"
      >
      </el-switch>
    </div>
    <div class="waterhead_middle">
      <div class="waterhead_middle_button">
        <div
          class="waterhead_middle_button_image"
          :class="boxBlockItem == 1 ? 'image_active' : ''"
        >
          <div
            class="waterhead_middle_content"
            @click="box_blockClick(1)"
            v-if="areaDataHa"
          >
            <div class="waterhead_middle_content_top">
              选址涉及一级水源保护区
            </div>
            <div class="waterhead_middle_content_bottom">
              {{ areaDataHa }} 公顷 (合 {{ areaDataMu }} 亩)
            </div>
          </div>
          <div v-else class="waterhead_middle_content">
            <div class="waterhead_middle_content_top">
              选址不涉及一级水源保护区
            </div>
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

      // 一级水源图层的loading
      yjsyLoading: false,
    };
  },
  computed: {
    ...mapState("Sjsx", ["yjsyData", "unit", "isRegion"]),
  },
  mounted() {
    this.changeUnit();
  },
  methods: {
    ...mapActions({
      setYjsyLoading_act: "Sjsx/setYjsyLoading_act",
    }),
    // 判断选中了哪个盒子
    box_blockClick(val) {
      this.boxBlockItem = val;
    },

    // 改变单位，改变值
    changeUnit() {
      // // console.log(this.AreaData,"AreaData的值");
      // // console.log(this.unit,"unit的值");
      // if (this.unit == "m²") {
      //   this.areaDatas = this.yjsyData.m2; //改变值
      //   this.units = 'm²'  //改变单位
      // } else if (this.unit == "ha") {
      //   this.areaDatas = this.yjsyData.ha;
      //   this.units = '公顷'
      // } else if (this.unit == "mu") {
      //   this.areaDatas = this.yjsyData.mu;
      //   this.units = '亩'
      // }

      this.areaDataSquare = this.yjsyData.m2; //获取到平方单位的数据
      this.areaDataMu = this.yjsyData.mu; //获取到亩单位的数据
      this.areaDataHa = this.yjsyData.ha; //获取到公顷单位的数据
    },

    // 点击后画面
    async getRegionData() {
      try {
        let temp = tableNames.find(
          (r) => r.layer_chinese_name === "一级水源保护区"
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
              console.log(item, "item");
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
          //   // let o = {
          //   //   id: "polygon3d_" + temp.layer_english_name + "_" + index,
          //   //   coordinates: itemJson.geometry.coordinates,
          //   //   color: [1,1,1,0.5], //颜色值
          //   //   height: 150, //3D多边形的高度
          //   //   intensity: 2.0, //亮度
          //   //   style: 2,
          //   // };
          //   let o = {
          //     id: "polygon3d_" + temp.layer_english_name + "_" + index,
          //     coordinates: itemJson.geometry.coordinates,
          //     color: [1,1,1,0.5], //颜色值
          //     height: 150, //3D多边形的高度
          //     intensity: 2.0, //亮度
          //     style: 2,
          //   }

          // });
          temp["polygondata"] = polygondata;
          temp["polylinedata"] = polylinedata;

          // 调用一次性画3000条数据的方法
          await editMap(polylinedata, 1);
          await editMap(polygondata, 2);

          this.yjsyLoading = false;
          this.setYjsyLoading_act(this.yjsyLoading);
          // this.$store.dispatch("Sjsx/setYjsyLoading_act", this.yjsyLoading);

          // await window.__g.polyline.add(polylinedata);
          // await window.__g.polygon.add(polygondata);

          // await window.__g.polygon.focus(polygondata.map((r) => r.id));
        } else if (this.switchValue == false) {
          if (temp["polygondata"] && temp["polygondata"] instanceof Array) {
            // debugger;
            // window.__g.polygon.updateBegin();
            let polygondataIds = [];
            let polylineIds = [];

            temp["polygondata"].forEach((element) => {
              polygondataIds.push(element.id);
            });
            temp["polylinedata"].forEach((element) => {
              polylineIds.push(element.id);
            });
            await window.__g.polygon.delete(polygondataIds);
            await window.__g.polyline.delete(polylineIds);

            //  window.__g.polygon.updateEnd();
            console.log("已经删除");
          }
        }
      } catch (error) {
        console.log(error);
        this.$message.error("服务器请求异常，图层加载失败！");
        this.switchValue = false; //请求失败后，将switch框设置为false
        this.yjsyLoading = false;
        this.setYjsyLoading_act(this.yjsyLoading); // 请求失败后，将loading窗关闭
      }
    },

    // switch的改变
    async switchChange(val) {
      console.log(val, "switch改变");
      this.isdisabled = true;
      // this.switchValue = val;
      if (val) {
        // 当为true时
        if (this.areaDataHa) {     // 如果所选模块有数据时执行
          this.yjsyLoading = true;
          this.setYjsyLoading_act(this.yjsyLoading);
          await this.getRegionData();
        } else {    // 否则弹出提示
          this.$message.warning("选址不涉及，暂无图层")
          setTimeout(() => {
            this.switchValue = false; //请求失败后，将switch框设置为false
          }, 300);
        }
      } else {
        // 当为false时
        await this.getRegionData();
      }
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
.waterhead {
  margin-top: 25px;
  height: 160px;
  .waterhead_top {
    display: flex;
    align-items: center;
    background: url("../../../../../assets/images/home/top.png");
    width: 440px;
    background-size: cover;
    .waterhead_top_text {
      padding-left: 16px;
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 20px;
      line-height: 24px;
      color: #ffffff;
      margin-right: 20px;
    }
  }
  .waterhead_middle {
    display: flex;
    flex-direction: column;
    padding-left: 15px;
    margin-top: 10px;
    .waterhead_middle_title {
    }
    .waterhead_middle_button {
      margin-top: 8px;
      display: flex;
      justify-content: center;
      width: 420px;
      .image_active {
        background: url("../../../../../assets/images/home/jianzhuBox.png");
        background-size: 100% 100%;
      }
      .waterhead_middle_button_image {
        width: 430px;
        height: 100px;
        .waterhead_middle_content {
          width: 430px;
          height: 100px;
          background: linear-gradient(180deg, #1f3e72 0%, #112650 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          border-radius: 4px;
          cursor: pointer;
          .waterhead_middle_content_top {
            font-family: OPPOSans;
            font-style: normal;
            font-weight: normal;
            font-size: 18px;
            line-height: 21px;
            color: rgba(255, 255, 255, 0.85);
            // padding-left: 20px;
          }
          .waterhead_middle_content_bottom {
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
