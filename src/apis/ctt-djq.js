import http from '../common/http'

let djq = {
    xh        	: '序号1',
    xzqhxh	: '行政区划序号1',
    ywbh	: '业务编号1',
    ywdyxh	: '业务定义序号1',
    llywmc	: '理论业务名称1',
    sjywmc	: '实际业务名称1',
    hdmc	: '活动名称1',
    hdbm	: '活动别名1',
    djqdjdydm	: '地籍区登记单元代码1',
    djqmc	: '地籍区名称1',
    jdb	: '街道办/乡镇1',
    djqdm	: '地籍区代码1',
    djqmj	: '地籍区面积1',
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
    //         ...data,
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
                djq,
                djq,
                djq,
                djq,
            ]
        })

    })
};


//查询地籍列表
export const queryDjqzqList = (pageNo = '1', pageSize = '10', data = {}) => {
    // return http.post('/businesszy/djq/query', {
    //     pageno: pageNo,
    //     pagesize: pageSize,
    //     query: {
    //         ...data,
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
                djqzq,
                djqzq,
                djqzq,
                djqzq,
                djqzq,
            ]
        })

    })
};

