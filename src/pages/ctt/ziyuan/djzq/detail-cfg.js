import {queryDjqItem,formItems} from './util'

let Create = {
    formItems,
    saveValidator($vue,items){
        return true
    },
    pageData: {
        djqItems: queryDjqItem,
    }
}

let Detail = {
    formItems,
}

let YwDetail = {
    formItems,
    pageData: {
        djqItems: queryDjqItem,
    }
}

let YwDetailEdit = {
    formItems,
    pageData: {
        djqItems: queryDjqItem,
    }
}

let Cancel = {
    formItems,
    pageData: {
        djqItems: queryDjqItem
    }
}

export default {
    /*注册页面配置*/
    Create,
    Detail,
    YwDetail,
    YwDetailEdit,
    Cancel,
}

