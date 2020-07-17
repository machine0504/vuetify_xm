import {zy_add, zyChange, zyCancel, zy_queryywdetail} from '@/apis/ctt-yw/zy'

let Create = {
    title($vue) {
        return $vue.zyName + '新建'
    },
    editable: true,
    pageBtn: [{
        text: '保存',
        click($vue) {
            $vue.$refs.form.validate()
            if ($vue.valid) {
                //自定义校验
                let validator = $vue.cfg.saveValidator
                if(validator !== undefined && validator !== null){
                    let res = validator
                    if(validator instanceof Function){
                        res = validator($vue,$vue.params.bussInfo.old,$vue.params.bussInfo.new)
                    }
                    if(!res){
                        return
                    }
                }
                let postData = {
                    ywxh: $vue.hddy.xjtx,
                    ywbh: $vue.params.ywbh === undefined ? null : $vue.params.ywbh,
                }
                postData[$vue.zy] = $vue.params.bussInfoItems,
                    console.log(postData)
                zy_add($vue.zy, postData).then(resp => {
                    console.log('保存返回值:', resp)
                    // if (resp) {
                    //     $vue.params.ywbh = resp.ywbh
                    //     $vue.bussinfoItems = resp.djq
                    // }
                    $vue.$router.go(-1)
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
    }
}

let Detail = {
    title: '地籍区详细信息',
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

let Cancel = {
    title($vue) {
        return $vue.zyName + '注销'
    },
    editable: false,
    pageBtn: [{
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
    }],
    pageData: {
        xzqhItems: Create.pageData.xzqhItems
    }
}


export default {
    /*注册页面配置*/
    Create,
    Detail,
    YwDetail,
    YwDetailEdit,
    Cancel,
}

