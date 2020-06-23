import http from '../common/http'

let djq = {
    xh        	: '序号1',
    xzqhxh	: '南京市浦口区',
    ywbh	: '业务编号1',
    ywdyxh	: '业务定义序号1',
    llywmc	: '理论业务名称1',
    sjywmc	: '实际业务名称1',
    hdmc	: '活动名称1',
    hdbm	: '活动别名1',
    djqdjdydm	: '1234567890123456789012345678',
    djqmc	: '地籍区名称1',
    jdb	: '街道办/乡镇1',
    djqdm	: '地籍区代码1',
    djqmj	: 100,
    djqjxdm	: '地籍区界线（要素）代码1',
    djqjxlx	: '地籍区界线类型1',
    djqjxxz	: '地籍区界线性质1',
    djqjxsm	: '地籍区界线说明1',
    djqtyxh	: '地籍区图元序号1',
    djqtybm	: '地籍区图元编码1',
    djqwjmc	: '地籍区文件名称1',
    djqslt	: '地籍区矢量图1',
    djqyxt	: '地籍区影像图1',
    bzxjl	: '被注销记录序号1',
    zxjl	: '注销记录号1',
    shm	: '说明1',
}
let djq1 = {
    xh        	: '序号2',
    xzqhxh	: '南京市浦口区',
    ywbh	: '业务编号2',
    ywdyxh	: '业务定义序号2',
    llywmc	: '理论业务名称2',
    sjywmc	: '实际业务名称2',
    hdmc	: '活动名称2',
    hdbm	: '活动别名2',
    djqdjdydm	:  '1234567890123456789012345678',
    djqmc	: '地籍区名称2',
    jdb	: '街道办/乡镇2',
    djqdm	: '地籍区代码2',
    djqmj	: 120,
    djqjxdm	: '地籍区界线（要素）代码2',
    djqjxlx	: '地籍区界线类型2',
    djqjxxz	: '地籍区界线性质2',
    djqjxsm	: '地籍区界线说明2',
    djqtyxh	: '地籍区图元序号2',
    djqtybm	: '地籍区图元编码2',
    djqwjmc	: '地籍区文件名称2',
    djqslt	: '地籍区矢量图2',
    djqyxt	: '地籍区影像图2',
    bzxjl	: '被注销记录序号2',
    zxjl	: '注销记录号2',
    shm	: '说明2',
}

let djqzq = {
    xh	:'序号2',
    djqxh	:'地籍区序号2',
    ywbh	:'业务编号2',
    ywdyxh	:'业务定义序号2',
    llywmc	:'理论业务名称2',
    sjywmc	:'实际业务名称2',
    hdmc	:'活动名称2',
    hdbm	:'活动别名2',
    djzqdjdydm	:'地籍子区登记单元代码2',
    djzqmc	:'地籍子区名称2',
    sq	:'社区（街坊）/村组2',
    jfcdm	:'地籍子区代码2',
    jfcmj	:'地籍子区面积2',
    jfcjxdm	:'地籍子区界限（要素）代码2',
    jfcjxlx	:'地籍子区界线类型2',
    jfcjxxz	:'地籍子区界线性质2',
    jfcjxsm	:'地籍子区界线说明2',
    jfctyxh	:'地籍子区图元序号2',
    jfctybm	:'地籍子区图元编码2',
    jfcwjmc	:'地籍子区文件名称2',
    jfcslt	:'地籍子区矢量图2',
    jfcyxt	:'地籍子区影像图2',
    bzxjl	:'被注销记录序号2',
    zxjl	:'注销记录号2',
    shm	:'说明2',

}


//查询地籍列表
export const queryDjqList = (pageNo = '1', pageSize = '10', data = {}) => {
    // return http.post('/businesszy/djq/query', {
    //     pageno: pageNo,
    //     pagesize: pageSize,
    //     query: {
    //
    //         issfyx: "1"
    //     }
    // })
    return new Promise((resolve, reject) => {
        resolve({
            "total": 676,//总条数
            "pageTotal": 68,//页数
            "currPageNo": pageNo,//当前页
            "pageSize": pageSize,//每页条数
            "rows": [
                djq,
                djq1
            ]
        })

    })
};


//查询地籍列表
export const queryDjqzqList = (pageNo = '1', pageSize = '10', data = {}) => {
    // return http.post('/businesszy/djzq/query', {
    //     pageno: pageNo,
    //     pagesize: pageSize,
    //     query: {
    //         ...data,
    //         issfyx: "1"
    //     }
    // })
//     // return new Promise((resolve, reject) => {
//     //     resolve({
//     //         "total": 676,//总条数
//     //         "pageTotal": 68,//页数
//     //         "currPageNo": pageNo,//当前页
//     //         "pageSize": pageSize,//每页条数
//     //         "rows": [
//     //             djqzq,
//     //         ]
//     //     })
//     //
//     // })
};


//保存地籍区
export const saveDjq = (data) => http.post('/businesszy/djq/save', {
    ywxh: "1111",
    ...data
});
//申请单位变更
export const sqdw_change = (data) => http.post('/businesszy/jdq/change', {
    ywxh: "1112",
    ...data
});
//申请单位注销
export const sqdw_cancel = (data) => http.post('/businesszy/djq/cancel', {
    ywxh: "1113",
    "dw": [{
        ...data
    }]
});
//申请单位拆分
export const sqdw_split = (olddw, newList) => http.post('/businesszy/djq/split', {
    ywxh: "1114",
    "olddw": [{
        ...olddw
    }],
    "dw": newList
});
//申请单位合并
export const sqdw_merge = (oldList, newObj) => http.post('/businesszy/dw/merge', {
    ywxh: "1115",
    "olddw": oldList,
    "dw": [{
        ...newObj
    }]
});
