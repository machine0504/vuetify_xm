let syq = [
    {
        name: '买方',
        id: 'jdr',
        children: [
            {name: '签名', id: 'jdr#qm'},
            {name: '全称', id: 'jdr#jdrqch'},
            {name: '证件名称', id: 'jdr#zjlb'},
            {name: '证件号码', id: 'jdr#zjhm'},
            {name: '联系电话', id: 'jdr#lxdh'},
            {name: '微信号', id: 'jdr#wxh'},
            {name: '联系地址', id: 'jdr#lxdz'},
            {name: '法人', id: 'jdr#fr'},
            {name: '法人联系电话', id: 'jdr#frlxdh'},
            {name: '委托代理人', id: 'jdr#wtdlr'},
            {name: '委托代理人签名', id: 'jdr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'jdr#wtdlrlxdh'},
        ],
    },
    {
        name: '卖方',
        id: 'ydr',
        children: [
            {name: '签名', id: 'ydr#qm'},
            {name: '全称', id: 'ydr#ydrqch'},
            {name: '证件名称', id: 'ydr#zjlb'},
            {name: '证件号码', id: 'ydr#zjhm'},
            {name: '联系电话', id: 'ydr#lxdh'},
            {name: '微信号', id: 'ydr#wxh'},
            {name: '联系地址', id: 'ydr#lxdz'},
            {name: '法人', id: 'ydr#fr'},
            {name: '法人联系电话', id: 'ydr#frlxdh'},
            {name: '委托代理人', id: 'ydr#wtdlr'},
            {name: '委托代理人签名', id: 'ydr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'ydr#wtdlrlxdh'},
        ],
    },
    {
        name: '不动产',
        id: 'jdw',
        children: [
            {name: '宗地坐落', id: 'jdw#zdzl'},
            {name: '宗地面积', id: 'jdw#zdmj'},
            {name: '宗地用途', id: 'jdw#zdyt'},
            {name: '土地等级', id: 'jdw#tddj'},
            {name: '总层数', id: 'jdw#zcs'},
            {name: '是否有电梯', id: 'jdw#sfydt'},
            {name: '不动产权单元代码', id: 'jdw#hdjdydm'},
            {name: '起始层', id: 'jdw#qsc'},
            {name: '终止层', id: 'jdw#zhzhc'},
            {name: '户坐落', id: 'jdw#hzl'},
            {name: '建筑结构', id: 'jdw#jzjg'},
            {name: '规划用途', id: 'jdw#ghyt'},
            {name: '房屋类型', id: 'jdw#fwlx'},
            {name: '房屋性质', id: 'jdw#fwxz'},
            {name: '户型居室', id: 'jdw#hx'},
            {name: '户型结构', id: 'jdw#hxjg'},
            {name: '建筑面积', id: 'jdw#jzmj'},
            {name: '套内建筑面积', id: 'jdw#tnmj'},
        ],
    },
    {
        name: '买方物权',
        id: 'jdq',
        children: [
            {name: '登记单元代码', id: 'jdq#djdydm'},
            {name: '权利类别', id: 'jdq#qllb'},
            {name: '权利性质', id: 'jdq#qlxz'},
            {name: '权利类型', id: 'jdq#qllx'},
            {name: '共有情况', id: 'jdq#gyqk'},
            {name: '共有份额', id: 'jdq#gyfe'},
            {name: '合同生效日期', id: 'jdq#htsxrq'},
            {name: '合同终止日期', id: 'jdq#htzzrq'},
            {name: '权利起始日期', id: 'jdq#qlqsrq'},
            {name: '权利结束日期', id: 'jdq#qljsrq'},
            {name: '评估价格', id: 'jdq#pgjg'},
            {name: '成交价格', id: 'jdq#cjjg'},
            {name: '物权情况', id: 'jdq#wqqk'},
            {name: '合同号', id: 'jdq#hth'},
            {name: '权证号', id: 'jdq#qzh'},
            {name: '权利人名称', id: 'jdq#qlrmc'},
        ],
    },
    {
        name: '卖方物权',
        id: 'ydq',
        children: [
            {name: '登记单元代码', id: 'ydq#djdydm'},
            {name: '权利类别', id: 'ydq#qllb'},
            {name: '权利性质', id: 'ydq#qlxz'},
            {name: '权利类型', id: 'ydq#qllx'},
            {name: '共有情况', id: 'ydq#gyqk'},
            {name: '共有份额', id: 'ydq#gyfe'},
            {name: '合同生效日期', id: 'ydq#htsxrq'},
            {name: '合同终止日期', id: 'ydq#htzzrq'},
            {name: '权利起始日期', id: 'ydq#qlqsrq'},
            {name: '权利结束日期', id: 'ydq#qljsrq'},
            {name: '评估价格', id: 'ydq#pgjg'},
            {name: '成交价格', id: 'ydq#cjjg'},
            {name: '物权情况', id: 'ydq#wqqk'},
            {name: '合同号', id: 'ydq#hth'},
            {name: '权证号', id: 'ydq#qzh'},
            {name: '权利人名称', id: 'ydq#qlrmc'},
        ],
    },
    {
        name: '活动',
        id: 'hd',
        children: [
            {name: '业务编号', id: 'hd#ywbh'},
            {name: '业务创建人', id: 'hd#cjrmc'},
            {name: '业务创建单位名称', id: 'hd#cjrdwmc'},
            {name: '理论业务名称', id: 'hd#llywmc'},
            {name: '业务细类名称', id: 'hd#ywxlmc'},
            {name: '创建时间', id: 'hd#cjsj'},
        ]
    }
]

let all = [
    {
        name: '将登人',
        id: 'jdr',
        children: [
            {name: '签名', id: 'jdr#qm'},
            {name: '全称', id: 'jdr#jdrqch'},
            {name: '证件名称', id: 'jdr#zjlb'},
            {name: '证件号码', id: 'jdr#zjhm'},
            {name: '联系电话', id: 'jdr#lxdh'},
            {name: '微信号', id: 'jdr#wxh'},
            {name: '联系地址', id: 'jdr#lxdz'},
            {name: '法人', id: 'jdr#fr'},
            {name: '法人联系电话', id: 'jdr#frlxdh'},
            {name: '委托代理人', id: 'jdr#wtdlr'},
            {name: '委托代理人签名', id: 'jdr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'jdr#wtdlrlxdh'},
        ],
    },
    {
        name: '已登人',
        id: 'ydr',
        children: [
            {name: '签名', id: 'ydr#qm'},
            {name: '全称', id: 'ydr#ydrqch'},
            {name: '证件名称', id: 'ydr#zjlb'},
            {name: '证件号码', id: 'ydr#zjhm'},
            {name: '联系电话', id: 'ydr#lxdh'},
            {name: '微信号', id: 'ydr#wxh'},
            {name: '联系地址', id: 'ydr#lxdz'},
            {name: '法人', id: 'ydr#fr'},
            {name: '法人联系电话', id: 'ydr#frlxdh'},
            {name: '委托代理人', id: 'ydr#wtdlr'},
            {name: '委托代理人签名', id: 'ydr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'ydr#wtdlrlxdh'},
        ],
    },
    {
        name: '不动产',
        id: 'jdw',
        children: [
            {name: '宗地坐落', id: 'jdw#zdzl'},
            {name: '宗地面积', id: 'jdw#zdmj'},
            {name: '宗地用途', id: 'jdw#zdyt'},
            {name: '土地等级', id: 'jdw#tddj'},
            {name: '总层数', id: 'jdw#zcs'},
            {name: '是否有电梯', id: 'jdw#sfydt'},
            {name: '不动产权单元代码', id: 'jdw#hdjdydm'},
            {name: '起始层', id: 'jdw#qsc'},
            {name: '终止层', id: 'jdw#zhzhc'},
            {name: '户坐落', id: 'jdw#hzl'},
            {name: '建筑结构', id: 'jdw#jzjg'},
            {name: '规划用途', id: 'jdw#ghyt'},
            {name: '房屋类型', id: 'jdw#fwlx'},
            {name: '房屋性质', id: 'jdw#fwxz'},
            {name: '户型居室', id: 'jdw#hx'},
            {name: '户型结构', id: 'jdw#hxjg'},
            {name: '建筑面积', id: 'jdw#jzmj'},
            {name: '套内建筑面积', id: 'jdw#tnmj'},
        ],
    },
    {
        name: '将登权',
        id: 'jdq',
        children: [
            {name: '登记单元代码', id: 'jdq#djdydm'},
            {name: '权利类别', id: 'jdq#qllb'},
            {name: '权利性质', id: 'jdq#qlxz'},
            {name: '权利类型', id: 'jdq#qllx'},
            {name: '共有情况', id: 'jdq#gyqk'},
            {name: '共有份额', id: 'jdq#gyfe'},
            {name: '合同生效日期', id: 'jdq#htsxrq'},
            {name: '合同终止日期', id: 'jdq#htzzrq'},
            {name: '权利起始日期', id: 'jdq#qlqsrq'},
            {name: '权利结束日期', id: 'jdq#qljsrq'},
            {name: '评估价格', id: 'jdq#pgjg'},
            {name: '成交价格', id: 'jdq#cjjg'},
            {name: '物权情况', id: 'jdq#wqqk'},
            {name: '合同号', id: 'jdq#hth'},
            {name: '权证号', id: 'jdq#qzh'},
            {name: '权利人名称', id: 'jdq#qlrmc'},
        ],
    },
    {
        name: '已登权',
        id: 'ydq',
        children: [
            {name: '登记单元代码', id: 'ydq#djdydm'},
            {name: '权利类别', id: 'ydq#qllb'},
            {name: '权利性质', id: 'ydq#qlxz'},
            {name: '权利类型', id: 'ydq#qllx'},
            {name: '共有情况', id: 'ydq#gyqk'},
            {name: '共有份额', id: 'ydq#gyfe'},
            {name: '合同生效日期', id: 'ydq#htsxrq'},
            {name: '合同终止日期', id: 'ydq#htzzrq'},
            {name: '权利起始日期', id: 'ydq#qlqsrq'},
            {name: '权利结束日期', id: 'ydq#qljsrq'},
            {name: '评估价格', id: 'ydq#pgjg'},
            {name: '成交价格', id: 'ydq#cjjg'},
            {name: '物权情况', id: 'ydq#wqqk'},
            {name: '合同号', id: 'ydq#hth'},
            {name: '权证号', id: 'ydq#qzh'},
            {name: '权利人名称', id: 'ydq#qlrmc'},
        ],
    },
    {
        name: '活动',
        id: 'hd',
        children: [
            {name: '业务编号', id: 'hd#ywbh'},
            {name: '业务创建人', id: 'hd#cjrmc'},
            {name: '业务创建单位名称', id: 'hd#cjrdwmc'},
            {name: '理论业务名称', id: 'hd#llywmc'},
            {name: '业务细类名称', id: 'hd#ywxlmc'},
            {name: '创建时间', id: 'hd#cjsj'},
        ]
    }

]

let dyq = [
    {
        name: '抵押权人',
        id: 'jdr',
        children: [
            {name: '签名', id: 'jdr#签名'},
            {name: '全称', id: 'jdr#jdrqch'},
            {name: '证件名称', id: 'jdr#zjlb'},
            {name: '证件号码', id: 'jdr#zjhm'},
            {name: '联系电话', id: 'jdr#lxdh'},
            {name: '微信号', id: 'jdr#wxh'},
            {name: '联系地址', id: 'jdr#lxdz'},
            {name: '法人', id: 'jdr#fr'},
            {name: '法人联系电话', id: 'jdr#frlxdh'},
            {name: '委托代理人', id: 'jdr#wtdlr'},
            {name: '委托代理人签名', id: 'jdr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'jdr#wtdlrlxdh'},
        ],
    },
    {
        name: '抵押人',
        id: 'ydr',
        children: [
            {name: '签名', id: 'ydr#qm'},
            {name: '全称', id: 'ydr#ydrqch'},
            {name: '证件名称', id: 'ydr#zjlb'},
            {name: '证件号码', id: 'ydr#zjhm'},
            {name: '联系电话', id: 'ydr#lxdh'},
            {name: '微信号', id: 'ydr#wxh'},
            {name: '联系地址', id: 'ydr#lxdz'},
            {name: '法人', id: 'ydr#fr'},
            {name: '法人联系电话', id: 'ydr#frlxdh'},
            {name: '委托代理人', id: 'ydr#wtdlr'},
            {name: '委托代理人签名', id: 'ydr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'ydr#wtdlrlxdh'},
        ],
    },
    {
        name: '不动产',
        id: 'jdw',
        children: [
            {name: '宗地坐落', id: 'jdw#zdzl'},
            {name: '宗地面积', id: 'jdw#zdmj'},
            {name: '宗地用途', id: 'jdw#zdyt'},
            {name: '土地等级', id: 'jdw#tddj'},
            {name: '总层数', id: 'jdw#zcs'},
            {name: '是否有电梯', id: 'jdw#sfydt'},
            {name: '不动产权单元代码', id: 'jdw#hdjdydm'},
            {name: '起始层', id: 'jdw#qsc'},
            {name: '终止层', id: 'jdw#zhzhc'},
            {name: '户坐落', id: 'jdw#hzl'},
            {name: '建筑结构', id: 'jdw#jzjg'},
            {name: '规划用途', id: 'jdw#ghyt'},
            {name: '房屋类型', id: 'jdw#fwlx'},
            {name: '房屋性质', id: 'jdw#fwxz'},
            {name: '户型居室', id: 'jdw#hx'},
            {name: '户型结构', id: 'jdw#hxjg'},
            {name: '建筑面积', id: 'jdw#jzmj'},
            {name: '套内建筑面积', id: 'jdw#tnmj'},
        ],
    },
    {
        name: '新抵押权',
        id: 'jdq',
        children: [
            {name: '登记单元代码', id: 'jdq#djdydm'},
            {name: '权利类别', id: 'jdq#qllb'},
            {name: '权利性质', id: 'jdq#qlxz'},
            {name: '权利类型', id: 'jdq#qllx'},
            {name: '共有情况', id: 'jdq#gyqk'},
            {name: '共有份额', id: 'jdq#gyfe'},
            {name: '合同生效日期', id: 'jdq#htsxrq'},
            {name: '合同终止日期', id: 'jdq#htzzrq'},
            {name: '权利起始日期', id: 'jdq#qlqsrq'},
            {name: '权利结束日期', id: 'jdq#qljsrq'},
            {name: '评估价格', id: 'jdq#pgjg'},
            {name: '成交价格', id: 'jdq#cjjg'},
            {name: '物权情况', id: 'jdq#wqqk'},
            {name: '合同号', id: 'jdq#hth'},
            {name: '权证号', id: 'jdq#qzh'},
            {name: '权利人名称', id: 'jdq#qlrmc'},
        ],
    },
    {
        name: '旧抵押权',
        id: 'ydq',
        children: [
            {name: '登记单元代码', id: 'ydq#djdydm'},
            {name: '权利类别', id: 'ydq#qllb'},
            {name: '权利性质', id: 'ydq#qlxz'},
            {name: '权利类型', id: 'ydq#qllx'},
            {name: '共有情况', id: 'ydq#gyqk'},
            {name: '共有份额', id: 'ydq#gyfe'},
            {name: '合同生效日期', id: 'ydq#htsxrq'},
            {name: '合同终止日期', id: 'ydq#htzzrq'},
            {name: '权利起始日期', id: 'ydq#qlqsrq'},
            {name: '权利结束日期', id: 'ydq#qljsrq'},
            {name: '评估价格', id: 'ydq#pgjg'},
            {name: '成交价格', id: 'ydq#cjjg'},
            {name: '物权情况', id: 'ydq#wqqk'},
            {name: '合同号', id: 'ydq#hth'},
            {name: '权证号', id: 'ydq#qzh'},
            {name: '权利人名称', id: 'ydq#qlrmc'},
        ],
    },
    {
        name: '活动',
        id: 'hd',
        children: [
            {name: '业务编号', id: 'hd#ywbh'},
            {name: '业务创建人', id: 'hd#cjrmc'},
            {name: '业务创建单位名称', id: 'hd#cjrdwmc'},
            {name: '理论业务名称', id: 'hd#llywmc'},
            {name: '业务细类名称', id: 'hd#ywxlmc'},
            {name: '创建时间', id: 'hd#cjsj'},
        ]
    }
]

let yyq = [
    {
        name: '承租人',
        id: 'jdr',
        children: [
            {name: '签名', id: 'jdr#qm'},
            {name: '全称', id: 'jdr#jdrqch'},
            {name: '证件名称', id: 'jdr#zjlb'},
            {name: '证件号码', id: 'jdr#zjhm'},
            {name: '联系电话', id: 'jdr#lxdh'},
            {name: '微信号', id: 'jdr#wxh'},
            {name: '联系地址', id: 'jdr#lxdz'},
            {name: '法人', id: 'jdr#fr'},
            {name: '法人联系电话', id: 'jdr#frlxdh'},
            {name: '委托代理人', id: 'jdr#wtdlr'},
            {name: '委托代理人签名', id: 'jdr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'jdr#wtdlrlxdh'},
        ],
    },
    {
        name: '出租人',
        id: 'ydr',
        children: [
            {name: '签名', id: 'ydr#qm'},
            {name: '全称', id: 'ydr#ydrqch'},
            {name: '证件名称', id: 'ydr#zjlb'},
            {name: '证件号码', id: 'ydr#zjhm'},
            {name: '联系电话', id: 'ydr#lxdh'},
            {name: '微信号', id: 'ydr#wxh'},
            {name: '联系地址', id: 'ydr#lxdz'},
            {name: '法人', id: 'ydr#fr'},
            {name: '法人联系电话', id: 'ydr#frlxdh'},
            {name: '委托代理人', id: 'ydr#wtdlr'},
            {name: '委托代理人签名', id: 'ydr#wtdlrqm'},
            {name: '委托代理人联系电话', id: 'ydr#wtdlrlxdh'},
        ],
    },
    {
        name: '不动产',
        id: 'jdw',
        children: [
            {name: '宗地坐落', id: 'jdw#zdzl'},
            {name: '宗地面积', id: 'jdw#zdmj'},
            {name: '宗地用途', id: 'jdw#zdyt'},
            {name: '土地等级', id: 'jdw#tddj'},
            {name: '总层数', id: 'jdw#zcs'},
            {name: '是否有电梯', id: 'jdw#sfydt'},
            {name: '不动产权单元代码', id: 'jdw#hdjdydm'},
            {name: '起始层', id: 'jdw#qsc'},
            {name: '终止层', id: 'jdw#zhzhc'},
            {name: '户坐落', id: 'jdw#hzl'},
            {name: '建筑结构', id: 'jdw#jzjg'},
            {name: '规划用途', id: 'jdw#ghyt'},
            {name: '房屋类型', id: 'jdw#fwlx'},
            {name: '房屋性质', id: 'jdw#fwxz'},
            {name: '户型居室', id: 'jdw#hx'},
            {name: '户型结构', id: 'jdw#hxjg'},
            {name: '建筑面积', id: 'jdw#jzmj'},
            {name: '套内建筑面积', id: 'jdw#tnmj'},
        ],
    },
    {
        name: '用益权',
        id: 'jdq',
        children: [
            {name: '登记单元代码', id: 'jdq#djdydm'},
            // {name: '权利类别', id: 'jdq#qllb'},
            // {name: '权利性质', id: 'jdq#qlxz'},
            // {name: '权利类型', id: 'jdq#qllx'},
            // {name: '共有情况', id: 'jdq#gyqk'},
            // {name: '共有份额', id: 'jdq#gyfe'},
            {name: '合同生效日期', id: 'jdq#htsxrq'},
            {name: '合同终止日期', id: 'jdq#htzzrq'},
            {name: '权利起始日期', id: 'jdq#qlqsrq'},
            {name: '权利结束日期', id: 'jdq#qljsrq'},
            {name: '评估价格', id: 'jdq#pgjg'},
            {name: '成交价格', id: 'jdq#cjjg'},
            {name: '物权情况', id: 'jdq#wqqk'},
            {name: '合同号', id: 'jdq#hth'},
            {name: '权证号', id: 'jdq#qzh'},
            {name: '权利人名称', id: 'jdq#qlrmc'},
        ],
    },
    {
        name: '活动',
        id: 'hd',
        children: [
            {name: '业务编号', id: 'hd#ywbh'},
            {name: '业务创建人', id: 'hd#cjrmc'},
            {name: '业务创建单位名称', id: 'hd#cjrdwmc'},
            {name: '理论业务名称', id: 'hd#llywmc'},
            {name: '业务细类名称', id: 'hd#ywxlmc'},
            {name: '创建时间', id: 'hd#cjsj'},
        ]
    }
]

export const applyItems = (keyword) =>{
    if(keyword ){
        if(keyword.indexOf('买卖') !== -1){
            return  syq
        }
        if(keyword.indexOf('抵押') !== -1){
            return  dyq
        }
        if(keyword.indexOf('租赁') !== -1){
            return  yyq
        }

    }
    //返回通用配置
    return all
}


let joinArrayObjProp = (arr, prop) => {
    arr = arr.map(one => one[prop]).filter(data => data)
    return arr.filter((item, index) => arr.indexOf(item, 0) === index).join(',')
}


let translateBaseData = (data, jdrJs, ydrJs, qllb) => {
    console.log('translate', data, jdrJs, ydrJs, qllb)
    //将登人
    let jdrResult = {}
    let sourceData = data.jdr || []
    //根据角色筛选
    if(jdrJs){
        sourceData = sourceData.filter(jdr => jdr.js === jdrJs)
    }
    // jdrResult.qm = '请点击签名'
    // jdrResult.wtdlrqm = '请点击签名'
    jdrResult.jdrqch = joinArrayObjProp(sourceData, 'jdrqch')
    jdrResult.zjlb = joinArrayObjProp(sourceData, 'zjlb')
    jdrResult.zjhm = joinArrayObjProp(sourceData, 'zjhm')
    jdrResult.lxdh = joinArrayObjProp(sourceData, 'lxdh')
    jdrResult.wxh = joinArrayObjProp(sourceData, 'wxh')
    jdrResult.lxdz = joinArrayObjProp(sourceData, 'lxdz')
    jdrResult.fr = joinArrayObjProp(sourceData, 'fr')
    jdrResult.frlxdh = joinArrayObjProp(sourceData, 'frlxdh')
    jdrResult.wtdlr = joinArrayObjProp(sourceData, 'wtdlr')
    jdrResult.wtdlrlxdh = joinArrayObjProp(sourceData, 'wtdlrlxdh')

    //已登人
    let ydrResult = {}
    sourceData = data.ydr || []
    //根据角色筛选
    if(ydrJs){
        sourceData = sourceData.filter(ydr => ydr.js === ydrJs)
    }
    // ydrResult.qm = '请点击签名'
    // ydrResult.wtdlrqm = '请点击签名'
    ydrResult.ydrqch = joinArrayObjProp(sourceData, 'ydrqch')
    ydrResult.zjlb = joinArrayObjProp(sourceData, 'zjlb')
    ydrResult.zjhm = joinArrayObjProp(sourceData, 'zjhm')
    ydrResult.lxdh = joinArrayObjProp(sourceData, 'lxdh')
    ydrResult.wxh = joinArrayObjProp(sourceData, 'wxh')
    ydrResult.lxdz = joinArrayObjProp(sourceData, 'lxdz')
    ydrResult.fr = joinArrayObjProp(sourceData, 'fr')
    ydrResult.frlxdh = joinArrayObjProp(sourceData, 'frlxdh')
    ydrResult.wtdlr = joinArrayObjProp(sourceData, 'wtdlr')
    ydrResult.wtdlrlxdh = joinArrayObjProp(sourceData, 'wtdlrlxdh')

    //权利筛选
    let jdqResult = data.jdq || []
    if(qllb){
        jdqResult = jdqResult.filter(item => item.qllb === qllb)
    }
    jdqResult = jdqResult[0] || {}

    //不动产
    let jdwResult = data.jdw || []
    jdwResult = jdwResult[0] || {}

    //活动
    let hdResult = data.hd || []
    hdResult = hdResult[0] || {}

    return {jdr: jdrResult, ydr: ydrResult, jdw: jdwResult, jdq: jdqResult,hd: hdResult}
}

let syqTranslate = (data) => {
    console.log('qf')
    return translateBaseData(data, '受让方', '出让方', '所有权')
}


let syqClfTranslate = (data) => {
    return translateBaseData(data, '转入方', '转出方', '所有权')
}

let yyqTranslate = (data) => {
    return translateBaseData(data, '承租方', '出租方', '用益权')
}

let dyqTranslate = (data) => {
    return translateBaseData(data, '抵押权方', '抵押方', '抵押权')
}

export const ywInfoTranslate = (lx, data) => {
    if(lx.indexOf('买卖')){
        return  syqTranslate(data);
    }
    if(lx.indexOf('抵押')){
        return dyqTranslate(data)
    }
    if(lx.indexOf('租赁')){
        return yyqTranslate(data)
    }
    //默认返回所有
    return translateBaseData(data, '', '', '')
}
