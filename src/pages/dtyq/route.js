
async function peizhi(sjywmc){
        if(sjywmc.indexOf('项目管理')!=-1){
            return 'detail_dtyq_xmgl'
        }
        else if(sjywmc.indexOf('单位管理')!=-1){
            return 'detail_dtyq_dwgl'
        }
        else if(sjywmc.indexOf('价格会商')!=-1){
            return 'detail_dtyq_jghs'
        }
        else if(sjywmc.indexOf('进度勘察')!=-1){
            return 'detail_dtyq_jdkc'
        }

}
export{
    peizhi
}