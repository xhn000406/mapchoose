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
    await __g.settings.setEnableCameraMovingEvent(false); // 打开CameraMoving,接收相机移动消息
    //相机复位
    let cam = [12759186.156758,2486375.04375,193166.8,-44.999958,-117.73497,0.000002];
    // let cam = [38616222.238438, 2509571.20125, 10323.15625, -32.651043, -117.735054, 0.000001];
    await __g.camera.set(cam, 1);
    // await __g.settings.setMainUIVisibility(false); // 隐藏工具栏

    // await addWmtsLayer() // 添加静态规划图
    // await setAllLayerVisible()
    // await createAPanoramicMapPoint()
    console.log('onReady');
    // 绘制区界线
    await drawBoundaryLine();
};
export default OnReady;