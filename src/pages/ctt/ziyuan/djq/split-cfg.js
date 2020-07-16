import {queryXZQHItem, formItems} from '@/pages/ctt/ziyuan/djq/util'

let Split = {
    formItems,
}

let YwSplit = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwSplitEdit = {
    formItems,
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
