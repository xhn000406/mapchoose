<!--
 * @Author: your name
 * @Date: 2021-11-19 21:19:33
 * @LastEditTime: 2022-10-24 11:47:45
 * @LastEditors: huangyongcong
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \XMXZ_4526\src\views\Home\xmxz\left\xmxz.vue
-->
<template>
  <div class="left">
    <div class="top">
      <!-- <transition
      name="custom-classes-transition"
      enter-active-class="animated fadeInRight"
      leave-active-class="animated fadeOutLeft"
    > -->
      <div class="left-top" :style="{ left: living ? '0px' : '-100%' }">
        <div class="status">
          <span
            class="area_change_thrid"
            :class="areaChangeType == '基础数据' ? 'area_change_active' : ''"
            @click="areaChange('基础数据')"
          >
            {{ areaChangeData.name2 }}
          </span>
          <span
            class="area_change_frist"
            :class="areaChangeType == '现状' ? 'area_change_active' : ''"
            @click="areaChange('现状')"
          >
            {{ areaChangeData.name }}
          </span>
          <span
            class="area_change_second"
            :class="areaChangeType == '规划' ? 'area_change_active' : ''"
            @click="areaChange('规划')"
          >
            {{ areaChangeData.name1 }}
          </span>
          <span
            class="area_change_second"
            :class="areaChangeType == 'geoscene' ? 'area_change_active' : ''"
            @click="areaChange('geoscene')"
          >
            {{ areaChangeData.name3 }}
          </span>
        </div>
        <div class="tuceng">
          <el-card>
            <!-- 标题区域 -->
            <el-row>
              <el-col>
                <!-- <img src="../../assets/img/treetitle.png" alt="" @click="sxym" /> -->
                <!-- <span>{{ titleName }}</span> -->
                <!-- <i class="el-icon-download" v-if="!openCloseTreeType" @click="openTree"></i>
          <i class="el-icon-upload2" v-else @click="closeTree"></i> -->
              </el-col>
            </el-row>
            <div
              class="content tree-container"
              v-show="areaChangeType == '基础数据'"
            >
              <el-tree
                :data="treeData3"
                ref="referenceTree1"
                show-checkbox
                current-node-key
                node-key="id"
                :default-expanded-keys="[1]"
                :default-checked-keys="[]"
                @node-click="handleNodeClickJichuData"
                @check-change="handleCheckChangeJichuData"
                :render-after-expand="false"
                :props="defaultProps3"
                :default-expand-all="true"
              >
              </el-tree>
            </div>

            <div
              class="content tree-container"
              v-show="areaChangeType == '现状'"
            >
              <el-tree
                :data="treeData"
                show-checkbox
                current-node-key
                node-key="id"
                :default-expanded-keys="[1]"
                :default-checked-keys="[]"
                @node-click="handleNodeClick"
                @check-change="handleCheckChange"
                :render-after-expand="false"
                :props="defaultProps"
                :default-expand-all="true"
              >
              </el-tree>
            </div>

            <div
              class="content tree-container"
              v-show="areaChangeType == '规划'"
            >
              <el-tree
                :data="treeData2"
                ref="referenceTree"
                show-checkbox
                current-node-key
                node-key="id"
                :default-expanded-keys="[1]"
                :default-checked-keys="[]"
                @node-click="handleNodeClickGuihua"
                @check-change="handleCheckChangeGuihua"
                :render-after-expand="false"
                :props="defaultProps"
                :default-expand-all="true"
              >
              </el-tree>
            </div>

            <div
              class="content tree-container"
              v-show="areaChangeType == 'geoscene'"
            >
              <vGeoscene v-show="areaChangeType == 'geoscene'"></vGeoscene>
            </div>
          </el-card>
        </div>
      </div>

      <div class="fghrgt" :style="{ left: living ? '92%' : '0px' }">
        <!-- <transition
          name="custom-classes-transition"
          enter-active-class="animated fadeInLeft"
        > -->
        <div
          class="left-shouqi"
          :style="{ left: living ? '85%' : '0px' }"
          v-show="living"
          @click="leftaway()"
        >
          <!-- <img src="../../../../../src/assets/images/home/路径.png" alt="" />
            <img
              src="../../../../../src/assets/images/home/路径-1.png"
              alt=""
            /> -->
          收起
        </div>
        <!-- </transition> -->

        <!-- <transition
          name="custom-classes-transition"
          enter-active-class="animated fadeInRight"
        > -->
        <div
          class="left-zhankai"
          :style="{ left: living ? '0px' : '85%' }"
          v-show="!living"
          @click="leftaway()"
        >
          展开
        </div>
        <!-- </transition> -->
      </div>
    </div>
    <!-- <EventFiltering @setXzCheckedArr="test" /> -->
    <EventFiltering />
  </div>
</template>

<script>
import EventFiltering from "./EventFiltering";
import xianzhuangData from "./NewxianzhuangData.json";
import guihuaData from "./NewguihuaData.json";
import jichuData from "./jichuData.json";
// import { editMap } from "../../../../utils/map";
import wmtsData from "../../../../../public/wmtsData.json";
import { setLayerVisible } from "../../../../utils/AriCityLayerManagement";
// import {
//   createAPanoramicMapPoint,
//   showAllPanoramaPoint,
//   hideAllPanoramaPoint,
// } from "@/utils/panorama/AirCityPanorama";
// import {createSeptAPanoramicMapPoint,
// hideSeptAllPanoramaPoint} from "@/utils/panorama/septemberPanorama";
import {
  addPanoramaPoint,
  deletePanoramaPoint,
} from "@/utils/panorama/panorams5-7";
import {addSeptPanoramaPoint,
deleteSeptPanoramaPoint} from "@/utils/panorama/panorams9";
import { mapActions, mapState } from "vuex";
import vGeoscene from "@/components/geoscenetest/index.vue";
export default {
  data() {
    return {
      living: false,
      xianzhuangData,
      guihuaData,
      jichuData,
      treeData: [], //现状图层树
      treeData2: [], //规划图层树
      treeData3: [], //基础数据图层树
      defaultProps: {
        children: "children",
        label: "label",
      },
      defaultProps3: {
        children: "children",
        label: "label",
        disabled: this.disabledFn,
      },
      areaChangeType: "基础数据",
      areaChangeData: {
        name: "现状",
        name1: "规划",
        name2: "基础数据",
        name3: "geoscene",
      },

      // 保存点击现状图层树节点后的数据
      XzTreeData: {},
      XzTreeDataPolyon: [],

      // 判断tree节点是否被勾选
      // checkTree: false,
      treeLabel: "",
    };
  },
  computed: {
    ...mapState("AriCityQuery", [
      "layerName",
      "isLayerShow",
      "layerData",
      "layrePopShow",
    ]),
  },
  watch: {
    //地形图层二选一
    treeLabel(newVal) {
      if (newVal == "2022年3月深汕地形（带高程）") {
        this.$nextTick(() => {
          this.$refs.referenceTree1.setChecked(3, false);
          this.$refs.referenceTree1.setChecked(116, false);
          this.$refs.referenceTree1.setChecked(115, false);
          this.$refs.referenceTree1.setChecked(117, false);
          this.$refs.referenceTree1.setChecked(118, false);
        });
      }
      if (newVal == "2022年3月深汕地形（无高程）") {
        this.$nextTick(() => {
          this.$refs.referenceTree1.setChecked(4, false);
          this.$refs.referenceTree1.setChecked(116, false);
          this.$refs.referenceTree1.setChecked(115, false);
          this.$refs.referenceTree1.setChecked(117, false);
          this.$refs.referenceTree1.setChecked(118, false);
        });
      }
      if (newVal == "2022年4月深汕地形（带高程）") {
        this.$nextTick(() => {
          this.$refs.referenceTree1.setChecked(3, false);
          this.$refs.referenceTree1.setChecked(4, false);
          this.$refs.referenceTree1.setChecked(116, false);
          this.$refs.referenceTree1.setChecked(117, false);
          this.$refs.referenceTree1.setChecked(118, false);
        });
      }
      if (newVal == "2022年4月深汕地形（无高程）") {
        this.$nextTick(() => {
          this.$refs.referenceTree1.setChecked(115, false);
          this.$refs.referenceTree1.setChecked(3, false);
          this.$refs.referenceTree1.setChecked(4, false);
          this.$refs.referenceTree1.setChecked(117, false);
          this.$refs.referenceTree1.setChecked(118, false);
        });
      }
      if (newVal == "2022年7月深汕影像（带高程）") {
        this.$nextTick(() => {
          this.$refs.referenceTree1.setChecked(3, false);
          this.$refs.referenceTree1.setChecked(4, false);
          this.$refs.referenceTree1.setChecked(115, false);
          this.$refs.referenceTree1.setChecked(116, false);
          this.$refs.referenceTree1.setChecked(118, false);
        });
      }
      if (newVal == "2022年9月深汕影像（带高程）") {
        this.$nextTick(() => {
          this.$refs.referenceTree1.setChecked(3, false);
          this.$refs.referenceTree1.setChecked(4, false);
          this.$refs.referenceTree1.setChecked(115, false);
          this.$refs.referenceTree1.setChecked(116, false);
          this.$refs.referenceTree1.setChecked(117, false);
        });
      }
    },
  },
  methods: {
    ...mapActions({
      setHighlightLoading_act: "Sjsx/setHighlightLoading_act",
    }),

    leftaway() {
      this.living = !this.living;
    },
    // 现状图层树
    handleNodeClick(data) {
      console.log(data, "现状图层树");
    },
    // 规划图层树
    handleNodeClickGuihua(data) {
      console.log(data, "规划图层树");
    },
    // 基础数据图层树
    handleNodeClickJichuData(data) {
      console.log(data, "基础数据图层树-------------");
    },

    //树节点check发生改变事件(现状图层树的)
    async handleCheckChange(data, check, children) {
      console.log(data, check, children, "现状图层树");
      setLayerVisible([data.label, check]);
    },

    //树节点check发生改变事件(规划图层树的)
    async handleCheckChangeGuihua(data, check) {
      console.log(data, check, "data, check, children");
      setLayerVisible([data.label, check]);
      //获取当前选中的图层的数据
      let list = this.$refs.referenceTree.getCheckedNodes();
      this.$store.commit("AriCityQuery/setLayerData", list);
    },

    //树节点check发生改变事件(基础数据图层树的)
    async handleCheckChangeJichuData(data, check, children) {
      console.log(data, check, children, "基础数据图层树");
      if (check) {
        this.treeLabel = data.label;
        await __g.infoTree.show([data.iD]);
        //如果图层已经配置了相机位置
        if (data.camera !== undefined) {
          await __g.camera.set(data.camera, 1);
        }
        if (data.label === "全景图") {
          this.$refs.referenceTree1.setChecked(35, false);
          // createAPanoramicMapPoint();
          await addPanoramaPoint();
        }
        if (data.label === "9月全景图") {
          this.$refs.referenceTree1.setChecked(34, false);
          // createSeptAPanoramicMapPoint();
          await addSeptPanoramaPoint();
        }
      } else {
        await __g.infoTree.hide([data.iD]);
        if (data.label === "全景图") {
          // hideAllPanoramaPoint();
          await deletePanoramaPoint();
        }
        if (data.label === "9月全景图") {
          // hideSeptAllPanoramaPoint();
          await deleteSeptPanoramaPoint();
        }
      }
    },

    // 禁用图层树
    disabledFn(data) {
      // 节点禁用
      if (data.iD == "noID" && data.label == "BIM模型") {
        return true;
      }
    },
    areaChange(type) {
      this.areaChangeType = type;
    },

    /**
     * @description: 设置图层目录树数据
     * @param
     */
    setTreeData() {
      // 现状图层树
      let treedata = [
        {
          id: 1,
          label: "现状图层",
          children: [],
        },
      ];
      wmtsData.forEach((item) => {
        if (item.type === "现状") {
          let treedata_children = {
            id: item.id,
            label: item.layer_chinese_name,
            layer_chinese_name: item.wmsSettings.layerName,
            wmsSettings: item.wmsSettings,
          };
          treedata[0].children.push(treedata_children);
        }
      });
      this.treeData = treedata;
      console.log(this.treeData, "treeDatatreeData");
      // 规划图层树
      let treedata2 = [
        {
          id: 1,
          label: "规划图层",
          children: [],
        },
      ];
      wmtsData.forEach((item) => {
        if (item.type === "规划") {
          let treedata2_children = {
            id: item.id,
            label: item.layer_chinese_name,
            layer_chinese_name: item.wmsSettings.layerName,
            wmsSettings: item.wmsSettings,
          };
          treedata2[0].children.push(treedata2_children);
        }
      });
      this.treeData2 = treedata2;

      //基础数据
      this.treeData3 = jichuData;
    },
  },
  created() {},
  mounted() {
    this.setTreeData();
    //设置图层树的默认值
    this.$nextTick(() => {
      this.$refs.referenceTree1.setChecked(2, true);
      this.$refs.referenceTree1.setChecked(116, true);
    });
  },

  beforeCreate() {},
  beforeMount() {},
  beforeUpdate() {},
  updated() {},
  beforeDestroy() {},
  destroyed() {},
  activated() {},
  components: { EventFiltering, vGeoscene },
};
</script>

<style lang="scss" scoped>
.left {
  width: 432px;
  height: calc(100% - 120px);
  position: absolute;
  left: 0px;
  //   border: 1px solid red;
  // top: 95px;
  bottom: -20px;

  .top {
    width: 430px;
    height: 405px;
    //   height: calc(100% - 95px);
    //   position: absolute;
    //   left: 20px;
    //   border: 1px solid red;
    display: flex;
    justify-content: space-between;

    .left-top {
      position: relative;
      transition: all 0.5s;
      width: 92%;
      height: 360px;

      .status {
        width: 90%;
        height: 35px;
        display: flex;
        justify-content: space-between;

        > * {
          cursor: pointer;
        }

        .area_change_frist {
          width: 43%;
          display: block;
          height: 35px;
          background: url("../../../../../src/assets/images/home/Vector.png")
            no-repeat center;
          background-size: 100% 100%;
          text-align: center;
          line-height: 40px;
          font-family: OPPOSans;
          font-size: 15px;
          position: relative;
          left: -15px;
          top: 1px;
          color: rgba(255, 255, 255, 0.7);
        }

        .area_change_second {
          width: 43%;
          display: block;
          height: 35px;
          background: url("../../../../../src/assets/images/home/Vector.png")
            no-repeat center;
          background-size: 100% 100%;
          text-align: center;
          line-height: 40px;
          position: relative;
          left: -30px;
          top: 1px;
          // right: -80px;
          font-family: OPPOSans;
          font-size: 15px;
          color: rgba(255, 255, 255, 0.7);
        }

        .area_change_thrid {
          width: 43%;
          display: block;
          height: 35px;
          background: url("../../../../../src/assets/images/home/Vector.png")
            no-repeat center;
          background-size: 100% 100%;
          text-align: center;
          line-height: 40px;
          position: relative;
          left: 0px;
          top: 1px;
          // right: -80px;
          font-family: OPPOSans;
          font-size: 15px;
          color: rgba(255, 255, 255, 0.7);
        }

        .area_change_active {
          color: #ace6ff;
          font-size: 17px;
        }
      }

      .tuceng {
        width: 100%;
        height: 346px;
        overflow: auto;
        background: url("../../../../../src/assets/images/home/Vector (2).png")
          no-repeat center;
        border-radius: 0 4px 4px 0;

        &::-webkit-scrollbar {
          width: 4px;
        }

        &::-webkit-scrollbar-thumb {
          background: linear-gradient(
            180deg,
            rgba(131, 166, 166, 0.1),
            rgba(131, 166, 166, 0.8),
            rgba(131, 166, 166, 0.1)
          );
          border-radius: 10px;
        }

        &::-webkit-scrollbar-track-piece {
          background: transparent;
        }

        .content {
          height: 100%;
          overflow: auto;
        }
      }
    }

    .fghrgt {
      .left-shouqi {
        width: 30px;
        height: 120px;
        position: absolute;
        left: 200px;
        background: url("../../../../../src/assets/images/home/矩形.png")
          no-repeat center;
        background-size: 100% 100%;
        margin-top: 150px;
        margin-left: 29px;
        -webkit-writing-mode: vertical-rl;
        writing-mode: vertical-rl;
        text-align: center;
        line-height: 35px;
        font-family: OPPOSans;
        font-size: 15px;
        color: #bccaff;
        cursor: pointer;

        img:nth-child(1) {
          width: 10px;
          height: 10px;
        }

        img:nth-child(2) {
          width: 8px;
          height: 8px;
          margin-top: -9px;
          margin-left: 10px;
        }
      }

      .left-zhankai {
        width: 30px;
        height: 120px;
        position: absolute;
        margin-left: -370px;
        background: url("../../../../../src/assets/images/home/矩形.png")
          no-repeat center;
        background-size: 100% 100%;
        margin-top: 150px;
        -webkit-writing-mode: vertical-rl;
        writing-mode: vertical-rl;
        text-align: center;
        line-height: 35px;
        font-family: OPPOSans;
        font-size: 15px;
        color: #bccaff;
        cursor: pointer;
      }
    }
  }
}
</style>
<style lang="scss">
.el-tabs--border-card {
  background-color: transparent;
}

.el-card {
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0);
  border-radius: 0px;
  box-shadow: none;
  height: 340px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(
      180deg,
      rgba(131, 166, 166, 0.1),
      rgba(131, 166, 166, 0.8),
      rgba(131, 166, 166, 0.1)
    );
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track-piece {
    background: transparent;
  }
}

.el-card__body {
  padding: 10px;
}

.el-tree-node__label {
  font-size: 14px;
  color: #fff;
}

.el-table,
.el-tree,
.el-table__expanded-cell {
  background-color: transparent;
  color: #fff;
  border-radius: none;
}

.el-checkbox__inner {
  display: inline-block;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.774);
  border-radius: 0px;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  background-color: transparent;
  // z-index: 1;
  transition: border-color 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46),
    background-color 0.25s cubic-bezier(0.71, -0.46, 0.29, 1.46);
}

.el-checkbox__inner {
  border: 1px solid rgba(255, 255, 255, 0.774);
  border-radius: 0%;
  background: rgba(0, 0, 0, 0.103) !important;
  margin-right: 5px !important;
}

.el-tree-node:focus > .el-tree-node__content {
  background-color: #66b1ff87 !important;
  border-radius: 5px;
}

.el-tree-node__content:hover {
  background-color: #66b1ff87;
  border-radius: 5px;
}

.el-tree--highlight-current .el-tree-node.is-current > .el-tree-node__content {
  background-color: #66b1ff87;
}
</style>
