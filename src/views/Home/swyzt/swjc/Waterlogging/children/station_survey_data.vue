<template>
  <div class="station_survey_data">
    <div class="station_survey_data_top">
      <div class="station_survey_data_top_text">站测资料</div>
    </div>
    <div class="station_survey_data_bottom">
      <div class="fuzeren">
        <div class="title">负责人</div>
        <div class="text">张三</div>
      </div>
      <div class="tel">
        <div class="title">联系电话</div>
        <div class="text">188666665666</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style lang="scss" scoped>
.station_survey_data {
  margin-top: 15px;
  .station_survey_data_top {
    background: url("../../../../../../assets/images/home/top.png");
    background-size: cover;
    .station_survey_data_top_text {
      padding-left: 16px;
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 18px;
      line-height: 24px;
      /* identical to box height */
      color: #ffffff;
    }
  }
  .station_survey_data_bottom {
    display: flex;
    flex-direction: column;
    margin-top: 15px;
    padding-left: 15px;
    .fuzeren {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .tel {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      margin-top: 15px;
    }
    .title {
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 14px;
      line-height: 18px;
      letter-spacing: 0.6px;
      color: #e8effb;
      padding: 5px;
    }
    .text {
      font-family: OPPOSans;
      font-style: normal;
      font-weight: normal;
      font-size: 14px;
      line-height: 18px;
      text-align: right;
      color: #e8effb;
      padding: 5px;

    }
  }
}
</style>