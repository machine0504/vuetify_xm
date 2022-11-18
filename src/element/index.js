
// 导入自己需要的组件
import {Table,TableColumn,DatePicker,Button} from 'element-ui'
const element = {
  install: function (Vue) {
    Vue.use(Table)
    Vue.use(TableColumn)
    Vue.use(DatePicker)
    Vue.use(Button)
  }
}
export default element

