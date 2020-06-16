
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
        name:'chapter3',
        content: () => import('./chapter4')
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
