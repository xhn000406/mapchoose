// LinkAgeStore 模块状态管理
const LinkAgeStore = {
    namespaced: true, // 命名空间
    state: {
        isSetTwo: false
    },
    mutations: {
        SetIsSetTwo(state, val) {
            state.isSetTwo = val
        }
    },
    actions: {
        SetIsSetTwo_act({ commit }, val) {
            commit('SetIsSetTwo', val)
        }
    },
    getters: {
        GetIsSetTwo: state => {
            return state.isSetTwo
        }
    }
}

export { LinkAgeStore }