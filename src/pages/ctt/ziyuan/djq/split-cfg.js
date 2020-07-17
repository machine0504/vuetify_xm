import {queryXZQHItem, formItems} from './util'

let Split = {
    formItems,
}

let YwSplit = {
    formItems,
    saveValidator($vue,oldItems,newItems){
      return true
    },
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwSplitEdit = {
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
    Split,
    YwSplit,
    YwSplitEdit,
}
