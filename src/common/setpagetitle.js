const title = window.baseConfig.versionType.indexOf('盐城')!=-1?"一体化交易登记纳税":"不动产登记交易";//可以在这里直接定义，也可以在一个地方统一设置再在这里引入

export default function setPageTitle(pageTitle) {
    //苏服办
    let ua = navigator.userAgent
    if (ua.indexOf('hanweb') != -1) {
        if (pageTitle) {
            return `${pageTitle} - ${title}`;
        }
        return `${title}`;
    }else if(window.baseConfig.versionType.indexOf('盐城')!=-1){
        return '一体化交易登记纳税'
    }else if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
        return '不动产服务一体化平台'
    }else if(window.baseConfig.versionType.indexOf('合浦')!=-1){
        return '合浦县商品房交易管理系统'
    }else if(window.baseConfig.versionType.indexOf('延安')!=-1){
        return '延安市不动产一体化系统'
    }
    else{
        return ''
    }
}
