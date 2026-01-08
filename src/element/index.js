
// [Element-UI] 导入配置文件
// 导入自己需要的组件
import {Table,TableColumn,DatePicker,Button,Pagination,TimePicker} from 'element-ui'
const element = {
  install: function (Vue) {
    Vue.use(Table)
    Vue.use(TableColumn)
    Vue.use(TimePicker)
    Vue.use(DatePicker)
    Vue.use(Button)
    Vue.use(Pagination)
  }
}
export default element

