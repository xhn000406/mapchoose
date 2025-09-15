<!--
 * @Author: your name
 * @Date: 2021-11-20 00:14:31
 * @LastEditTime: 2021-11-20 00:14:31
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \jf-nlitc\src\views\Home\swyzt\swjc\Mountain_torrent\index.vue
-->
<template>
  <!-- 山洪 -->
  <div class="Mountain_torrent">
    <rainCondition></rainCondition>
    <stationSurveyData></stationSurveyData>
    <reservePlan></reservePlan>
    <realtimeVideo></realtimeVideo>
  </div>
</template>

<script>
import rainCondition from "./children/rain_condition.vue";
import realtimeVideo from "./children/realtime_video.vue";
import reservePlan from "./children/reserve_plan.vue";
import stationSurveyData from "./children/station_survey_data.vue";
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
    rainCondition,
    realtimeVideo,
    reservePlan,
    stationSurveyData,
  },
};
</script>

<style lang="scss" scoped>
.Mountain_torrent {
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
