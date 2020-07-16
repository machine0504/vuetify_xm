let List = () => import('../List')
let Detail = () => import('../Detail')
let Merge = () => import('../Merge')
let Split = () => import('../Split')
let Change = () => import('../Change')


export default {
    List: List,
    Feedback: List,
    FillIn: List,
    Approve: List,

    Detail: Detail,
    YwDetail: Detail,
    YwDetailEdit: Detail,
    Cancel: Detail,
    Create: Detail,

    Merge: Merge,
    YwMerge: Merge,
    YwMergeEdit: Merge,

    Split: Split,
    YwSplit: Split,
    YwSplitEdit: Split,

    Change: Change,
    YwChange: Change,
    YwChangeEdit: Change,
}

