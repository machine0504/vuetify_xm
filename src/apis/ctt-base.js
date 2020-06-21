import Vue from 'vue'
import http from '../common/http'

const $APPCONSTANT = {
    OPER_SUCCESS: "操作成功",
    OPER_ERROR: "操作失败",
    ERR_NOT_NULL: "必填信息不能为空",
    ITEMSPERPAGE: 10
}
console.log("加载初始");
Vue.prototype.$CT = $APPCONSTANT;

//提交
export const ctt_workflow_submit = (hdxh, ywbh, yijian) => {
    console.log("ctt_workflow_submit", hdxh, ywbh, yijian);
    return http.post('/workflow/submit', {
        "hdxh": hdxh, // * 业务序号（对应流程步骤的序号）
        "ywbh": ywbh, // * 业务编号
        "yijian": yijian ? yijian : "默认同意", // * 意见内容。
        "uuid": null //如果是提交返回提示信息（warn）的时候，二次提交需要携带该uuid.
    });
};
Vue.prototype.$ctt_workflow_submit = ctt_workflow_submit;

//回退
export const ctt_workflow_back = (hdxh, ywbh, yijian) => {
   console.log("ctt_workflow_back", hdxh, ywbh, yijian);
   return http.post('/workflow/back', {
       "hdxh": hdxh, // * 业务序号（对应流程步骤的序号）
       "ywbh": ywbh, // * 业务编号
       "yijian": yijian ? yijian : "默认不同意", // * 意见内容。
       "uuid": null //如果是提交返回提示信息（warn）的时候，二次提交需要携带该uuid.
   });
};
Vue.prototype.$ctt_workflow_back = ctt_workflow_back;

//单位个人模块用到的，所有数据字典的数据源：
export const ctt_selectList = {
    //拷贝数据
    tempxx: [{
        id: "xxx1",
        name: "xxx1"
    }, {
        id: "xxx2",
        name: "xxx2"
    }],
    //民族
    mz: [{
        id: "汉族",
        name: "汉族"
    }, {
        id: "彝族",
        name: "彝族"
    }, {
        id: "壮族",
        name: "壮族"
    }],
    //单位类别
    dwlb: [{
        id: "出让方",
        name: "出让方"
    }, {
        id: "受让方",
        name: "受让方"
    }, {
        id: "抵押方",
        name: "抵押方"
    }, {
        id: "抵押权方",
        name: "抵押权方"
    }, {
        id: "出租方",
        name: "出租方"
    }, {
        id: "承租方",
        name: "承租方"
    }, {
        id: "被限制方",
        name: "被限制方"
    }, {
        id: "限制方",
        name: "限制方"
    }],
    //单位证件类别
    orgzjlb: [{
        id: "统一社会信用代码证",
        name: "统一社会信用代码证"
    }, {
        id: "营业执照",
        name: "营业执照"
    }, {
        id: "组织机构代码",
        name: "组织机构代码"
    }],
    //个人证件类别
    grzjlb: [{
        id: "居民身份证",
        name: "居民身份证"
    }],
    //所属行业
    sshy: [{
        id: "房地产",
        name: "房地产"
    }, {
        id: "交邮",
        name: "交邮"
    }, {
        id: "金融",
        name: "金融"
    }, {
        id: "服务",
        name: "服务"
    }],
    //个人类别
    grlb: [{
        id: "法定代表人",
        name: "法定代表人"
    }, {
        id: "股东",
        name: "股东"
    }, {
        id: "总负责人",
        name: "总负责人"
    }, {
        id: "财务负责人",
        name: "财务负责人"
    }, {
        id: "出让方",
        name: "出让方"
    }, {
        id: "受让方",
        name: "受让方"
    }, {
        id: "抵押方",
        name: "抵押方"
    }, {
        id: "抵押权方",
        name: "抵押权方"
    }, {
        id: "出租方",
        name: "出租方"
    }, {
        id: "承租方",
        name: "承租方"
    }, {
        id: "被限制方",
        name: "被限制方"
    }, {
        id: "限制方",
        name: "限制方"
    }],
    //省
    s: [{
        fid: null,
        id: "北京市",
        name: "北京市"
    }, {
        fid: null,
        id: "天津市",
        name: "天津市"
    }],
    //市
    sh: [{
            fid: 1,
            id: "东城区",
            name: "东城区"
        },
        {
            fid: 1,
            id: "新城区",
            name: "新城区"
        },
        {
            fid: 2,
            id: "和平区",
            name: "和平区"
        }, {
            fid: 2,
            id: "新港区",
            name: "新港区"
        }
    ],
    //区
    qx: [{
            fid: 1,
            id: "东城区",
            name: "东城区"
        }, {
            fid: 1,
            id: "西城区",
            name: "西城区"
        },
        {
            fid: 2,
            id: "和平区",
            name: "和平区"
        }, {
            fid: 2,
            id: "新港区",
            name: "新港区"
        }
    ]
};

Vue.prototype.$selectList = ctt_selectList
