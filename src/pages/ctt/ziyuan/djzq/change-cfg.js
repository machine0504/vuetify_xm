import {formItems, queryDjqItem} from './util'

let Change = {
    formItems,
    saveValidator($vue,oldItems,newItems){
        return true
    },
}

let YwChange = {
    formItems,
    pageData: {
        djqItems: queryDjqItem,
    }
}

let YwChangeEdit = {
    formItems,
    saveValidator($vue,oldItems,newItems){
        return true
    },
    pageData: {
        djqItems: queryDjqItem,
    }
}

export default {
    /*注册页面配置*/
    Change,
    YwChange,
    YwChangeEdit,
}
