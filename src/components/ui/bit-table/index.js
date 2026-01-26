import BitTable from './BitTable.vue'
import BitTableColumn from './BitTableColumn.vue'

const components = {
  BitTable,
  BitTableColumn
}

export default {
  install(Vue) {
    Object.keys(components).forEach(key => {
      Vue.component(key, components[key])
    })
  }
}
