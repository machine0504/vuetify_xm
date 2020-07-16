import {formItems,queryXZQHItem} from '@/pages/ctt/ziyuan/djq/util'

let Merge = {
    formItems,
}

let YwMerge = {
    formItems,
    pageData: {
        xzqhItems: queryXZQHItem,
    }
}

let YwMergeEdit = {
    formItems,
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
