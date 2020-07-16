import {FormItems} from './detail-cfg'
import { zyMerge} from '@/apis/ctt-yw/zy'
import Split from './split-cfg'
let Merge = {
    title($vue) {
        return $vue.zyName + '合并详情'
    },
    editable: true,
    formItems: FormItems,
    pageBtn: [{
        text: '保存',
        click($vue) {
            $vue.$refs.form.validate()
            if ($vue.valid) {
                let pData = {
                    ywxh: $vue.ywdl,
                    ywbh:$vue.params.ywbh,
                }
                let p = {}
                p['old'+$vue.zy] = $vue.params.bussInfo.old
                p[$vue.zy] = $vue.params.bussInfo.new
                pData[$vue.zy + 's'] = [p]

                zyMerge($vue.zy, pData).then(resp => {
                    console.log(resp)
                    $vue.$message.success("合并成功");
                    $vue.$router.go(-1)
                }).catch((err) => {
                    $vue.$message.error(err);
                });
            } else {
                $vue.$message.error('输入校验不合格!')
            }
        }
    }],
    navBtn: [
        {
            text: '合并前',
            icon: 'mdi-text-box-multiple',
            show: true,
        },
        {
            text: '合并后',
            icon: 'mdi-text-box',
            show: true,
        }
    ],
    pageData: {

    }
}

let YwMerge = {
    title($vue) {
        return $vue.zyName + '合并详情'
    },
    editable: false,
    formItems: FormItems,
    showDeleteBth: false,
    pageBtn: [
    ],
    navBtn: Merge.navBtn,
    pageData: Split.YwSplit.pageData
}

let YwMergeEdit = { ...YwMerge,editable: true,pageBtn:Merge.pageBtn}

export default {
    /*注册页面配置*/
    Merge,
    YwMerge,
    YwMergeEdit,
}
