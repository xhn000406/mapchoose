<!--
 * @Author: your name
 * @Date: 2021-08-02 00:14:12
 * @LastEditTime: 2022-06-10 14:35:52
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \XMXZ_4526\src\views\Home\Home.vue
-->
<template>
  <div
    class="home"
    v-loading="
      tdlybgdcLoading ||
        ldLoading ||
        jzLoading ||
        gtkjJbntLoading ||
        gtkjLystLoading ||
        gtkjCzkfLoading ||
        gtkjHystLoading ||
        tdcrqkLoading ||
        tdlyJsydLoading ||
        tdlyQmdltbLoading ||
        cbtdLoading ||
        yqxyfwLoading ||
        cunluoLoading ||
        yjsyLoading ||
        wdlygdLoading ||
        yjjbntLoading ||
        drawLoading ||
        importLoading ||
        highlightLoading
    "
    element-loading-text="图层正在加载中"
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(0, 0, 0, 0.4)"
  >
    <Player />
    <Header />
    <WindowPop />
    <RightWindowPop />
    <UploadPromptBox />
    <PanoramaPop />
    <router-view />
  </div>
</template>

<script>
import { getMockData } from "../../api/connect";
import Player from "@/components/player/player";
import Header from "@/components/Header/header";
import WindowPop from "@/components/windowPop/wmsWindowPop"; //要素弹窗
import RightWindowPop from "@/components/rightWindowPop/index"; //右键工具栏
import UploadPromptBox from "@/components/windowPop/uploadPromptBox"; //上传提示框
import PanoramaPop from "@/components/windowPop/panoramaPop"; //全景弹窗
import { mapState } from "vuex";
import { twoDimensionalLinkage } from '@/utils/splitManager'

export default {
  name: "Home",

  data() {
    return {};
  },
  computed: {
    ...mapState("Sjsx", [
      "tdlybgdcLoading",
      "ldLoading",
      "jzLoading",
      "gtkjJbntLoading",
      "gtkjLystLoading",
      "gtkjCzkfLoading",
      "gtkjHystLoading",
      "tdcrqkLoading",
      "tdlyJsydLoading",
      "tdlyQmdltbLoading",
      "cbtdLoading",
      "yqxyfwLoading",
      "cunluoLoading",
      "yjsyLoading",
      "wdlygdLoading",
      "yjjbntLoading",
      "drawLoading",
      "importLoading",
      "highlightLoading",
    ]),
  },
  watch: {},
  methods: {
    async get() {
      // const result = await getMockData();
      // console.log(result);
    },
  },
  created() {
    twoDimensionalLinkage();
parent.postMessage(
  {
    type: "getUserId",
    param: null,
    callback: null,
  },
  "*"
);
  },
  mounted() {
    this.get();
  },
  beforeCreate() {},
  beforeMount() {},
  beforeUpdate() {},
  updated() {},
  beforeDestroy() {},
  destroyed() {},
  activated() {},
  components: {
    Player,
    Header,
    WindowPop,
    RightWindowPop,
    UploadPromptBox,
    PanoramaPop,
  },
};
</script>

<style lang="scss" scoped>
.home {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}
</style>
