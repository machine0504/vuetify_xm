import validateRules from '@/common/validate-rules'
import {queryXzqhList} from '@/apis/ctt-djq'
import {zy_add, zyChange, zyCancel} from '@/apis/ctt-yw/zy'
import hddy from './hddy-cfg'

let formItems = [
    {
        text: '行政区划',
        value: 'xzqhxh',
        type: 'select',
        items: 'xzqhItems',
        noDataText: '未匹配到信息,请切换关键字',
        rules: validateRules.NOEmpty,
        disabled: false,
        hint: '必填',
    },
    {
        text: '名称',
        value: 'djqmc',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
    },
    {
        text: '街道办/乡镇',
        value: 'jdb',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
    },
    {
        text: '面积',
        value: 'jdxzmj',
        type: 'input',
        hint: '必填',
        rules: validateRules.NOEmpty,
        counter: true,
        number: true,
    },
    {
        text: '图元序号',
        value: 'jdxztyxh',
        type: 'input',
        rules: validateRules.NOEmpty,
        hint: '必填',
        counter: true,
        number: true,
    },
    {
        text: '图元编码',
        value: 'jdxztybm',
        type: 'input',
        rules: validateRules.NOEmpty,
        hint: '必填',
        counter: true,
        number: true,
    },
    {
        text: '登记单元代码',
        value: 'djqdjdydm',
        type: 'input',
        rules: validateRules.nullableAndMinLength(7),
        maxlength: 9,
        counter: 9,
        nullable: true

    },
    {
        text: '代码',
        value: 'jdxzdm',
        type: 'input',
        counter: true,
    },
    // {
    //     text: '矢量图',
    //     value: 'jdxzslt',
    //     type: 'file',
    //     rules: validateRules.NOEmpty,
    //     counter:true,
    // },
    // {
    //     text: '影像图',
    //     value: 'jdxzyxt',
    //     type: 'file',
    //     rules: validateRules.NOEmpty,
    //     counter:true,
    // },

    {
        text: '界限(要素)代码',
        value: 'jdxzjxdm',
        type: 'input',
    },
    {
        text: '界限类型',
        value: 'jdxzjxlx',
        type: 'input'
    },
    {
        text: '界限性质',
        value: 'jdxzjxxz',
        type: 'input'
    },
    {
        text: '文件名称',
        value: 'jdxzwjmc',
        type: 'input'
    },
]

let Detail = {
    title: '地籍区详细信息',
    formItems,
    editable: false,
    pageBtn: [],
    pageData: {}
}

let Create = {
    title: '地籍区新建申请',
    formItems,
    editable: true,
    pageBtn() {
        //判断显示的按钮 注销/保存
        return [{
            text: '保存',
            click($vue) {
                $vue.$refs.form.validate()
                if ($vue.valid) {
                    let postData = {
                        ywxh: hddy.xjtx,
                        ywbh: $vue.ywbh_yw,
                        djq: $vue.params.bussInfoItems
                    }
                    console.log(postData)
                    zy_add('djq', postData).then(resp => {
                        console.log('保存返回值:', resp)
                        if (resp) {
                            $vue.params.ywbh = resp.ywbh
                            $vue.bussinfoItems = resp.djq
                        }
                        $vue.$message.success("操作成功")
                    }).catch((err) => {
                        $vue.$message.error(err)
                    })
                } else {
                    $vue.$message.error('输入校验不合格!')
                }
            }
        }]
    },
    pageData: {
        bussInfoItems: [{}],
        xzqhItems($vue) {
            return new Promise((resolve, reject) => {
                queryXzqhList().then(resp => {
                    console.log(resp)
                    let result = []
                    for (let item of resp.rows) {
                        let text = item.qxmc
                        if (item.sh2mc) {
                            text = item.sh2mc + '-' + text
                        }
                        if (item.sh1mc) {
                            text = item.sh1mc + '-' + text
                        }
                        result.push({
                            value: item.xzqhxh,
                            text: text
                        })
                    }
                    resolve(result)
                }).catch(err => {
                    reject(err)
                })
            })
        },
    }
}

let Change = {
    title: '地籍区变更',
    formItems,
    editable: true,
    pageBtn() {
        //判断显示的按钮 注销/保存
        return [{
            text: '保存',
            click($vue) {
                $vue.$refs.form.validate()
                if ($vue.valid) {
                    let postData = {
                        ywxh: hddy.xjtx,
                        ywbh: $vue.ywbh_yw,
                        djq: $vue.params.bussInfoItems
                    }
                    console.log(postData)
                    zyChange('djq', postData).then(resp => {
                        console.log('保存返回值:', resp)
                        if (resp) {
                            $vue.params.ywbh = resp.ywbh
                            $vue.bussinfoItems = resp.djq
                        }
                        $vue.$message.success("操作成功")
                    }).catch((err) => {
                        $vue.$message.error(err)
                    })
                } else {
                    $vue.$message.error('输入校验不合格!')
                }
            }
        }]
    },
    pageData: {
        xzqhItems: Create.pageData.xzqhItems
    }
}

let Cancel = {
    title: '地籍区注销',
    formItems,
    editable: false,
    pageBtn() {
        //判断显示的按钮 注销/保存
        return [{
            text: '保存',
            click($vue) {
                $vue.$refs.form.validate()
                if ($vue.valid) {
                    let postData = {
                        ywxh: hddy.xjtx,
                        ywbh: $vue.ywbh_yw,
                        djq: $vue.params.bussInfoItems
                    }
                    console.log(postData)
                    zyCancel('djq', postData).then(resp => {
                        console.log('保存返回值:', resp)
                        $vue.$router.push(-1)
                        $vue.$message.success("操作成功")
                    }).catch((err) => {
                        $vue.$message.error(err)
                    })
                } else {
                    $vue.$message.error('输入校验不合格!')
                }
            }
        }]
    },
    pageData: {
        xzqhItems: Create.pageData.xzqhItems
    }
}

export const FormItems = formItems

let component = () => import('../views/Detail')
export default {
    /*注册组件*/
    component: {
        Detail: component,
        Change: component,
        Cancel: component,
        Create: component,
    },

    /*注册页面配置*/
    data:{
        Create,
        Detail,
        Change,
        Cancel,
    }
}

