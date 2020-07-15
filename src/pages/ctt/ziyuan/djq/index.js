import hddy from './hddy-cfg'
import detailCfg from './detail-cfg'
import listCfg from './list-cfg'
import mergeCfg from './merge-cfg'
import splitCfg from './split-cfg'


export default {
    name:'地籍区',
    /*活动定义*/
    hddy,
    /*所有页面定义*/
    data:{
        ...listCfg.data,
        ...detailCfg.data,
        ...mergeCfg.data,
        ...splitCfg.data,
    },
    /*所有页面组件(必须写在最后)*/
    component: {
        ...listCfg.component,
        ...detailCfg.component,
        ...mergeCfg.component,
        ...splitCfg.component,
    },
}
