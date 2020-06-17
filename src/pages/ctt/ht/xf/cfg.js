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
