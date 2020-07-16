import detailCfg from './detail-cfg'
import listCfg from './list-cfg'
import mergeCfg from './merge-cfg'
import splitCfg from './split-cfg'
import changeCfg from './change-cfg'


export default {
    name: '地籍区',
    /*活动定义*/
    hddy: {
        //新建
        xjsq: 6583,
        xjtx: 7773,
        xjsh: 7778,
        //注销
        zxsq: 6588,
        zxtx: 7783,
        zxsh: 7788,
        //变更
        bgsq: 6593,
        bgtx: 7793,
        bgsh: 7798,
        //合并
        hbsq: 6598,
        hbtx: 7803,
        hbsh: 7808,
        //拆分
        cfsq: 6603,
        cftx: 7813,
        cfsh: 7818,

    },
    /*所有页面定义*/
    ...listCfg,
    ...detailCfg,
    ...mergeCfg,
    ...splitCfg,
    ...changeCfg,

}
