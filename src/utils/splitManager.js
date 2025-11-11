import store from '../store'

const twoDimensionalLinkage = () => {
 window.addEventListener("message", async ({ data }) => {
const {
      scale,
      camera,
      enterSync,
      exitSync,
      layerOperation,
      loginUser,
      type,
      features,
      featureIds,
      url,
      param,
      inputGeometry,
      clientWidth,
      alpha,
      code,
      operation,
      content,
    } = data;

     console.log(data, "二维传的消息二维传的消息二维传的消息");

       // ------------------吉奥二维----------------------------

    //开启二三维联动是，父页面发送信息时候，只接收不发送，相机移动
    if (enterSync) {
      //二维传完值禁止三维相机停止再传值给三维
      store.commit('LinkAgeStore/SetIsSetTwo', true);
      //转换坐标
      const praseCrood = await __g.coord.gcs2pcs([
        Number(camera.x),
        Number(camera.y),
      ]);
      //转缩放
      const heightCrood = Number((scale / 7.08).toFixed(2));
      console.log(heightCrood, "praseCroodpraseCroodpraseCrood");
      await __g.camera.set(
        praseCrood.coordinates[0][0],
        praseCrood.coordinates[0][1],
        heightCrood,
        -85.98848,
        -90,
        0.2
      );
    }
 })
}

export { twoDimensionalLinkage }