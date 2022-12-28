//有房家庭-开发企业菜单名称修改
function nameExit(data) {
    if (window.baseConfig.versionType.indexOf('连云港') !== -1) {
        if (data.indexOf('存量房买卖抵') !== -1) {
            data = '二手房买卖(买家贷款)'
        }
        else if (data.indexOf('存量房转移') !== -1) {
            data = '二手房买卖(买家全款)'
        }
        else if (data === '现房买卖') {
            data = '新购商品房办证(全款)'
        }
        else if (data.indexOf('现房买卖抵') !== -1) {
            data = '新购商品房办证(贷款)'
        }
    }
    else if (window.baseConfig.versionType.indexOf('铜陵') !== -1) {
        if (data.indexOf('存量房买卖抵') !== -1) {
            data = '二手房买卖(买方贷款)'
        }
        else if (data.indexOf('存量房转移') !== -1) {
            data = '二手房买卖(买方全款)'
        }
        else if (data === '现房买卖') {
            data = '新购商品房办证(买方全款)'
        }
        else if (data.indexOf('现房买卖抵') !== -1) {
            data = '新购商品房办证(买方贷款)'
        }
    }else if (window.baseConfig.versionType.indexOf('北海') !== -1){
        if (data.indexOf('存量房买卖合同注销') !== -1) {
            data = '存量房买卖合同网签备案撤销'
        }
    }
    return data
}
export {
    nameExit
}