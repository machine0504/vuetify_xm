function unitConfig(k) {
    if (k === 'dwlb') {
        return '单位类别'
    }
    else if(k==='dwqch'){
        return '单位全称'
    }
    else if(k==='zjhm'){
        return '社会统一信用代码'
    }
    else if(k==='sshy'){
        return '所属行业'
    }
    else if(k==='fddbrqc'){
        return '法定代表人名称'
    }
    else if(k==='txdz'){
        return '通讯地址'
    }
    else if(k==='qyzzzsh'){
        return '企业资质证书号'
    }
    else if(k==='fzrqch'){
        return '管理员姓名'
    }
    else if(k==='fzrzjhm'){
        return '管理员证件号'
    }
    else if(k==='fzrlxdh'){
        return '管理员联系电话'
    }
    else if(k==='khyh'){
        return '开户银行'
    }
    else if(k==='yhzh'){
        return '银行账号'
    }
    else if(k==='yyzz'){
        return '营业执照'
    }
    else if(k==='zzjgdm'){
        return '组织机构代码'
    }
    else {
        return k
    }
}
export {
    unitConfig
}