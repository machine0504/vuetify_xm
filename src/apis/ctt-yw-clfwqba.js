// CTT的单位、个人相关模块JS
import Vue from 'vue'
import http from '../common/http'
import cttbase from './ctt-base.js'

//列表查询-创建者
export const yw_querylist = (zy, pageNo = '1', pageSize = '10', data = {}) => http.post('/businesszy/' + zy +
    '/query', {
        pageno: pageNo,
        pagesize: pageSize ? pageSize : Vue.prototype.$CT.ITEMSPERPAGE,
        query: { ...data,
            issfyx: "1"
        }
    });

//详细界面
export const getDetail = (data) => http.post('/v1/business/query/step2',data)

//获取证件列表
export const getZjList = (data) => http.get('/file/getYwZjLb/upload',{params:data},{bitload:false});