//铜陵 菜单后面补全更多信息
function menuName(sjywmc,hdzsmc){
    if(window.baseConfig.versionType.indexOf('铜陵') != -1){
        let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
        if(grInfo.dqdwlb.indexOf('有房家庭')!=-1){
            switch(sjywmc){
                case '存量房转移（买卖）':
                    hdzsmc=`${hdzsmc}(卖方先发起申请)`
            }
        }
    }else{
        return hdzsmc
    }
}
export {
    menuName
}