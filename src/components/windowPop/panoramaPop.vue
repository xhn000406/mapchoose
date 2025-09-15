<!--
 * @Author: chenzhikun
 * @Date: 2022-05-25 09:31:42
 * @LastEditTime: 2022-06-10 16:35:59
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\components\windowPop\panoramaPop.vue
 * 
-->
<template>
  <div class="panoramaPop" v-if="this.$store.state.MousePos.isPanoramaPopShow">
    <div class="windowPop-top">
      <i class="el-icon-close" @click="closeWindowPop()"></i>
    </div>
    <div class="windowPop-content">
      <div class="content-title">
        <span>
          名称：
        </span>
        <span>
          {{ this.$store.state.MousePos.PanoramaName }}
        </span>
      </div>
      <div class="content-title">
        <span>时间：</span>
        <span>

          {{ this.$store.state.MousePos.PanoramaTime }}
        </span>
      </div>
    </div>
    <div class="tools">
      <div @click="switchmodel" class="switchmodel"></div>
      <div @click="exit" class="exit"></div>
    </div>
  </div>
</template>
<script>
import { mapState } from "vuex";
export default {
  name: "panoramaPop", //组件名称
  data() {
    return {
      time: "",
    };
  },
  computed: {
    ...mapState("MousePos", [
      "isPanoramaPopShow",
      "PanoramaTime",
      "PanoramaName",
    ]),
  },
  watch: {
    PanoramaName(newVal) {
      console.log(newVal);
    },
  },
  mounted() {},
  methods: {
    switchmodel() {
      __g.panorama.switchMode();
    },
    exit() {
      // 退出全景图
      this.closeWindowPop();
    },
    closeWindowPop() {
      this.$store.commit("MousePos/setIsPanoramaPopShow", false);
      // 退出全景图
      __g.panorama.exit();
    },
  },
  beforeDestroy() {
   this.closeWindowPop();
  },
};
</script>
<style lang="scss" scoped>
.panoramaPop {
  position: absolute;
  display: flex;
  flex-direction: column;
  bottom: -2%;
  left: 28%;
  transform: translate(-50%, -50%);
  z-index: 101;
  width: 270px;
  height: 80px;
  background: linear-gradient(
    -45deg,
    rgba(19, 35, 77, 0.8) 0%,
    rgba(3, 63, 167, 0.6) 100%
  );
  border-radius: 8px;
  .tools {
    position: absolute;
    bottom: 0;
    width: 270px;
    height: 80px;
    left: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(0, 0, 0, 0.466);
    border-radius: 10px;

    .switchmodel{
      width: 50px;
      height: 50px;
      background: url('./切换.png') no-repeat center/cover; 
      margin-right: 50px;
      cursor: pointer;
    }
    .exit{
      width: 50px;
      height: 50px;
      cursor: pointer;
      background: url('./退出.png') no-repeat center/cover; 
    }
  }
  .windowPop-top {
    position: absolute;
    width: 20px;
    height: 20px;
    display: flex;
    justify-content:center;
    align-items: center;
    padding: 0 8px;
 right: 0;
 top: 0;
    // background-color: rgb(10, 122, 220);
    border-radius: 8px 8px 0 0;
  }

  .windowPop-content {
    display: flex;
    flex-direction: column;
padding: 10px 20px 0 20px;
    .content-title {
      // text-align: center;
      font-size: 14px;
      color: rgb(253, 253, 253);
      // padding: 10px 0px;
      // border-bottom: 1px solid rgb(108, 190, 249);
      margin: 4px 0;
    }

    .content-contents {
      display: flex;
      flex-direction: column;
      text-align: justify;
      line-height: 25px;
      // margin-top: 10px;
      white-space: nowrap;
      font-size: 14px;
      padding: 0 10px 0 0;
    }
  }
}
</style>
