import http from '../common/http'

//查询地籍区列表
export const queryDjqList = (pageNo = '1', pageSize = '10', data = {}) => {
    return http.post('/businesszy/djq/query', {
        pageno: pageNo,
        pagesize: pageSize,
        query: {
            ...data,
            issfyx: "1"
        }
    })
    // return new Promise((resolve => {
    //     resolve({rows:[{
    //         xh        	: '序号1',
    //         xzqhxh	: '158',
    //         djqdjdydm	: '123456789',
    //         djqmc	: '地籍区名称1',
    //         jdb	: '街道办/乡镇1',
    //         djqdm	: '地籍区代码1',
    //         djqmj	: 100,
    //
    //     }],total:200})
    // }))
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
    ywxh:1351,
    ywbh:null,
    djq:[data]
})

//变更地籍区
export const changeDjq = (data) => http.post('/businesszy/djq/save', {
    ywxh:1352,
    ywbh:null,
    djq:[data]
})


//删除地籍区
export const deleteDjq = (data) => http.post('/businesszy/djq/cancel', {
    ywxh:1353,
    ywbh:null,
    djq:[data]
})


//申请单位拆分
export const sqdw_split = (oldObj, newList) => http.post('/businesszy/djq/split', {
    ywxh: "1355",
    "olddjq": [oldObj],
    "djq": newList
});
//地籍区合并
export const sqdw_merge = (oldList, newObj) => http.post('/businesszy/djq/merge', {
    ywxh: "1354",
    "olddjq": oldList,
    "djq": [newObj]
});


//查询地籍列表
export const queryDjzqList = (pageNo = '1', pageSize = '10', data = {}) => {
    return http.post('/businesszy/djzq/query', {
        pageno: pageNo,
        pagesize: pageSize,
        query: {
            issfyx: "1"
        }
    })
};


//保存地籍子区
export const saveDjzq = (data) => http.post('/businesszy/djzq/save', {
    ywxh:1361,
    ywbh:null,
    djq:[data]
})

//变更地籍子区
export const changeDjzq = (data) => http.post('/businesszy/djzq/save', {
    ywxh:1362,
    ywbh:null,
    djq:[data]
})


//删除地籍子区
export const deleteDjzq = (data) => http.post('/businesszy/djzq/cancel', {
    ywxh:1363,
    ywbh:null,
    djq:[data]
})


//拆分地籍子区
export const splitDjzq = (oldObj, newList) => http.post('/businesszy/djzq/split', {
    ywxh: 1365,
    "olddjq": [oldObj],
    "djq": newList
});
//合并地籍子区
export const mergeDjzq = (oldList, newObj) => http.post('/businesszy/djzq/merge', {
    ywxh: 1364,
    "olddjq": oldList,
    "djq": [newObj]
});


