<!--
 * @Author: chenzhikun
 * @Date: 2022-05-25 09:31:42
 * @LastEditTime: 2022-05-30 16:40:35
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\components\windowPop\wmsWindowPop.vue
 * 
-->
<template>
  <div v-if="this.$store.state.AriCityQuery.layrePopShow" class="windowPop">
    <div class="windowPop-top">
      <i class="el-icon-close" @click="closeWindowPop()"></i>
    </div>
    <div class="windowPop-content">
      <div class="content-title">{{ list.name || list.layer }}</div>
      <div class="content-contents">
        <div
          class="content-contents-item"
          v-for="(item, index) in list"
          :key="index"
        >
          <span>{{ index }}</span>
          <span>{{ item }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from "vuex";
export default {
  name: "windowPop", //组件名称 
  data() {
    return {
      list: {},
    };
  },
  computed: {
    ...mapState("AriCityQuery", ["layerPopData", "layrePopShow"]),
  },
  watch: {
    layerPopData(newVal, oldVal) {
      this.list = newVal;
      console.log(newVal, oldVal, "9999999999999999999999999999999999999");
    },
  },
  mounted() {},
  methods: {
    closeWindowPop() {
      this.$store.commit("AriCityQuery/setLayrePopShow", false);
    },
  },
};
</script>
<style lang="scss" scoped>
.windowPop {
  position: absolute;
  display: flex;
  flex-direction: column;
  top: 50%;
  left: 35%;
  transform: translate(-50%, -50%);
  z-index: 101;
  width: 300px;
  height: 250px;
  background: linear-gradient(
    -45deg,
    rgba(19, 35, 77, 0.8) 0%,
    rgba(3, 63, 167, 0.6) 100%
  );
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
  .windowPop-content {
    display: flex;
    flex-direction: column;
    padding: 0 10px;
    .content-title {
      font-size: 14px;
      color: rgb(253, 253, 253);
      padding: 6px 0px;
      border-bottom: 1px solid rgb(108, 190, 249);
    }
    .content-contents {
      display: flex;
      flex-direction: column;
      padding: 0 10px 0 0;
      width: 100%;
      height: 200px;
      overflow: auto;
      .content-contents-item {
        display: flex;
        flex-direction:row;
        justify-content: space-between;
        font-size: 12px;
        color: rgb(255, 255, 255);
        padding: 4px 0px;
      }
    }
  }
}
</style>
