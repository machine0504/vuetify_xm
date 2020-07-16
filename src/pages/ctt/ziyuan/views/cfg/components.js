let List = () => import('../List')
let Detail = () => import('../Detail')
let Merge = () => import('../Merge')
let Split = () => import('../Split')

export default {
    List: List,
    Feedback: List,
    FillIn: List,
    Approve: List,

    Detail: Detail,
    YwDetail: Detail,
    YwDetailEdit: Detail,
    Change: Detail,
    Cancel: Detail,
    Create: Detail,

    Merge: Merge,
    Split: Split,
}

