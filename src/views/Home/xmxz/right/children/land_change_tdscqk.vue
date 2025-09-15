<template>
  <div class="tdscqk">
    <div class="tdscqk_top">
      <div class="tdscqk_top_text">土地收储情况</div>
    </div>
    <div class="tdscqk_button">
      <div class="tdscqk_button_one">
        <div class="tdscqk_button_title">储备土地</div>
        <el-switch
          v-model="switchValue1"
          active-color="#409EFF"
          inactive-color="#d1d1d1"
          @change="switchChange1"
          :disabled="isdisabled"
        >
        </el-switch>
      </div>
      <div class="tdscqk_button_two">
        <div class="tdscqk_button_title">
          已签协议范围
        </div>
        <el-switch
          v-model="switchValue2"
          active-color="#409EFF"
          inactive-color="#d1d1d1"
          @change="switchChange2"
          :disabled="isdisabled"
        >
        </el-switch>
      </div>
    </div>
    <div class="tdscqk_middle">
      <div class="tdscqk_middle_button">
        <div
          class="tdscqk_middle_button_image"
          :class="boxBlockItem == 0 ? 'image_active' : ''"
        >
          <div
            class="tdscqk_middle_content"
            @click="box_blockClick(0)"
            v-if="parseFloat(tdscData.areaRatio.value)"
            :style="{
              background:
                boxBlockItem == 0
                  ? 'linear-gradient(180deg, rgba(255, 255, 255, 5e-05) 0%, rgba(33, 136, 205, 0.5) 99.13%), linear-gradient(180deg, #1F3E72 0%, #112650 100%)'
                  : 'linear-gradient(180deg, #1f3e72 0%, #112650 100%)',
            }"
          >
            <div class="tdscqk_middle_content_top">已签订征地协议</div>
            <div class="tdscqk_middle_content_bottom">
              <div class="tdscqk_middle_content_bottom_one">
                {{ tdscData.areaHa.value }} 公顷 (合
                {{ tdscData.areaMu.value }} 亩)
              </div>
              <div class="tdscqk_middle_content_bottom_two">
                占比 {{ tdscData.areaRatio.value }}%
              </div>
            </div>
          </div>
          <div v-else class="tdscqk_middle_content">
            <div class="tdscqk_middle_content_top">已签订征地协议</div>
            <div class="tdscqk_middle_content_bottom">暂无数据</div>
          </div>
        </div>

        <div
          class="tdscqk_middle_button_image"
          :class="boxBlockItem == 1 ? 'image_active' : ''"
        >
          <div
            class="tdscqk_middle_content"
            @click="box_blockClick(1)"
            v-if="parseFloat(tdscData.overRatio.value)"
            :style="{
              background:
                boxBlockItem == 1
                  ? 'linear-gradient(180deg, rgba(255, 255, 255, 5e-05) 0%, rgba(33, 136, 205, 0.5) 99.13%), linear-gradient(180deg, #1F3E72 0%, #112650 100%)'
                  : 'linear-gradient(180deg, #1f3e72 0%, #112650 100%)',
            }"
          >
            <div class="tdscqk_middle_content_top">
              已签订征地协议(已收储)
            </div>
            <div class="tdscqk_middle_content_bottom">
              <div class="tdscqk_middle_content_bottom_one">
                {{ tdscData.overHa.value }} 公顷 (合
                {{ tdscData.overMu.value }} 亩)
              </div>
              <div class="tdscqk_middle_content_bottom_two">
                占比 {{ tdscData.overRatio.value }}%
              </div>
            </div>
          </div>
          <div v-else class="tdscqk_middle_content">
            <div class="tdscqk_middle_content_top">已签订征地协议(已收储)</div>
            <div class="tdscqk_middle_content_bottom">暂无数据</div>
          </div>
        </div>

        <div
          class="tdscqk_middle_button_image"
          :class="boxBlockItem == 2 ? 'image_active' : ''"
        >
          <div
            class="tdscqk_middle_content"
            @click="box_blockClick(2)"
            v-if="parseFloat(tdscData.notOverRatio.value)"
            :style="{
              background:
                boxBlockItem == 2
                  ? 'linear-gradient(180deg, rgba(255, 255, 255, 5e-05) 0%, rgba(33, 136, 205, 0.5) 99.13%), linear-gradient(180deg, #1F3E72 0%, #112650 100%)'
                  : 'linear-gradient(180deg, #1f3e72 0%, #112650 100%)',
            }"
          >
            <div class="tdscqk_middle_content_top">
              已签订征地协议(未收储)
            </div>
            <div class="tdscqk_middle_content_bottom">
              <div class="tdscqk_middle_content_bottom_one">
                {{ tdscData.notOverHa.value }} 公顷 (合
                {{ tdscData.notOverMu.value }} 亩)
              </div>
              <div class="tdscqk_middle_content_bottom_two">
                占比
                {{
                  (tdscData.areaRatio.value - tdscData.overRatio.value).toFixed(
                    1
                  )
                }}%
              </div>
            </div>
          </div>
          <div v-else class="tdscqk_middle_content">
            <div class="tdscqk_middle_content_top">已签订征地协议(未收储)</div>
            <div class="tdscqk_middle_content_bottom">暂无数据</div>
          </div>
        </div>

        <div
          class="tdscqk_middle_button_image"
          :class="boxBlockItem == 3 ? 'image_active' : ''"
        >
          <div
            class="tdscqk_middle_content"
            @click="box_blockClick(3)"
            v-if="parseFloat(tdscData.otherAreaRatio.value)"
            :style="{
              background:
                boxBlockItem == 3
                  ? 'linear-gradient(180deg, rgba(255, 255, 255, 5e-05) 0%, rgba(33, 136, 205, 0.5) 99.13%), linear-gradient(180deg, #1F3E72 0%, #112650 100%)'
                  : 'linear-gradient(180deg, #1f3e72 0%, #112650 100%)',
            }"
          >
            <div class="tdscqk_middle_content_top">其他</div>
            <div class="tdscqk_middle_content_bottom">
              <div class="tdscqk_middle_content_bottom_one">
                {{ tdscData.otherAreaHa.value }} 公顷 (合
                {{ tdscData.otherAreaMu.value }} 亩)
              </div>
              <div class="tdscqk_middle_content_bottom_two">
                占比 {{ (100 - tdscData.areaRatio.value).toFixed(1) }}%
              </div>
            </div>
          </div>
          <div v-else class="tdscqk_middle_content">
            <div class="tdscqk_middle_content_top">其他</div>
            <div class="tdscqk_middle_content_bottom">暂无数据</div>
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

      //switch的值
      switchValue1: false, // 储备土地
      switchValue2: false, // 已签协议范围

      isdisabled: false, //是否禁用

      // 土地收储情况图层的loading
      // 储备土地
      cbtdLoading: false,
      // 已签协议范围
      yqxyfwLoading: false,
    };
  },
  computed: {
    ...mapState("Sjsx", ["tdscData", "isRegion"]),
  },
  mounted() {},
  methods: {
    ...mapActions({
      setCbtdLoading_act: "Sjsx/setCbtdLoading_act",
      setYqxyfwLoading_act: "Sjsx/setYqxyfwLoading_act",
    }),
    // 判断选中了哪个盒子
    box_blockClick(val) {
      this.boxBlockItem = val;
    },

    // 点击后画面 （储备土地）
    async getRegionDataOne() {
      try {
        let temp = tableNames.find(
          (r) => r.layer_chinese_name === "储备土地"
        );
        if (this.switchValue1 == true) {
          const result = await getXzRegion(this.isRegion, temp);
          console.log(result, "---result----");
          
          // 在这里判断result的值是否为空，如果为空的话就不打开图层
          if (result.data.length <= 0) {
            this.$message.warning("选址不涉及，暂无图层");
            setTimeout(() => {
              this.switchValue1 = false;
            }, 300);
            this.cbtdLoading = false;
            this.setCbtdLoading_act(this.cbtdLoading);
            return console.log("图层无数据");
          }

          console.log("图层有数据");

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
            itemJson.geometry.coordinates &&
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

          this.cbtdLoading = false;
          this.setCbtdLoading_act(this.cbtdLoading);
          // this.$store.dispatch("Sjsx/setCbtdLoading_act", this.cbtdLoading);

          // await window.__g.polyline.add(polylinedata);
          // await window.__g.polygon.add(polygondata);

          // await window.__g.polygon.focus(polygondata.map((r) => r.id));}
        } else if (this.switchValue1 == false) {
          if (temp["polygondata"] && temp["polygondata"] instanceof Array) {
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

            // window.__g.polygon.updateEnd();
            console.log("已经删除");
          }
        }
      } catch (error) {
        console.log(error);
        this.$message.error("服务器请求异常，图层加载失败！");
        this.switchValue1 = false; //请求失败后，将switch框设置为false
        this.cbtdLoading = false;
        this.setCbtdLoading_act(this.cbtdLoading); // 请求失败后，将loading窗关闭
      }
    },

    // 点击后画面 （已签协议范围）
    async getRegionDataTwo() {
      try {
        let temp = tableNames.find(
          (r) => r.layer_chinese_name === "已签协议范围"
        );
        if (this.switchValue2 == true) {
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
            itemJson.geometry.coordinates &&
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

          this.yqxyfwLoading = false;
          this.setYqxyfwLoading_act(this.yqxyfwLoading);
          // this.$store.dispatch("Sjsx/setYqxyfwLoading_act", this.yqxyfwLoading);

          // await window.__g.polyline.add(polylinedata);
          // await window.__g.polygon.add(polygondata);

          // await window.__g.polygon.focus(polygondata.map((r) => r.id));
        } else if (this.switchValue2 == false) {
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

            // window.__g.polygon.updateEnd();
            console.log("已经删除");
          }
        }
      } catch (error) {
        console.log(error);
        this.$message.error("服务器请求异常，图层加载失败！");
        this.switchValue2 = false; //请求失败后，将switch框设置为false
        this.yqxyfwLoading = false;
        this.setYqxyfwLoading_act(this.yqxyfwLoading); // 请求失败后，将loading窗关闭
      }
    },

    // switch的改变(储备土地)
    async switchChange1(val) {
      console.log(val, "switch1改变");
      this.isdisabled = true;

      // this.switchValue1 = val;
      if (val) {
        this.cbtdLoading = true;
        this.setCbtdLoading_act(this.cbtdLoading);
        // this.$store.dispatch("Sjsx/setCbtdLoading_act", this.cbtdLoading);
        await this.getRegionDataOne();
        // this.cbtdLoading = false;
        // this.$store.dispatch("Sjsx/setCbtdLoading_act", this.cbtdLoading);

        // if (this.tdscData.areaRatio.value) {
        //   this.cbtdLoading = true;
        //   this.setCbtdLoading_act(this.cbtdLoading);
        //   // this.$store.dispatch("Sjsx/setCbtdLoading_act", this.cbtdLoading);
        //   await this.getRegionDataOne();
        //   // this.cbtdLoading = false;
        //   // this.$store.dispatch("Sjsx/setCbtdLoading_act", this.cbtdLoading);
        // } else {
        //   this.$message.warning("选址不涉及，暂无图层");
        //   setTimeout(() => {
        //     this.switchValue1 = false;
        //   }, 300);
        // }
      } else {
        await this.getRegionDataOne();
      }
      this.isdisabled = false;
    },

    // switch的改变(已签协议范围)
    async switchChange2(val) {
      console.log(val, "switch2改变");
      this.isdisabled = true;
      // this.switchValue2 = val;
      if (val) {
        if (this.tdscData.areaRatio.value) {
          this.yqxyfwLoading = true;
          this.setYqxyfwLoading_act(this.yqxyfwLoading);
          // this.$store.dispatch("Sjsx/setYqxyfwLoading_act", this.yqxyfwLoading);
          await this.getRegionDataTwo();
          // this.yqxyfwLoading = false;
          // this.$store.dispatch("Sjsx/setYqxyfwLoading_act", this.yqxyfwLoading);
        } else {
          this.$message.warning("选址不涉及，暂无图层");
          setTimeout(() => {
            this.switchValue2 = false;
          }, 300);
        }
      } else {
        await this.getRegionDataTwo();
      }
      this.isdisabled = false;
    },
  },
};
</script>

<style lang="scss" scoped>
.tdscqk {
  margin-top: 25px;
  .tdscqk_top {
    background: url("../../../../../assets/images/home/top.png");
    width: 440px;
    background-size: cover;
    .tdscqk_top_text {
      padding-left: 16px;
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 20px;
      line-height: 24px;
      color: #ffffff;
    }
  }
  .tdscqk_button {
    display: flex;
    margin-left: 10px;
    margin-top: 15px;
    .tdscqk_button_one {
      display: flex;
      align-items: center;
      margin-right: 130px;
    }
    .tdscqk_button_two {
      display: flex;
      align-items: center;
    }
    .tdscqk_button_title {
      margin-right: 8px;
    }
  }
  .tdscqk_middle {
    display: flex;
    flex-direction: column;
    padding-left: 15px;
    margin-top: 10px;
    .tdscqk_middle_title {
    }
    .tdscqk_middle_button {
      margin-top: 8px;
      display: flex;
      justify-content: center;
      width: 420px;
      flex-wrap: wrap;
      .image_active {
        background: url("../../../../../assets/images/home/jianzhuBox.png");
        background-size: 100% 100%;
      }
      .tdscqk_middle_button_image {
        width: 430px;
        height: 115px;
        margin-bottom: 15px;
        .tdscqk_middle_content {
          width: 430px;
          height: 115px;
          background: linear-gradient(180deg, #1f3e72 0%, #112650 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-radius: 4px;
          cursor: pointer;
          margin-bottom: 15px;
          .tdscqk_middle_content_top {
            font-family: OPPOSans;
            font-style: normal;
            font-weight: normal;
            font-size: 18px;
            line-height: 21px;
            color: rgba(255, 255, 255, 0.85);
            // padding-left: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .tdscqk_middle_content_bottom {
            padding-top: 8px;
            font-family: HuXiaoBo-NanShen;
            font-style: normal;
            font-weight: normal;
            font-size: 20px;
            line-height: 19px;
            color: #83fae5;
            // padding-left: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            .tdscqk_middle_content_bottom_one {
              padding-top: 5px;
            }
            .tdscqk_middle_content_bottom_two {
              padding-top: 10px;
            }
          }
        }
      }
    }
  }
}
</style>
