<!--
 * @Author: chenzhikun
 * @Date: 2022-05-25 09:31:42
 * @LastEditTime: 2022-05-30 20:10:45
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\components\windowPop\uploadPromptBox.vue
 * 
-->
<template>
  <div class="uploadPromptBox" v-if="this.$store.state.MousePos.isuploadPromptBoxShow">
    <div class="windowPop-top">
      <i class="el-icon-close" @click="closeWindowPop()"></i>
    </div>
    <div class="windowPop-content">
      <div class="content-title">上传文件提示</div>
      <div class="content-contents">
        请选择包含.shp、.dbf、.shx和.pj四个文件的.zip格式的压缩包文件。当前版本仅支持4490地理坐标系，暂不支持任何投影坐标系。
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from "vuex";
export default {
  name: "uploadPromptBox", //组件名称 
  data() {
    return {
      list: {},
    };
  },
  computed: {
    ...mapState("MousePos", ["isuploadPromptBoxShow"]),
  },
  watch: {
    // layerPopData(newVal, oldVal) {
    //   this.list = newVal;
    //   console.log(newVal, oldVal, "9999999999999999999999999999999999999");
    // },
  },
  mounted() { },
  methods: {
    closeWindowPop() {
      this.$store.commit("MousePos/setIsuploadPromptBoxShow", false);
    },
  },
};
</script>
<style lang="scss" scoped>
.uploadPromptBox {
  position: absolute;
  display: flex;
  flex-direction: column;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 101;
  width: 300px;
  height: 200px;
  background: linear-gradient(-45deg,
      rgba(19, 35, 77, 0.8) 0%,
      rgba(3, 63, 167, 0.6) 100%);
  border-radius: 8px;
  box-shadow: 0 0 10px rgb(6, 197, 255) inset, 0 0 20px rgb(0, 153, 184);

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
    padding: 0 20px;

    .content-title {
      text-align: center;
      font-size: 18px;
      color: rgb(253, 253, 253);
      padding: 10px 0px;
      border-bottom: 1px solid rgb(108, 190, 249);
    }

    .content-contents {
      display: flex;
      flex-direction: column;
       text-align: justify;
       line-height: 25px;
      margin-top: 10px;
      font-size: 14px;
      padding: 0 10px 0 0;
    }
  }
}
</style>
