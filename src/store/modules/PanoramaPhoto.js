/*
 * @Description: 
 * @Version: 
 * @Author: huangyongcong
 * @Date: 2022-10-24 10:39:49
 * @LastEditors: huangyongcong
 * @LastEditTime: 2022-10-24 11:18:24
 */
const PanoramaPhoto = {
    namespaced: true, //定义module另外命名时，需要在module中加一个命名空间namespaced: true属性，否则命名无法暴露出来，导致报[vuex] module namespace not found in mapState()等错误。
    state: {
        dialogVisible: false,
        content: {
            url: '',
            name: '',
            date: ''
        },
    },
    mutations: {
        setDialogVisible(state, val) {
            state.dialogVisible = val;
            //隐藏就销毁原有数据
            if (!val) {
                state.content = {
                    url: '',
                    name: '',
                    date: ''
                }
            }
        },
        setContent(state, val) {
            state.content = val ? val : {
                url: '',
                name: '',
                date: ''
            }
        }
    },
    actions: {
        SetDialogVisible({ commit }, val) {
            commit('setDialogVisible', val)
        },
        SetContent({ commit }, val) {
            commit('setContent', val)
        }
    }
}

export { PanoramaPhoto }