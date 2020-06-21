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
