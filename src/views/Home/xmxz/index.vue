<!--
 * @Author: your name
 * @Date: 2021-11-19 21:19:33
 * @LastEditTime: 2022-10-31 15:33:28
 * @LastEditors: huangyongcong
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \XMXZ_4526\src\views\Home\xmxz\index.vue
-->
<template>
  <div class="xz">
    <!-- <Xmxz /> -->
    <!-- <Rixmxz /> -->
    <transition
      name="custom-classes-transition"
      enter-active-class="animated fadeInLeft"
      leave-active-class="animated fadeOutLeft"
    >
      <div class="tools">
        <div
          class="tools_icon"
          @click="toolsClick(0)"
          :class="toolsActive == 0 ? 'tools_icon_active' : ''"
        >
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-celiang"></use>
          </svg>
          <div class="tools_text">测量</div>
        </div>

        <div
          class="tools_icon"
          @click="toolsClick(1)"
          :class="toolsActive == 1 ? 'tools_icon_active' : ''"
        >
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-fenxi"></use>
          </svg>
          <div class="tools_text">分析</div>
        </div>

        <div
          class="tools_icon"
          @click="toolsClick(2)"
          :class="toolsActive == 2 ? 'tools_icon_active' : ''"
        >
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-zhuanyeziyuanku"></use>
          </svg>
          <div class="tools_text">绘制</div>
        </div>

        <div
          class="tools_icon"
          @click="toolsClick(3)"
          :class="toolsActive == 3 ? 'tools_icon_active' : ''"
        >
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-zhuanyeziyuanku"></use>
          </svg>
          <div class="tools_text">查询</div>
        </div>
      </div>
    </transition>

    <!-- <transition
      name="custom-classes-transition"
      enter-active-class="animated fadeInUp"
      leave-active-class="animated fadeOutDown"
    > -->
    <div class="tools_two" id="tools_twoId">
      <div
        class="tools_two_item"
        v-for="(item, index) in toolsTwoName"
        :key="index"
        :class="secondToolsActiveNum == index ? 'tools_two_item_active' : ''"
        @click="secondToolsClick(item.name, index)"
      >
        {{ item.name }}
      </div>
      <div class="confirm" @click="confirmClick()" v-show="confirmActive">
        确认
      </div>
    </div>
    <!-- </transition> -->

    <!-- 三级工具栏 -->
    <!-- <div class="tools_three" id="tools_threeId">
      <div
        class="tools_three_item"
        v-for="(item, index) in toolsThreeName"
        :key="index"
        :class="thirdToolsActiveNum == index ? 'tools_three_item_active' : ''"
      >
        {{ item.name }}
      </div>
    </div> -->

    <transition
      name="custom-classes-transition"
      enter-active-class="animated fadeInLeft"
      leave-active-class="animated fadeOutLeft"
    >
      <Xmxz v-show="IsShowXmxz" />
    </transition>

    <transition
      name="custom-classes-transition"
      enter-active-class="animated fadeInRight"
      leave-active-class="animated fadeOutRight"
    >
      <Rixmxz v-show="IsShowXmxz" />
    </transition>
    <transition
      name="custom-classes-transition"
      enter-active-class="animated fadeInRight"
      leave-active-class="animated fadeOutRight"
    >
      <div v-if="tuliData && tuliData.length > 0" class="tuli" id="TuLi">
        <Tuli />
      </div>
    </transition>

    <div class="showBackBtn  back-arrow" @click="showBackBtn"></div>

    <!-- <button class="ShowPanelBtn" >面板</button> -->
     <div class="controller-tool">
    <div @click="ShowPanel" class="ShowPanelBtn">
      <!-- spin="true" rotate="90" -->
      <!-- <a-icon
        :style="{ fontSize: '30px', color: '#fff' }"
        type="fullscreen-exit"
        v-if="IsShowXmxz"
      />
      <a-icon
        :style="{ fontSize: '30px', color: '#fff' }"
        type="fullscreen"
        v-if="!IsShowXmxz"
      /> -->
      <svg
        v-show="!IsShowXmxz"
        class="icon"
        aria-hidden="true"
        style="font-size: 30px"
      >
        <use xlink:href="#icon-fullscreen"></use>
      </svg>
      <svg
        v-show="IsShowXmxz"
        class="icon"
        aria-hidden="true"
        style="font-size: 30px"
      >
        <use xlink:href="#icon-fullscreen-exit"></use>
      </svg> 

  
             
       

     <!-- <i class="icon-fullscreen-exit" :style="{ fontSize: '30px', color: '#fff' }" v-if="IsShowXmxz"></i>
      <i class="icon-fullscreen" :style="{ fontSize: '10px', color: '#fff' }" v-if="!IsShowXmxz"></i>  -->
    </div>
    <div class="ShowPanelBtn" @click="hanldeFullController" >
          <img class="icon" style="font-size: 30px" src="../../../assets/images/home/open.png" alt="">
    </div>
       <div class="ShowPanelBtn" @click="jumpWebgl">
      <img src="../../../assets/images/home/webgl.png" alt="" style="font-size: 30px;height: 30px; width: 30px;" />
    </div>
    </div>
     <!-- <div class="quanping" v-show="!flag">
      <img
        src="../../../assets/images/home/open.png"
        class="quanping"
        @click="openFull"
        alt=""
      />
    </div>
    <div class="zhongping" v-show="flag">
      <img
        src="../../../assets/images/home/close.png"
        class="zhongping"
        @click="closeFull"
        alt=""
      />
    </div> -->
    <Bounce v-if="IsShowBoune" />
    <Photo v-if="PhotoShow" />
    <router-view />
  </div>
</template>

<script>
import Xmxz from "./left/xmxz.vue";
import Bounce from "./bounced/Bounce.vue";

import Rixmxz from "./right/rixmxz.vue";
import { mapState, mapMutations, mapActions } from "vuex";
import Tuli from "./right/tuli.vue";
import {
  measurement,
  contourLineAnalysis,
  cutFillAnalysis,
  sunShineAnalysis,
  visiblityAnalysis,
  addMarker,
  addPolyline,
  addPolygon,
  addRadiationPoint,
  startEditHelper,
  deleteMarker,
} from "../../../utils/aircitytools.js";
// import { getGeoSceneTokenValue } from "@/utils/defaultLoading.js";
import Photo from "@/components/photo/index.vue";
export default {
  data() {
    return {
      // IsShowBoune: false,
      // 判断选中了哪个一级工具标题
      toolsActive: -1,

      // 二级工具栏里的工具名
      toolsTwoName: [
        {
          name: "画点",
        },
        {
          name: "画线",
        },
        {
          name: "画面",
        },
      ],
        flag: false,
      // 是否显示二级工具栏的active
      secondToolsActive: false,

      // 二级工具栏里的active
      secondToolsActiveNum: -1,

      // 保存二级工具栏里选中的工具
      secondToolsName: "",

      // 判断是否要显示确认按钮(目前只在资源中存在有确认按钮)
      confirmActive: false,

      // 三级工具栏里的工具名
      toolsThreeName: [
        {
          name: "箭头",
        },
        {
          name: "流动线",
        },
        {
          name: "光流",
        },
        {
          name: "贴地线",
        },
      ],

      // 三级工具栏里的active
      thirdToolsActiveNum: -1,
    };
  },
  computed: {
    ...mapState("Sjsx", [
      "tuliData",
      "IsShowXmxz",
      "IsShowBoune",
      "toolsType",
      "mouseClickPoints",
    ]),
    ...mapState("AriCityQuery", ["isLayerShow"]),
    ...mapState("PanoramaPhoto", {
      PhotoShow: "dialogVisible",
    }),
  },
  methods: {
    // BouneClick() {
    //     if (this.IsShowXmxz == true) {
    //         this.IsShowBoune = true

    //     } else {
    //         this.IsShowBoune = false

    //     }
    //     console.log(1111111111);
    // },
    jumpWebgl(){
window.location.href =webglUrl
    },
    ...mapActions({
      setToolsType_act: "Sjsx/setToolsType_act",
    }),
    ...mapMutations("Sjsx", ["setIsShowXmxz", "setMouseClickPoints_mut","setIsShowXmxzVal"]),
    ShowPanel() {
      this.setIsShowXmxz();
      //   console.log(this.IsShowXmxz,"this.IsShowXmxz的值");
      const el = document.getElementById("TuLi");
      if (this.IsShowXmxz == false && this.tuliData) {
        console.log("图例收到最右侧");
        // console.log(el.style.width,"el.width");
        // el.className = "tuli fadeout";
        // el.style.left = "85%";
      

      } else if (this.IsShowXmxz == true && this.tuliData) {
        console.log("图例回到原来位置");
        // el.className = "tuli fadein";
        // el.style.left = "63.4%";
          if(!this.flag){
           parent.postMessage(
          {
      type: "openFullscreen",
      param: null,
      callback: null,
        },
         "*"
          );    
        this.flag = true
         console.log('点击开启')
        }

      }
    },

    // 工具栏的一级按钮
    async toolsClick(index) {
      this.secondToolsActiveNum = -1; // 将二级工具栏的选中状态设为空
      const elDom = document.getElementById("tools_twoId"); // 获取到dom元素
      this.$store.commit("AriCityQuery/setIsLayerShow", false);
      console.log(elDom, "elDom");

      if (this.toolsActive == index) {
        this.toolsActive = -1; // 一级工具栏的点选状态设为都不选
        this.secondToolsActive = false; // 隐藏二级工具栏
        setTimeout(() => {
          this.confirmActive = false; // 隐藏确认按钮
        }, 500);
        elDom.className = "tools_two fadeouts";
        elDom.style.bottom = "-10%";
      } else {
        this.toolsActive = index; // 一级工具栏的选中状态
        switch (index) {
          case 0: {
            console.log("点击了测量");
            this.secondToolsActive = true; // 显示二级工具栏
            this.confirmActive = false; // 隐藏确认按钮
            elDom.className = "tools_two fadeins";
            elDom.style.bottom = "10%";
            console.log("二级工具栏打开了");
            this.toolsTwoName = [
              {
                name: "直线测量",
              },
              {
                name: "垂直测量",
              },
              {
                name: "地表面积",
              },
              {
                name: "坐标点",
              },
            ];
            break;
          }
          case 1: {
            console.log("点击了分析");
            this.secondToolsActive = true; // 显示二级工具栏
            this.confirmActive = false; // 隐藏确认按钮
            elDom.className = "tools_two fadeins";
            elDom.style.bottom = "10%";
            console.log("二级工具栏打开了");
            this.toolsTwoName = [
              {
                name: "等高线分析",
              },
              {
                name: "填挖方分析",
              },
              {
                name: "日照分析",
              },
              {
                name: "通视分析",
              },
            ];
            break;
          }
          case 2: {
            console.log("点击了资源库");
            this.confirmActive = true; // 显示确认按钮
            this.secondToolsActive = true; // 显示二级工具栏
            elDom.className = "tools_two fadeins";
            elDom.style.bottom = "10%";
            this.toolsTwoName = [
              {
                name: "画点",
              },
              {
                name: "画线",
              },
              {
                name: "画面",
              },
              {
                name: "辐射圈",
              },
            ];
            break;
          }
          case 3: {
            this.secondToolsActive = true; // 显示二级工具栏
            this.confirmActive = false; // 隐藏确认按钮
            elDom.className = "tools_two fadeins";
            elDom.style.bottom = "10%";
            console.log("二级工具栏打开了");
            this.toolsTwoName = [
              {
                name: "开启服务查询",
              },
            ];
          }
        }
      }

      // 点击一级菜单工具栏时都先清空工具里的三维内容
      this.setMouseClickPoints_mut(); // 清除点击屏幕后获取到的点位信息
      // await __g.marker.clear();
      // await __g.polyline.clear();
      // await __g.polygon.clear();
      await addPolyline([], "del");
      await addPolygon([], "del");
      await deleteMarker();
      await __g.radiationPoint.clear();
      await __g.tools.stopMeasurement(); // 停止测量
      await __g.tools.stopContourLineAnalysis(); // 停止等高线分析
      await __g.tools.stopCutFillAnalysis(); // 停止填挖方分析
      await __g.tools.stopSunshineAnalysis(); // 停止日照分析
      await __g.tools.stopVisiblityAnalysis(); // 停止通视分析
      await __g.editHelper.cancel(); // 取消editHelper编辑
    },

    // 工具栏的二级按钮
    async secondToolsClick(value, index) {
      // 点击或重新点击二级工具栏按钮时都先清空工具里的三维内容
      this.setMouseClickPoints_mut();
      // await __g.marker.clear();
      // await __g.polyline.clear();
      // await __g.polygon.clear();
      await addPolyline([], "del");
      await addPolygon([], "del");
      await deleteMarker();
      await __g.radiationPoint.clear();
      await __g.tools.stopMeasurement();
      await __g.tools.stopContourLineAnalysis();
      await __g.tools.stopCutFillAnalysis();
      await __g.tools.stopSunshineAnalysis();
      await __g.tools.stopVisiblityAnalysis();
      await __g.editHelper.cancel();

      console.log(value, index);
      if (this.secondToolsActiveNum == index) {
        // 如果点的是已经选中的按钮
        this.secondToolsActiveNum = -1; // 取消所有选中
        //关闭服务查询
        this.$store.commit("AriCityQuery/setIsLayerShow", false);
      } else {
        this.secondToolsActiveNum = index; // 否则选中点击的
        console.log(value, "value");
        if (value == "开启服务查询") {
          this.$store.commit("AriCityQuery/setIsLayerShow", true);
          return;
        }
        // 点击地图的提示
        this.$message({
          showClose: true,
          message: "请在场景中点击开始绘制",
          duration: 5000,
        });

        switch (value) {
          case "画点":
            this.setToolsType_act("point");
            startEditHelper(); // 调用开始手绘接口
            break;
          case "画线":
            this.setToolsType_act("line");
            startEditHelper(); // 调用开始手绘接口
            break;
          case "画面":
            this.setToolsType_act("line");
            startEditHelper(); // 调用开始手绘接口
            break;
          case "辐射圈":
            this.setToolsType_act("point");
            startEditHelper(); // 调用开始手绘接口
            break;
          case "垂直测量":
            measurement(4); // 传入参数，调用测量的方法
            break;
          case "直线测量":
            measurement(2); // 传入参数，调用测量的方法
            break;
          case "地表面积":
            measurement(6); // 传入参数，调用测量的方法
            break;
          case "坐标点":
            measurement(1); // 传入参数，调用测量的方法
            break;
          case "等高线分析":
            contourLineAnalysis(); // 调用等高线分析的方法
            break;
          case "填挖方分析":
            cutFillAnalysis(); // 调用填挖方分析的方法
            break;
          case "日照分析":
            sunShineAnalysis(); // 调用日照分析的方法
            break;
          case "通视分析":
            visiblityAnalysis(); // 调用通视分析的方法
            break;
        }

        this.secondToolsName = value; // 将选中的二级工具名字传给secondToolsName（有确认按钮需用）
      }
    },
    //  有确认按钮的操作
    async confirmClick() {
      switch (this.secondToolsName) {
        case "画点": {
          console.log("进入了点");
          let res1 = await __g.editHelper.finish(true);
          console.log(res1, "----res1----");
          addMarker(res1, "add"); // 调用添加marker的方法
          break;
        }
        case "画线": {
          console.log("进入了线");
          let res2 = await __g.editHelper.finish(true);
          console.log(res2, "----res2----");
          addPolyline(res2, "add"); // 调用添加线polyline及聚焦的方法
          break;
        }
        case "画面": {
          let res3 = await __g.editHelper.finish(true);
          console.log(res3, "----res3----");
          __g.polygon.clear();
          addPolygon(res3, "add"); // 调用添加面polygon及聚焦的方法
          break;
        }
        case "辐射圈": {
          let res4 = await __g.editHelper.finish(true);
          console.log(res4, "----res4----");
          addRadiationPoint(res4, "add"); // 调用添加辐射圈的方法
          break;
        }
      }
    },
    async hanldeFullController(){
      if(this.flag){
        parent.postMessage(
    {
      type: "closeFullscreen",
      param: null,
      callback: null,
    },
    "*"
  ); 
  this.flag = false
  this.setIsShowXmxzVal(false)
      }else{
         parent.postMessage(
    {
      type: "openFullscreen",
      param: null,
      callback: null,
    },
    "*"
  );
  this.flag = true
      }
    },
    async showBackBtn() {
      console.log(window.parent);
      console.log("进入了showBackBtn");
      window.parent.postMessage(
        {
          iframeShow: false,
        },
        "*"
      ); // 你可以指定具体的父页面URL，而不是使用'*'
    },
  },
  created() {
    // 查询geoScene token
    // getGeoSceneTokenValue();
  },
  mounted() {},
  beforeCreate() {},
  beforeMount() {},
  beforeUpdate() {},
  updated() {},
  beforeDestroy() {},
  destroyed() {},
  activated() {},
  components: {
    Xmxz,
    Rixmxz,
    Tuli,
    Bounce,
    Photo,
  },
};
</script>

<style lang="scss" scoped>
.xz {
  // position: relative;
  .tuli {
    position: absolute;
    width: 250px;
    // height: 350px;
    min-height: 100px;
    left: 63.4%;
    bottom: 2.7%;
  }

  .fadeout {
    -webkit-transition: all 1s;
    -moz-transition: all 1s;
    -ms-transition: all 1s;
    -o-transition: all 1s;
    transition: all 1s;
    opacity: 1;
  }

  .fadein {
    -webkit-transition: all 1s;
    -moz-transition: all 1s;
    -ms-transition: all 1s;
    -o-transition: all 1s;
    transition: all 1s;
    opacity: 1;
  }

  .showBackBtn {
    position: absolute;
    left: 80px;
    top: 10%;
    cursor: pointer;
    padding: 8px 8px;
    border-radius: 8px;
  }

  .ShowPanelBtn {
    display: flex;
    left: 20px;
    top: 10%;
    cursor: pointer;
    background-color: rgba(0, 0, 0, 0.2);
    padding: 8px 8px;
    border-radius: 8px;
  }

  .icon {
    font-size: 24px;
    color: "#fff";
  }
}
.back-arrow {
  position: relative;
  display: inline-block;
  padding: 10px;
  margin: 13px;
  cursor: pointer;
}


.tools {
  position: absolute;
  display: none !important;
  top: 91%;
  left: 30%;
  transform: translate(-50%);
  display: flex;
  align-item: center;
  justify-content: center;
  background: linear-gradient(
    -90deg,
    rgba(12, 19, 36, 0.8) 0%,
    rgba(1, 28, 73, 0.5) 100%
  );
  border-radius: 12px;

  .tools_icon {
    padding: 5px 16px;
    border-radius: 8px;
    cursor: pointer;
    margin: 8px 10px;
  }

  .tools_icon_active {
    background-color: rgba(56, 155, 236, 0.3);
  }

  .tools_text {
    font-size: 12px;
    text-align: center;
    padding-top: 5px;
  }
}

.tools_two {
  background: linear-gradient(
    -90deg,
    rgba(12, 19, 36, 0.8) 0%,
    rgba(1, 28, 73, 0.5) 100%
  );
  height: 40px;
  position: absolute;
  bottom: -10%;
  left: 50%;
  transform: translate(-50%);
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-top: 2px;
  border-radius: 16px;

  .tools_two_item {
    font-size: 14px;
    padding: 5px 10px;
    margin-right: 10px;
    cursor: pointer;
    border: 2px solid rgba(74, 171, 250, 0);
  }

  .tools_two_item_active {
    border: 2px solid rgba(99, 209, 224, 0.7);

    border-radius: 8px;
    box-shadow: inset 2px 2px 1px rgb(99, 209, 224, 0.2),
      inset -2px -2px 1px rgba(99, 209, 224, 0.2);
  }
}

.tools_three {
  background: linear-gradient(
    -90deg,
    rgba(12, 19, 36, 0.8) 0%,
    rgba(1, 28, 73, 0.5) 100%
  );
  height: 40px;
  position: absolute;
  bottom: 15.5%;
  left: 50%;
  transform: translate(-50%);
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-top: 2px;
  border-radius: 16px;

  .tools_three_item {
    font-size: 14px;
    padding: 5px 10px;
    margin-right: 10px;
    cursor: pointer;
    border: 2px solid rgba(74, 171, 250, 0);
  }

  .tools_three_item_active {
    border: 2px solid rgba(99, 209, 224, 0.7);

    border-radius: 8px;
    box-shadow: inset 2px 2px 1px rgb(99, 209, 224, 0.2),
      inset -2px -2px 1px rgba(99, 209, 224, 0.2);
  }
}

.fadeouts {
  -webkit-transition: all 1s;
  -moz-transition: all 1s;
  -ms-transition: all 1s;
  -o-transition: all 1s;
  transition: all 1s;
  opacity: 0;
}

.fadeins {
  -webkit-transition: all 1s;
  -moz-transition: all 1s;
  -ms-transition: all 1s;
  -o-transition: all 1s;
  transition: all 1s;
  opacity: 1;
}

.confirm {
  border-left: 2px solid rgba(56, 155, 236, 0.4);
  font-size: 14px;
  cursor: pointer;
  padding-left: 20px;
}
.controller-tool{
  position: absolute;
  left: 0px;
  top: 120px;
  display: flex;
  flex-direction: column;
  height: 100px;
  justify-content: space-around;
  left: 20px;
  @media screen and (min-width: 1200px) {
    left: 4%;
  }
}
</style>
