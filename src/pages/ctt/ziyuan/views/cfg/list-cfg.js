import {zy_querybycjr, zyyw_querylist} from '@/apis/ctt-yw/zy'

let navButtons = [
    {
        text($vue){
            return $vue.zyName + '列表'
        },
        icon: 'mdi-locker-multiple',
        show: true,
        value: 'List',
        click($vue){
            $vue.$parent.goTo('List', false)
        },
    },
    {
        text: '填写',
        icon: 'mdi-clipboard-arrow-right',
        value: 'FillIn',
       click($vue){
            $vue.$parent.goTo('FillIn')
        },
        show($vue){
            return $vue.ywxh == $vue.hddy.xjtx || $vue.ywxh == $vue.hddy.zxtx || $vue.ywxh == $vue.hddy.bgtx || $vue.ywxh == $vue.hddy.hbtx || $vue.ywxh == $vue.hddy.cftx
        },
    },
    {
        text: '审核',
        icon: 'mdi-clipboard-arrow-right',
        value: 'Approve',
       click($vue){
            $vue.$parent.goTo('Approve')
        },
        show($vue){
            return $vue.ywxh == $vue.hddy.bgsh || $vue.ywxh == $vue.hddy.cfsh || $vue.ywxh == $vue.hddy.hbsh || $vue.ywxh == $vue.hddy.xjsh || $vue.ywxh == $vue.hddy.zxsh
        },
    },
    {
        text: '反馈',
        icon: 'mdi-clipboard-check',
        value: 'Feedback',
       click($vue){
            $vue.$parent.goTo('Feedback')
        },
        show: true,
    },
]

let title = ($vue) => {
    let ywxh = $vue.ywxh
    let name = $vue.cfg.name
    if (ywxh == $vue.hddy.xjtx) {
        return name + '新建申请'
    }
    if (ywxh == $vue.hddy.xjsh) {
        return name + '新建审核'
    }
    if (ywxh == $vue.hddy.bgtx) {
        return name + '变更申请'
    }
    if (ywxh == $vue.hddy.bgsh) {
        return name + '变更审核'
    }
    if (ywxh == $vue.hddy.zxtx) {
        return name + '注销申请'
    }
    if (ywxh == $vue.hddy.zxsh) {
        return name + '注销审核'
    }
    if (ywxh == $vue.hddy.hbtx) {
        return name + '合并申请'
    }
    if (ywxh == $vue.hddy.hbsh) {
        return name + '合并审核'
    }
    if (ywxh == $vue.hddy.cftx) {
        return name + '拆分申请'
    }
    if (ywxh == $vue.hddy.cfsh) {
        return name + '拆分审核'
    }
    return name
}
let List = {
    title,
    showSearch: true,
    showHbBtn($vue) {
        return $vue.ywxh == $vue.hddy.hbtx
    },
    hbBtnClick($vue) {
        if(!$vue.selectedItems.length || $vue.selectedItems.length < 2 ){
            $vue.$message.error(`待合并${$vue.zyName}不能少于2个,请确认!`)
            return false
        }else if($vue.selectedItems.length >= 5){
            $vue.$message.error(`目前待合并${$vue.zyName}最多为5个,请确认!`);
            return false
        }else {
            console.log('打印下合并数据',$vue.selectedItems)
            // $vue.$store.commit('CTTYw/zy/clearOrigins')
            // $vue.$store.commit('CTTYw/zy/setOrigins',$vue.selectedItems)
            let bussInfo = {
                old:$vue.selectedItems,
                new: [{...$vue.selectedItems[0]}]
            }
            $vue.$parent.goTo('merge', true, {bussInfo,xzqhItems: $vue.params.xzqhItems})
        }
    },
    tableShowSelect($vue) {
        return $vue.ywxh == $vue.hddy.hbtx
    },
    tableQueryByPage(pageNo, perPageNum, $vue) {
        let params = {}
        if ($vue.search) {
            params.djqxh = $vue.search
        }
        return zy_querybycjr($vue.zy, pageNo, perPageNum, params)
    },
    showXjBtn($vue){
        return $vue.ywxh == $vue.hddy.xjtx
    },
    xjBtnClick($vue){
        $vue.$parent.goTo('create',true)
    },
    navButtons,
}


let Approve = {
    title,
    navButtons,
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        let ywxh = $vue.ywxh
        let postData = {}
        postData.zt = 0
        return zyyw_querylist(ywxh, $vue.zy, pageNo, perPageNum, postData)
    },
}


let FillIn = Approve

let Feedback = {
    title,
    navButtons,
    tableQueryByPage: (pageNo, perPageNum, $vue) => {
        let postData = {}
        let ywxh = $vue.ywdl//业务大类
        return zyyw_querylist(ywxh, $vue.zy, pageNo, perPageNum, postData)
    },
}

export default {
    /*注册页面配置*/
    List,
    Feedback,
    Approve,
    FillIn,

}
