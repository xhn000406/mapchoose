<template>
  <div class="security_situation">
    <div class="security_situation_top">
      <div class="security_situation_top_text">安全态势</div>
    </div>
    <div class="security_situation_bottom">
      <div class="button">
        <div class="button_text">安全态势判断</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style lang="scss" scoped>
.security_situation {
  margin-top: 30px;
  .security_situation_top {
    background: url("../../../../../../assets/images/home/top.png");
    background-size: cover;
    .security_situation_top_text {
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
  .security_situation_bottom {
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
      width: 97px;
      display: flex;
      align-items: center;
      text-align: center;
      justify-content: center;
      cursor: pointer;
      .button_text {
        // padding: 5px;
        font-size: 12px;
      }
  }
}
}
</style>