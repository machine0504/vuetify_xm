import {queryXZQHItem,formItems} from './util'

let Create = {
    formItems,
    saveValidator($vue,items){
        return true
    },
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let Detail = {
    formItems,
}

let YwDetail = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwDetailEdit = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let Cancel = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem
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

