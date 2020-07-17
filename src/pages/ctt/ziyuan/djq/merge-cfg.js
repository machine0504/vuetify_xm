import {formItems,queryXZQHItem} from './util'

let Merge = {
    formItems,
    saveValidator($vue,oldItems,newItems){
        return true
    },
}

let YwMerge = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwMergeEdit = {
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
    Merge,
    YwMerge,
    YwMergeEdit,
}
