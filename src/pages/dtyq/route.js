function peizhi(ywxh){
    //项目管理
    if(ywxh=='21315'){
        return 'detail_dtyq_xmgl'
    }
    //单位管理
    else if(ywxh=='21215'){
        return 'detail_dtyq_dwgl'
    }
    //价格会商
    else if(ywxh=='21415'){
        return 'detail_dtyq_jghs'
    }
}
export{
    peizhi
}