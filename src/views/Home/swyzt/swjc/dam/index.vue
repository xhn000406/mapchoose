<!--
 * @Author: your name
 * @Date: 2021-11-20 00:15:08
 * @LastEditTime: 2021-11-20 00:58:39
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \jf-nlitc\src\views\Home\swyzt\swjc\dam\index.vue
-->
<template>
  <!-- 大坝 -->
  <div class="dam">
    <testData></testData>
    <securitySituation></securitySituation>
  </div>
</template>

<script>
import testData from "./children/test_data.vue"
import securitySituation from "./children/security_situation.vue"
export default {
  data() {
    return {};
  },
  computed: {},
  watch: {},
  methods: {},
  created() {},
  mounted() {},
  beforeCreate() {},
  beforeMount() {},
  beforeUpdate() {},
  updated() {},
  beforeDestroy() {},
  destroyed() {},
  activated() {},
  components: {
    testData,
    securitySituation
  },
};
</script>

<style lang="scss" scoped>
.dam {
  width: 25%;
  height: calc(100% - 95px);
  position: absolute;
  right: 0;
  top: 95px;
  // background: rgb(49, 180, 174);
  // border: 1px solid #fff;
  background: linear-gradient(
    -90deg,
    rgba(37, 52, 80, 0.8) 0%,
    rgba(5, 49, 126, 0) 100%
  );
  padding-right: 20px;
}
</style>
