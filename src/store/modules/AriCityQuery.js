/*
 * @Author: chenzhikun
 * @Date: 2022-05-19 09:27:22
 * @LastEditTime: 2022-05-26 15:49:07
 * @LastEditors: your name
 * @Description: 
 * @FilePath: \XMXZ_4526\src\store\modules\AriCityQuery.js
 * 
 */
const AriCityQuery = {
  namespaced: true, //定义module另外命名时，需要在module中加一个命名空间namespaced: true属性，否则命名无法暴露出来，导致报[vuex] module namespace not found in mapState()等错误。
  state: {
    layerName: "", //选中图层的wms服务名称
    isLayerShow: false, //是否显示图层
    layerData: [], //图层数据
    layerPopData: {}, //弹窗面板数据
    layrePopShow: false, //图层弹窗是否显示
  },
  mutations: {
    setLayerName(state, val) {
      console.log("setLayerName", val)
      state.layerName = val;
    },
    setIsLayerShow(state, val) {
      state.isLayerShow = val;
    },
    setLayerData(state, val) {
      state.layerData = val;
    },
    setLayerPopData(state, val) {
      state.layerPopData = val;
    },
    setLayrePopShow(state, val){
      state.layrePopShow = val;
    }

  },
  actions: {

  },
};

export {
  AriCityQuery
};