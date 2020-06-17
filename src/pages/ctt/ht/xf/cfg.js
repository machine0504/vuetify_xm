let cfg = [
    {
        title: '第一章 合同当事人',
        name: 'chapter1',
        content: () => import('../qf/chapter1')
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
