import {FormItems} from './detail-cfg'
import {zy_queryywdetail, zySplit} from '@/apis/ctt-yw/zy'
import {queryXZQHItem} from '@/pages/ctt/ziyuan/djq/util'

let Split = {
    title($vue) {
        return $vue.zyName + '拆分详情'
    },
    editable: true,
    formItems: FormItems,
    showDeleteBth: true,
    pageBtn: [
        {
            text: '添加',
            show: true,
            click: ($vue) => {
                if ($vue.params.newItems.length >= 5) {
                    $vue.$message.error("目前最多拆分为5个!", 2000);
                } else {
                    $vue.params.newItems.push({...$vue.params.bussInfoItems[0]})
                }
            }
        },
        {
            text: '拆分',
            show: true,
            click: ($vue) => {
                //校验
                $vue.$refs.form.validate()
                if ($vue.valid) {
                    if ($vue.params.bussInfo.new.length < 2) {
                        $vue.$message.error("拆分后的层不应少于2个，请确认")
                        return false
                    }

                    let pData = {
                        ywxh: $vue.ywdl,
                        ywbh: $vue.ywbh,
                    }
                    let p = {}
                    p['old' + $vue.zy] = $vue.params.bussInfo.old
                    p[$vue.zy] = $vue.params.bussInfo.new
                    pData[$vue.zy + 's'] = [p]

                    zySplit($vue.zy, pData).then(resp => {
                        console.log(resp)
                        $vue.$message.success("操作成功");
                        $vue.$router.go(-1)
                    }).catch((err) => {
                        $vue.$message.error(err);
                    });

                } else {
                    $vue.$message.error("输入校验不合格!");
                }
            }
        }
    ],
    navBtn: [
        {
            text: '拆分前',
            icon: 'mdi-text-box',
            show: true,
        },
        {
            text: '拆分后',
            icon: 'mdi-text-box-multiple',
            show: true,
        }
    ],
    pageData: {

    }
}

let YwSplit = {
    title($vue) {
        return $vue.zyName + '拆分详情'
    },
    editable: false,
    formItems: FormItems,
    showDeleteBth: false,
    pageBtn: [
    ],
    navBtn: Split.navBtn,
    pageData: {
        xzqhItems: queryXZQHItem,
        bussInfo($vue) {
            return new Promise((resolve, reject) => {
                let postData = {
                    ywbh: $vue.params.ywbh
                }
                zy_queryywdetail($vue.zy, postData).then(resp => {
                    console.log('页面初始化数据', resp)
                    let items = resp[$vue.zy+'s'][0]
                    console.log({
                        old: items['old'+$vue.zy],
                        new: items[$vue.zy],
                    })
                    resolve({
                        old: items['old'+$vue.zy],
                        new: items[$vue.zy],
                    })
                }).catch(err => {
                    reject(err)
                })
            })
        }
    }
}

let YwSplitEdit = { ...YwSplit,editable: true,pageBtn:Split.pageBtn}

export default {
    /*注册页面配置*/
    Split,
    YwSplit,
    YwSplitEdit,
}
