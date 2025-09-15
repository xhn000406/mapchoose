<template>
  <div class="reserve_plan">
    <div class="reserve_plan_top">
      <div class="reserve_plan_top_text">预案</div>
    </div>
    <div class="reserve_plan_bottom">
      <div class="button">
        <div class="button_text">安置点</div>
      </div>

      <div class="button">
        <div class="button_text">转移路线</div>
      </div>

      <div class="button">
        <div class="button_text">医疗支援</div>
      </div>

      <div class="button">
        <div class="button_text">物质保障</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return {

    }
  },
  methods(){

  },
};
</script>

<style lang="scss" scoped>
.reserve_plan {
  margin-top: 30px;
  .reserve_plan_top {
    background: url("../../../../../../assets/images/home/top.png");
    background-size: cover;
    .reserve_plan_top_text {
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
  .reserve_plan_bottom {
    display: flex;
    justify-content: flex-start;
    margin-top: 20px;
    margin-left: 15px;
    .button {
      margin-right: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      box-sizing: border-box;
      border-radius: 2px;
      height: 28px;
      width: 58px;
      display: flex;
      align-items: center;
      text-align: center;
      justify-content: center;
      cursor: pointer;
      .button_text {
        font-size: 12px;
      }
    }
  }
}
</style>