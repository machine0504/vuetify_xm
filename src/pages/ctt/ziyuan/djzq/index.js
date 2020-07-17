import detailCfg from './detail-cfg'
import listCfg from './list-cfg'
import mergeCfg from './merge-cfg'
import splitCfg from './split-cfg'
import changeCfg from './change-cfg'


export default {
    name: '地籍子区',
    /*活动定义*/
    hddy: {
        //新建
        xjsq: 6608,
        xjtx: 7823,
        xjsh: 7828,
        //注销
        zxsq: 6613,
        zxtx: 7833,
        zxsh: 7838,
        //变更
        bgsq: 6618,
        bgtx: 7843,
        bgsh: 7848,
        //合并
        hbsq: 6623,
        hbtx: 7853,
        hbsh: 7858,
        //拆分
        cfsq: 6628,
        cftx: 7863,
        cfsh: 7868,

    },
    /*所有页面定义*/
    ...listCfg,
    ...detailCfg,
    ...mergeCfg,
    ...splitCfg,
    ...changeCfg,

}
