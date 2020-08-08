let cfg = [
    {
        title: '第一章 合同当事人',
        name: 'chapter1',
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
        title: '第五章 商品房质量及保修责任',
        name:'chapter5',
        content: () => import('./chapter5')
    },
    {
        title: '第六章  房屋登记',
        name:'chapter6',
        content: () => import('./chapter6')
    },
    {
        title: '第七章  物业管理',
        name:'chapter7',
        content: () => import('./chapter7')
    },
    {
        title: '第八章  其他事项',
        name:'chapter8',
        content: () => import('./chapter8')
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
