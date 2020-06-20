// CTT的单位、个人相关模块JS
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

//列表查询-创建者
export const yw_querylist = (zy, pageNo = '1', pageSize, data = {}) => http.post('/businesszy/' + zy + '/querybycjr', {
    pageno: pageNo,
    pagesize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
    query: { ...data,
        issfyx: "1"
    }
});
