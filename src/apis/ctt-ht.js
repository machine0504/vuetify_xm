import http from '../common/http'

//此接口使用rap2测试， 不用时可直接删掉
// http.defaults.baseURL = 'http://rap2.taobao.org:38080/app/mock/252769'
// http.defaults.headers['Content-Type'] = 'application/json'

// 合同维护内容获取
export const queryContractDataByYwbh = (data) => {
    let result = {
        "ywbh": 2020022600002,
        "ywmcxh": 3101,
        "zrf": [{
            "zrfqch": "链家房地产开发有限公司",
            "zrflxdz": "人民西路33号创业大厦12d",
            "zrflxdh": "02986666666",
            "zrfyzbm": "719000",
            "zrfzjhm": "1223333MM12321",
            "zrfzzzh": "12312311212",
            "zrffrdb": "张三",
            "zrffrdblxdh": "15999999999",
            "zrfwtr": "李四",
            "zrfwtrlxdh": "15999999999"
        }],
        "srf":[{
            "srfqch": "链家房地产开发有限公司",
            "srflxdz": "人民西路33号创业大厦12d",
            "srflxdh": "02986666666",
            "srfyzbm": "719000",
            "srfzjhm": "61022020300331231312312",
            "srfzjlb": "居民身份证",
            "srfgyfs": "共同共有",
            "srfqlfe": "40%",
            "gjhjszd": "中国",
            "srfdlr": [{
                "dlrlb":"委托代理人",
                "dlrqch":"王五",
                "dlrzjlb":"居民身份证",
                "dlrzjhm":"61022020300331231312312",
                "dlrlxdh":"12311111111",
                "dlrlxdz":"矿山路雅荷四季城15号楼1303室",
                "dlryzbm":"7190000"
            }]


        }],
        "jjjg" :{
            "dwxh":1223,
            "jjjgqch": "全有房产经纪有限公司",
            "jjjgzjlb": "社会统一征信代码",
            "jjjgzjhm": "1233122M12312",
            "jjjglxdh": "15399999999",
            "jjjglxdz": "人民路33号",
            "jjjgyzbm": "719200",
            "jjjgfrdb": "张三",
            "jjjgfrdblxdh": "15599999999",
            "jjjgbazmh": "21312MM"
        },
        "h":[{
            "qsc":5,
            "zl":"建邺区人民路33号幸福家园15号楼1501室",
            "jzjg":"钢混结构",
            "ghyt":"一般住宅",
            "fwlx":"市场化商品房",
            "jzmj":78.10,
            "tnjzmj":70.10,
            "ftjzmj": 8.00,
            "zcs": 28,
            "dscs": 28,
            "dxcs": 0,
            "chjg": "方正测绘有限公司",
            "cg": 2.8,
            "ytsl": 2,
            "fbytsl": 1,
            "kfytsl": 1
        }] ,
        "htnr":{"合同具体字段": "合同字段对应值" }
    }

    //处理结果防止null
    if(!result.jjjg){
        result.jjjg = {}
    }
    if(!result.htnr){
        result.htnr = {}
    }
    if(!result.zrf || result.zrf.length === 0){
        result.zrf = [{}]
    }
    if(!result.srf || result.srf.length === 0){
        result.srf = [{}]
    }else{
        for(let i = 0; i < result.srf.length;i++){
            if(!result.srf[i].srfdlr){
                result.srf[i].srfdlr = []
            }
        }
    }

    if(!result.h || result.h.length === 0){
        result.h = [{}]
    }

    return Promise.resolve(result)

}


//合同保存
export const saveContractData = (data) => http.post('/saveContractData',data)
