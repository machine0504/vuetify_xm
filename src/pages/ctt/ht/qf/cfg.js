
let cfg =[
    {
        title: '第一章 合同当事人',
        name:'chapter1',
        content: () => import('./chapter1')
    },
    {
        title: '第二章 商品房基本情况',
        name:'chapter2',
        content: () => import('./chapter2')
    },
    {
        title: '第三章 商品房价款',
        name:'chapter3',
        content: () => import('./chapter3')
    },
    {
        title: '第四章 商品房交付条件与交付手续',
        name:'chapter4',
        content: () => import('./chapter4')
    },
    {
        title: '第五章 面积差异处理方式',
        name:'chapter5',
        content: () => import('./chapter5')
    },
    {
        title: '第六章 规划设计变更',
        name:'chapter6',
        content: () => import('./chapter6')
    },
    {
        title: '第七章 商品房质量及保修责任',
        name:'chapter7',
        content: () => import('./chapter7')
    },
    {
        title: '第八章 合同备案与房屋登记',
        name:'chapter8',
        content: () => import('./chapter8')
    },
    {
        title: '第九章 前期物业管理',
        name:'chapter9',
        content: () => import('./chapter9')
    },
    {
        title: '第十章 其他事项',
        name:'chapter10',
        content: () => import('./chapter10')
    }
]

export const steps = cfg

export const chapters = () =>{
    let res = {}
    cfg.forEach( item => {
        res[item.name] = item.content
    })
    return res
}
