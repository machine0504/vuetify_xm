import {formItems, queryXZQHItem} from './util'

let Change = {
    formItems,
    saveValidator($vue,oldItems,newItems){
        return true
    },
}

let YwChange = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwChangeEdit = {
    formItems,
    saveValidator($vue,oldItems,newItems){
        return true
    },
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

export default {
    /*注册页面配置*/
    Change,
    YwChange,
    YwChangeEdit,
}
