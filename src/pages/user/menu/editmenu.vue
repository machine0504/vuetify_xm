<template>
    <v-container fluid></v-container>
</template>
<script>
export default {
    data(){
        return{
            menuArr:[]
        }
    },
    created(){
        this.$http.post('/qx/getMenusByGroupid',{
            hdfzxh:this.$route.query.hdfzxh
        }).then(res=>{
            console.log(res)
            if(res.length>0){}
    //     res.forEach((item, i) => {
    //     for (let sunItem of item.children) {
    //         if (sunItem.xtmc === '一体化'&&sunItem.hdmc=='申请') {
    //             try {
    //                 typeArray.push({
    //                     name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc : sunItem.sjywmc.split("/")[0],
    //                     fn: () => {
    //                         if (shzt === '已审核') {
    //                             console.log(77788899,Vue.prototype.$bit.isStaffFn({},sunItem),sunItem.sjywmc)
    //                             if(routerInterceptIgnoreFn(sunItem.hddyymxh)){
                                                                        
    //                             }else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
    //                                 if (sunItem.xtmc == '一体化') {
    //                                     sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
    //                                 }
    //                             }else if (sunItem.llywmc.indexOf('现房') != -1) {
    //                                 sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_xf');
    //                             } else if (sunItem.llywmc.indexOf('期房') != -1&&sunItem.llywmc.indexOf('更内容') == -1) {
    //                                 sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_qf');
    //                             } else if (sunItem.llywmc.indexOf('存量房') != -1) {
    //                                 sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf');
    //                             }
                            
    //                             Vue.prototype.$bit.router.push(
    //                                 sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh,
    //                                 true
    //                             );
    //                         }
    //                         else {
    //                             if (dwlb == '银行') {
    //                                 Vue.prototype.$confirm('请等待法人代表或单位负责人审核通过.014MDX', [
    //                                     { text: '知道啦' }
    //                                 ])
    //                             } else {
    //                                 Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
    //                                     { text: '知道啦' }
    //                                 ])
    //                             }
    //                         }
    //                     },
    //                     show: true,
    //                     src: (function () {
    //                         if (window.baseConfig.versionType.indexOf('盐城') != -1) {
    //                             return require("../../assets/iconYanCheng.png")
    //                         } else {
    //                             return require("../../assets/icon.png")
    //                         }
    //                     }()),
    //                     hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
    //                 });
    //             } catch (e) {
    //                 console.log(e)
    //             }
    //         }
    //         else {
    //             try {
    //                 typeArray.push({
    //                     name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc + '-' + sunItem.hdmc : sunItem.sjywmc.split("/")[0] + '-' + sunItem.hdmc,
    //                     fn: () => {
    //                         if (shzt === '已审核') {
    //                             Vue.prototype.$bit.router.push(
    //                                 sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh,
    //                                 true
    //                             );
    //                         }
    //                         else {
    //                             Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
    //                                 { text: '知道啦' }
    //                             ])
    //                         }
    //                     },
    //                     show: true,
    //                     src: (function () {
    //                         if (window.baseConfig.versionType.indexOf('盐城') != -1) {
    //                             return require("../../assets/iconYanCheng.png")
    //                         } else {
    //                             return require("../../assets/icon.png")
    //                         }
    //                     }()),
    //                     hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
    //                 });
    //             } catch (e) {
    //                 console.log(e)
    //             }
    //         }
    //     }
    // });
        })
    }
}
</script>