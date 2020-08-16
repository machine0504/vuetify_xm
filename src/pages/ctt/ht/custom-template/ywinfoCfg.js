export const syq = [
    {
        name: '买方',
        id: 'jdr',
        children: [
            {name: '全称', id: 'jdr#0#jdrqch'},
            {name: '证件名称', id: 'jdr#0#zjmc'},
            {name: '证件号码', id: 'jdr#0#zjhm'},
            {name: '联系电话', id: 'jdr#0#lxdh'},
            {name: '微信号', id: 'jdr#0#wxh'},
            {name: '联系地址', id: 'jdr#0#xxdz'},
            {name: '法人', id: 'jdr#0#fr'},
            {name: '法人联系电话', id: 'jdr#0#frlxdh'},
            {name: '委托代理人', id: 'jdr#0#wtdlr'},
            {name: '委托代理人联系电话', id: 'jdr#0#wtdlrlxdh'},
        ],
    },
    {
        name: '卖方',
        id: 'ydr',
        children: [
            {name: '全称', id: 'jdr#0#jdrqch'},
            {name: '证件名称', id: 'jdr#0#zjmc'},
            {name: '证件号码', id: 'jdr#0#zjhm'},
            {name: '联系电话', id: 'jdr#0#lxdh'},
            {name: '微信号', id: 'jdr#0#wxh'},
            {name: '联系地址', id: 'jdr#0#xxdz'},
            {name: '法人', id: 'jdr#0#fr'},
            {name: '法人联系电话', id: 'jdr#0#frlxdh'},
            {name: '委托代理人', id: 'jdr#0#wtdlr'},
            {name: '委托代理人联系电话', id: 'jdr#0#wtdlrlxdh'},
        ],
    },
    {
        name: '不动产',
        id: 'jdw',
        children: [
            {name: '宗地坐落', id: 'jdw#0#zdzl'},
            {name: '宗地面积', id: 'jdw#0#zdmj'},
            {name: '宗地用途', id: 'jdw#0#zdyt'},
            {name: '土地等级', id: 'jdw#0#tddj'},
            {name: '总层数', id: 'jdw#0#zcs'},
            {name: '是否有电梯', id: 'jdw#0#sfydt'},
            {name: '不动产权单元代码', id: 'jdw#0#hdjdydm'},
            {name: '起始层', id: '#jdw#0#qsc'},
            {name: '终止层', id: 'jdw#0#jdw#0#zhzhc'},
            {name: '户坐落', id: 'jdw#0#jdw#0#hzl'},
            {name: '建筑结构', id: 'jdw#0#jzjg'},
            {name: '规划用途', id: 'jdw#0#ghyt'},
            {name: '房屋类型', id: 'jdw#0#fwlx'},
            {name: '房屋性质', id: 'jdw#0#fwxz'},
            {name: '户型居室', id: 'jdw#0#hx'},
            {name: '户型结构', id: 'jdw#0#hxjg'},
            {name: '建筑面积', id: 'jdw#0#jzmj'},
            {name: '套内建筑面积', id: 'jdw#0#tnmj'},
        ],
    },
    {
        name: '买方物权',
        id: 'jdq',
        children: [
            {name: '登记单元代码', id: 'jdq#0#djdydm'},
            {name: '权利类别', id: 'jdq#0#qllb'},
            {name: '权利性质', id: 'jdq#0#qlxz'},
            {name: '权利类型', id: 'jdq#0#qllx'},
            {name: '共有情况', id: 'jdq#0#gyqk'},
            {name: '共有份额', id: 'jdq#0#gyfe'},
            {name: '合同生效日期', id: 'jdq#0#htsxrq'},
            {name: '合同终止日期', id: 'jdq#0#htzzrq'},
            {name: '权利起始日期', id: 'jdq#0#qlqsrq'},
            {name: '权利结束日期', id: 'jdq#0#qljsrq'},
            {name: '评估价格', id: 'jdq#0#pgjg'},
            {name: '成交价格', id: 'jdq#0#cjjg'},
            {name: '物权情况', id: 'jdq#0#wqqk'},
            {name: '合同号', id: 'jdq#0#hth'},
            {name: '权证号', id: 'jdq#0#qzh'},
            {name: '权利人名称', id: 'jdq#0#qlrmc'},
        ],
    },
    {
        name: '卖方物权',
        id: 'ydq',
        children: [
            {name: '登记单元代码', id: 'ydq#0#djdydm'},
            {name: '权利类别', id: 'ydq#0#qllb'},
            {name: '权利性质', id: 'ydq#0#qlxz'},
            {name: '权利类型', id: 'ydq#0#qllx'},
            {name: '共有情况', id: 'ydq#0#gyqk'},
            {name: '共有份额', id: 'ydq#0#gyfe'},
            {name: '合同生效日期', id: 'ydq#0#htsxrq'},
            {name: '合同终止日期', id: 'ydq#0#htzzrq'},
            {name: '权利起始日期', id: 'ydq#0#qlqsrq'},
            {name: '权利结束日期', id: 'ydq#0#qljsrq'},
            {name: '评估价格', id: 'ydq#0#pgjg'},
            {name: '成交价格', id: 'ydq#0#cjjg'},
            {name: '物权情况', id: 'ydq#0#wqqk'},
            {name: '合同号', id: 'ydq#0#hth'},
            {name: '权证号', id: 'ydq#0#qzh'},
            {name: '权利人名称', id: 'ydq#0#qlrmc'},
        ],
    }
]

let translateBaseData = (data,jdrJs,ydrJs,jdq) => {

    //将登人
    let jdrList = []
    let sourceData = data.jdr || []
        //根据角色筛选
    // sourceData.filter( jdr => )
    // for(let jdr of sourceData){
    //     // if()
    // }



}

