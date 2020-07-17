
import { zyChange} from '@/apis/ctt-yw/zy'
import Split from './split-cfg'
let Change = {
    title($vue) {
        return $vue.zyName + '变更详情'
    },
    editable: true,
    pageBtn: [{
        text: '变更',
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

                let pData = {
                    ywxh: $vue.ywdl,
                    ywbh:$vue.params.ywbh,
                }
                let p = {}
                p['old'+$vue.zy] = $vue.params.bussInfo.old
                p[$vue.zy] = $vue.params.bussInfo.new
                pData[$vue.zy + 's'] = [p]

                zyChange($vue.zy, pData).then(resp => {
                    console.log(resp)
                    $vue.$message.success("变更成功");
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
            text: '变更前',
            icon: 'mdi-text-box',
            show: true,
        },
        {
            text: '变更后',
            icon: 'mdi-text-box-multiple',
            show: true,
        }
    ],
    pageData: {

    }
}

let YwChange = {
    title($vue) {
        return $vue.zyName + '变更详情'
    },
    editable: false,
    showDeleteBth: false,
    pageBtn: [
    ],
    navBtn: Change.navBtn,
    pageData: Split.YwSplit.pageData
}

let YwChangeEdit = { ...YwChange,editable: true,pageBtn:Change.pageBtn}

export default {
    /*注册页面配置*/
    Change,
    YwChange,
    YwChangeEdit,
}
