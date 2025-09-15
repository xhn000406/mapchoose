/*
 * @Author: chenzhikun
 * @Date: 2022-05-19 09:27:22
 * @LastEditTime: 2022-06-10 16:21:44
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\store\modules\MousePos.js
 * 
 */
const MousePos = {
  namespaced: true, //定义module另外命名时，需要在module中加一个命名空间namespaced: true属性，否则命名无法暴露出来，导致报[vuex] module namespace not found in mapState()等错误。
  state: {
    pointerEvent: {}, //鼠标位置
    isRightPopShow: false, //右键弹窗是否显示
    isLockShow: false, //锁定弹窗是否显示
    isuploadPromptBoxShow: false, //上传提示框是否显示
    isPanoramaPopShow: false, //全景弹窗是否显示
    PanoramaTime: "", //全景时间
    PanoramaName: "", //全景名称
    editHelperValue:"",//右键多边形绘制数据
  },
  mutations: {
    setPointerEvent(state, val) {
      state.pointerEvent = val;
    },
    setIsRightPopShow(state, val) {
      state.isRightPopShow = val;
    },
    setIsLockShow(state, val) {
      state.isLockShow = val;
    },
    setIsuploadPromptBoxShow(state, val) {
      state.isuploadPromptBoxShow = val;
    },
    setIsPanoramaPopShow(state, val) {
      state.isPanoramaPopShow = val;
    },
    setPanoramaTime(state, val) {
      state.PanoramaTime = val;
    },
    setPanoramaName(state, val) {
      state.PanoramaName = val;
    },
    setEditHelperValue(state, val) {
      state.editHelperValue = val;
    },
  },
  actions: {

  },
};

export {
  MousePos
};