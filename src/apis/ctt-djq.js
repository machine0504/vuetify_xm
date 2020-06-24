import http from '../common/http'

//查询地籍区列表
export const queryDjqList = (pageNo = '1', pageSize = '10', data = {}) => {
    return http.post('/businesszy/djq/query', {
        pageno: pageNo,
        pagesize: pageSize,
        query: {
            issfyx: "1"
        }
    })
};

//查询已有的行政区划
export const queryXzqhList = () => {
    return http.post('/businesszy/xzqh/query', {
        query: {
            issfyx: "1"
        }
    })
};

//保存地籍区
export const saveDjq = (data) => http.post('/businesszy/djq/save', {
    ywxh:1332,
    ywbh:null,
    djq:[data]
})

//更改地籍区
export const changeDjq = (data) => http.post('/businesszy/djq/change', data)

//更改地籍区
export const deleteDjq = (data) => http.post('/businesszy/djq/cancel', data)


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
