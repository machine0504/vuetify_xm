import {formItems,queryDjqItem} from './util'

let Merge = {
    formItems,
    saveValidator($vue,oldItems,newItems){
        return true
    },
}

let YwMerge = {
    formItems,
    pageData: {
        djqItems: queryDjqItem,
    }
}

let YwMergeEdit = {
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
    Merge,
    YwMerge,
    YwMergeEdit,
}
