import validateRules from '@/common/validate-rules'
import {queryXzqhList} from '@/apis/ctt-djq'
import {zy_add, zyChange, zyCancel, zy_queryywdetail} from '@/apis/ctt-yw/zy'
import hddy from './hddy-cfg'
import {queryXZQHItem} from '@/pages/ctt/ziyuan/djq/list-cfg'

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
    // {
    //     text: '街道办/乡镇',
    //     value: 'jdb',
    //     type: 'input',
    //     hint: '必填',
    //     rules: validateRules.NOEmpty,
    //     counter: true,
    // },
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

let Create = {
    title($vue) {
        return $vue.zyName + '新建'
    },
    formItems,
    editable: true,
    pageBtn: [{
        text: '保存',
        click($vue) {
            $vue.$refs.form.validate()
            if ($vue.valid) {
                let postData = {
                    ywxh: hddy.xjtx,
                    ywbh: $vue.params.ywbh === undefined ? null : $vue.params.ywbh,
                }
                postData[$vue.zy] = $vue.params.bussInfoItems,
                    console.log(postData)
                zy_add($vue.zy, postData).then(resp => {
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
    }],
    pageData: {
        bussInfoItems: [{}],
        xzqhItems: queryXZQHItem,
    }
}

let Detail = {
    title: '地籍区详细信息',
    formItems,
    editable: false,
    pageBtn: [{
        text: '返回',
        click($vue) {
            $vue.$router.go(-1)
        }
    }],
}

let YwDetail = {
    ...Detail,
    pageData: {
        xzqhItems: queryXZQHItem,
        bussInfoItems($vue) {
            return new Promise((resolve, reject) => {
                let postData = {
                    ywbh: $vue.params.ywbh
                }
                zy_queryywdetail($vue.zy, postData).then(resp => {
                    console.log('页面初始化数据', resp)
                    resolve(resp[$vue.zy])
                }).catch(err => {
                    reject(err)
                })
            })
        }
    }
}

let YwDetailEdit = {
    ...YwDetail,
    editable: true,
    pageBtn: [...Create.pageBtn],
}


let Change = {
    title($vue) {
        return $vue.zyName + '变更'
    },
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
                        ywbh: $vue.params.ywbh === undefined ? null : $vue.params.ywbh,
                    }
                    postData[$vue.zy] = $vue.params.bussInfoItems
                    zyChange($vue.zy, postData).then(resp => {
                        console.log('保存返回值:', resp)
                        if (resp) {
                            $vue.params.ywbh = resp.ywbh
                            $vue.bussinfoItems = resp.djq
                        }
                        $vue.$message.success("操作成功")
                        $vue.$router.go(-1)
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
    title($vue) {
        return $vue.zyName + '注销'
    },
    formItems,
    editable: false,
    pageBtn() {
        //判断显示的按钮 注销/保存
        return [{
            text: '注销',
            click($vue) {
                $vue.$refs.form.validate()
                if ($vue.valid) {
                    let postData = {
                        ywxh: $vue.hddy.zxtx,
                        ywbh: $vue.params.ywbh === undefined ? null : $vue.params.ywbh,
                        djq: $vue.params.bussInfoItems
                    }
                    console.log(postData)
                    zyCancel($vue.zy, postData).then(resp => {
                        console.log('保存返回值:', resp)
                        $vue.$router.go(-1)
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


export default {
    /*注册页面配置*/
    Create,
    Detail,
    YwDetail,
    YwDetailEdit,
    Change,
    Cancel,
}

