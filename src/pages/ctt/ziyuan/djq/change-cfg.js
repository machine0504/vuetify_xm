import {formItems, queryXZQHItem} from '@/pages/ctt/ziyuan/djq/util'

let Change = {
    formItems,
}

let YwChange = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwChangeEdit = {
    formItems,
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
