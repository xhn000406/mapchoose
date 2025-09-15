<!--
 * @Author: chenzhikun
 * @Date: 2022-05-25 09:31:42
 * @LastEditTime: 2022-05-28 15:41:30
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\components\rightWindowPop\index.vue
 * 
-->
<template>
  <div v-show="
    this.$store.state.MousePos.isRightPopShow &&
    this.$store.state.AriCityQuery.isLayerShow
  " class="RightWindowPop" :style="`left:${clientX}px;top:${clientY}px`">
    <div class="windowPop-top">
      <i class="el-icon-lock" :class="{ 'el-icon-lock-active': isLock }" @click="lockWindowPop()"></i>
      <i class="el-icon-close" @click="closeWindowPop()"></i>
    </div>
    <div class="windowPop-select">
      <el-select v-model="optionsValue" placeholder="请选择查询图层" size="small" @change="changeSelect">
        <el-option v-for="item in options" :key="item.id" :label="item.label" :value="item.layer_chinese_name">
        </el-option>
      </el-select>
    </div>
    <div class="windowPop-content" v-show="istoolsShow">
      <div class="windowPop-content-item" v-show="item.type"
        :class="{ 'windowPop-content-item-active': toolsIndex == index }" v-for="(item, index) in toolsList"
        :key="index" @click="clickItem(item, index)">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from "vuex";
import { queryElementDrawingMethod } from "@/utils/AriCityFeatureServerQuery";
import {
  clearDrawingElements,
  customizedEncirclementBoxQuery,
  endDrawing
} from "@/utils/AriRightMousePos";
export default {
  name: "RightWindowPop", //组件名称
  data() {
    return {
      clientX: 0,
      clientY: 0,
      options: [],
      optionsValue: "",
      isShow: false,
      isLock: false,
      istoolsShow: false,
      toolsList: [
        { name: "自定义包围盒查询", id: 1, type: true },
        { name: "清除要素", id: 2, type: true },
        { name: "结束绘制", id: 3, type: false },
      ],
      toolsIndex: -1,
    };
  },
  computed: {
    ...mapState("MousePos", ["isRightPopShow", "pointerEvent", "isLockShow"]),
    ...mapState("AriCityQuery", ["layerName", "layerData", "isLayerShow"]),
  },
  watch: {
    pointerEvent(newVal) {
      this.clientX = newVal.clientX;
      this.clientY = newVal.clientY;
    },
    layerData: {
      handler(newVal) {
        console.log(newVal);
        //过滤父级
        this.options = newVal.filter((item) => {
          return item.label !== "规划图层";
        });

        if (this.options.length == 0) {
          this.optionsValue = "";
          this.istoolsShow = false;
        }
      },
      deep: true,
    },
    // isLock(newVal) { },
  },
  mounted() { },
  methods: {
    closeWindowPop() {
      if (this.isLock) return;
      this.$store.commit("MousePos/setIsRightPopShow", false);
    },

    changeSelect(val) {
      this.$store.commit("AriCityQuery/setLayerName", val);
      queryElementDrawingMethod(val);
      if (val) {
        this.istoolsShow = true;
      } else {
        this.istoolsShow = false;
      }
      //面不需要自定义范围查询
      if (val == "cszg2020_4526") {
        this.$nextTick(() => {
          this.toolsList[0].type = false;
          this.toolsList[2].type = false
        });
      } else {
        this.$nextTick(() => {
          this.toolsList[0].type = true;
          this.toolsList[2].type = true;
        });
      }
    },

    lockWindowPop() {
      this.isLock = !this.isLock;
      this.$store.commit("MousePos/setIsLockShow", this.isLock);
    },

    clickItem(item, index) {
      if (this.toolsIndex == index) {
        this.toolsIndex = -1;
      } else {
        this.toolsIndex = index;
      }

      switch (item.name) {
        case "自定义包围盒查询":
          customizedEncirclementBoxQuery();
          break;
        case "清除要素":
          clearDrawingElements();
          break;
        case "结束绘制":
          endDrawing();
          break;
      }

      console.log(item, index);
    },
  }
};
</script>
<style lang="scss" scoped>
.RightWindowPop {
  position: absolute;
  display: flex;
  flex-direction: column;
  // transform: translate(-50%, -50%);
  z-index: 101;
  width: 150px;
  height: 250px;
  background: linear-gradient(-45deg,
      rgba(19, 35, 77, 0.8) 0%,
      rgba(3, 63, 167, 0.6) 100%);
  border-radius: 8px;

  .windowPop-top {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 0 8px;
    width: 100%;
    height: 20px;
    background-color: rgb(10, 122, 220);
    border-radius: 8px 8px 0 0;
  }

  .windowPop-select {
    // margin-top: 10px;
  }

  .windowPop-content {
    display: flex;
    flex-direction: column;

    // padding: 0 10px;
    .windowPop-content-item {
      text-align: center;
      color: rgb(212, 212, 212);
      font-size: 14px;
      line-height: 20px;
      padding: 5px 0;
      border-bottom: 1px solid #fff;
    }

    .windowPop-content-item:hover {
      color: rgb(238, 246, 253);
    }

    .windowPop-content-item-active {
      color: rgb(101, 183, 255);
      border-bottom: 1px solid rgb(101, 183, 255);
    }
  }
}
</style>
<style lang="scss">
.el-input__inner {
  background-color: rgb(10, 140, 254) !important;
  border-radius: 0px !important;
  border: none !important;
  color: #fff !important;
}

.el-icon-lock-active {
  color: rgb(3, 76, 202) !important;
}
</style>
