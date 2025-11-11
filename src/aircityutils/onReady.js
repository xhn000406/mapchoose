/*
 * @Author: your name
 * @Date: 2021-08-30 15:24:44
 * @LastEditTime: 2022-10-31 15:59:21
 * @LastEditors: huangyongcong
 * @Description: In User Settings Edit
 * @FilePath: \XMXZ_4526\src\aircityutils\onReady.js
 */
// import qujiemian from "./区界面.json";
import {
    addWmtsLayer,
    setAllLayerVisible
} from "../utils/AriCityLayerManagement";
import { drawBoundaryLine } from '@/utils/defaultLoading'

// import {createAPanoramicMapPoint} from "../utils/AirCityPanorama";

const OnReady = async() => {
    // __g.camera.get((r) => {
    //   console.log(`Camera: ${r.x}, ${r.y}, ${r.z}, ${r.pitch}, ${r.yaw}`);
    // });
    console.log(__g)
 

      __g.settings.setEnableCameraMovingEvent(true, 0);
  __g.camera.set(
    12674459.471481,
    2566894.04,
    652139.84,
    -85.988091,
    -89.999802,
    0.8
  );
    // await __g.settings.setMainUIVisibility(false); // 隐藏工具栏

    // await addWmtsLayer() // 添加静态规划图
    // await setAllLayerVisible()
    // await createAPanoramicMapPoint()
    console.log('onReady');
    // 绘制区界线
    await drawBoundaryLine();
};
export default OnReady;