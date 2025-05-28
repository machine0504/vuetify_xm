export default {
    namespaced: true, // 必须启用命名空间
    state: {
      showAll: false
    },
    mutations: {
      // 确保 mutation 名称完全一致（推荐全大写命名）
      TOGGLE_DISPLAY(state) {
        state.showAll = !state.showAll
      }
    },
    getters: {
      isShowAll: state => state.showAll
    }
  }