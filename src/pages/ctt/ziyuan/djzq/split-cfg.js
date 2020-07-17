import {queryDjqItem, formItems} from './util'

let Split = {
    formItems,
}

let YwSplit = {
    formItems,
    saveValidator($vue,oldItems,newItems){
      return true
    },
    pageData: {
        djqItems: queryDjqItem,
    }
}

let YwSplitEdit = {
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
    Split,
    YwSplit,
    YwSplitEdit,
}
