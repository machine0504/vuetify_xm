
import Vue from 'vue'
//1.开发企业
var company_arr = []
//2.个人
var gr_arr = []
//3.经纪机构h
var zj_arr = []
//4.住建
var zhuj_arr = []
//5.担保企业
var db_arr = []
//6.保证企业
var bz_arr = []
//7.房地产协会
var fdcxh_arr = []
//8.其它暂未归类的单位
var qt_qrr = []
//添加菜单+路由 
/*开发企业，银行，法院，有房家庭*/
function menuRouter(res, dwlb, typeArray, shzt,ywmcxh) {
    console.log(res)
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化'&&sunItem.hdmc=='申请') {
                try {
                    typeArray.push({
                        name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc : sunItem.sjywmc.split("/")[0],
                        fn: () => {
                            if (shzt === '已审核') {
                                console.log(77788899,Vue.prototype.$bit.isStaffFn({},sunItem),sunItem.sjywmc)
                                if(sunItem.hddyymxh.indexOf('list_history')!=-1){

                                }
                                else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                    if (sunItem.xtmc == '一体化') {
                                        sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                    }
                                }else if (sunItem.llywmc.indexOf('现房') != -1) {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_xf');
                                } else if (sunItem.llywmc.indexOf('期房') != -1) {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_qf');
                                } else if (sunItem.llywmc.indexOf('存量房') != -1) {
                                    if(window.baseConfig.versionType.indexOf('重庆')>=0 ){
                                        if(sunItem.sjywmc.indexOf('存量房转移（买卖）') != -1||sunItem.sjywmc.indexOf('存量房买卖抵(买卖)') != -1){
                                            sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf_fb');
                                        }
                                        else if(sunItem.sjywmc.indexOf('存量房买卖更内容') != -1){

                                        }
                                        else{
                                            sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf');
                                        }
                                    }else{
                                        if(sunItem.llywmc.indexOf('更内容') != -1){

                                        }else{
                                            sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf');
                                        }
                                    }
                                    
                                   
                                }
                            
                                Vue.prototype.$bit.router.push(
                                    sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh,
                                    true
                                );
                            }
                            else {
                                if (dwlb == '银行') {
                                    if(ywmcxh&&ywmcxh==7648){
                                        Vue.prototype.$confirm('请等待法定代表人或单位负责人审核通过.014MDX', [
                                            { text: '知道啦' }
                                        ])
                                    }else{
                                        Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                            { text: '知道啦' }
                                        ])
                                    }
                                } else {
                                    if(ywmcxh&&ywmcxh==7648){
                                        Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                            { text: '知道啦' }
                                        ])
                                    }else{
                                        Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                            { text: '知道啦' }
                                        ])
                                    }
                                }
                            }
                        },
                        show: true,
                        src: (function () {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon1.svg")
                            }
                        }()),
                        hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                    });
                } catch (e) {
                    console.log(e)
                }
            }
            else {
                try {
                    typeArray.push({
                        name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc + '-' + sunItem.hdmc : sunItem.sjywmc.split("/")[0] + '-' + sunItem.hdmc,
                        fn: () => {
                            if (shzt === '已审核') {
                                Vue.prototype.$bit.router.push(
                                    sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh,
                                    true
                                );
                            }
                            else {
                                if(ywmcxh&&ywmcxh==7648){
                                    Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                        { text: '知道啦' }
                                    ])
                                }else{
                                    Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                        { text: '知道啦' }
                                    ])
                                }
                            }
                        },
                        show: true,
                        src: (function () {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon1.svg")
                            }
                        }()),
                        hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                    });
                } catch (e) {
                    console.log(e)
                }
            }
        }
    });
    // // 新增代码
    // if(window.baseConfig.versionType.indexOf('连云港') == -1){
    //     //连云港拆迁安置房图标放在交房即发证后面
    //     if (dwlb.indexOf('有房家庭') !== -1 && window.baseConfig.versionType.indexOf('盐城') == -1) {
    //         typeArray.push({
    //             name: '拆迁安置房办证',
    //             fn: () => {
    //                 Vue.prototype.$bit.router.push('/list_xf?ywxh=15951&ywxlxh=18297')
    //             },
    //             show: true,
    //             src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon1.svg'),
    //             hdczqllb:'所有权'
    //         })
    //     }
    // }
    return typeArray
}
//体验师
function menuRouter1(res, grlb, typeArray, shzt,ywmcxh) {
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化'&&sunItem.hdmc=='申请') {
                typeArray.push({
                    name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc : sunItem.sjywmc.split("/")[0],
                    fn: () => {
                        if (shzt === '已审核') {
                            Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon1.svg")
                        }
                    }()),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
            else {
                typeArray.push({
                    name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc + '-' + sunItem.hdmc : sunItem.sjywmc.split("/")[0] + '-' + sunItem.hdmc,
                    fn: () => {
                        if (shzt === '已审核') {
                            Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon1.svg")
                        }
                    }()),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
        }
    });
    return typeArray
}
//其它
function menuRouter2(res, typeArray, shzt,dwlb,ywmcxh) {
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化'&&sunItem.hdmc=='申请') {
                typeArray.push({
                    name: sunItem.sjywmc,
                    fn: () => {
                        if (shzt === '已审核') {
                            if(dwlb=='保证企业'&&(sunItem.sjywmc.indexOf('存量房转移（买卖）') != -1||sunItem.sjywmc.indexOf('存量房买卖抵(买卖)') != -1)){
                                sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'staff_clf');
                            }
                            Vue.prototype.$bit.router.push(
                                sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true
                            );
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon1.svg'),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            } else {
                typeArray.push({
                    name: sunItem.sjywmc + '-' + sunItem.hdmc,//业务名称+步骤
                    fn: () => {
                        if (shzt === '已审核') {
                            Vue.prototype.$bit.router.push(
                                sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true
                            );
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon1.svg'),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
        }
    });
    return typeArray
}
//添加菜单+路由 
/*住建-资规*/
function menuRouter3(res, typeArray, shzt,ywmcxh) {
    let grInfo = JSON.parse(localStorage.getItem('_userinfo'));
    res.forEach((item, i) => {
            for (let sunItem of item.children) {
                typeArray.push({
                    ywxh:sunItem.ywdyxh?sunItem.ywdyxh:'无',
                    //资规展示
                    name: grInfo.dwinfo.dwlb.indexOf('资规') != -1&&sunItem.hdmc=='申请'?staffEdit(sunItem.sjywmc):sunItem.sjywmc + '-' + sunItem.hdmc, //业务名称进行处理
                    // name: sunItem.sjywmc + '-' + sunItem.hdmc, //业务名称进行处理
                    fn: () => {
                        if (shzt === '已审核') {
                            if(sunItem.hddyymxh.indexOf('list_history')!=-1){

                            }
                            else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                if (sunItem.xtmc == '一体化') {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                }
                            }
                            Vue.prototype.$bit.router.push(
                                sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true
                            );
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon1.svg")
                        }
                    })(),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
    });
    return typeArray
}
//资规展示菜单名称修改
function staffEdit(data){
    switch(data){
        case '存量房转移（买卖）':
            return '二手房买卖(买家全款)'
        case '期房买卖抵(买卖)':
            return '商品期房预告抵押权预告登记(贷款)'
        case '期房买卖':
            return '商品期房预告登记(全款)'
        case '存量房买卖抵(买卖)':
            return '二手房买卖(买家贷款)'
        default:
            return data;
    }
}
//添加菜单+路由 
/*消费者*/
function userRouter(res, grlb, typeArray, shzt,ywmcxh) {
    console.log(res);
    res.forEach( (item, i) => {
        //消费者
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化'&&sunItem.hdmc=='申请') {
                typeArray.push({
                    name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc : sunItem.sjywmc.split("/")[1],
                    fn: async () => {
                        if (shzt === '已审核') {
                            console.log(sunItem)
                            
                            console.log(sunItem.llywmc.indexOf('房源发布'))
                            let grInfo = JSON.parse(Vue.prototype.$bit.storage.getItem('_userinfo'));
                            if(sunItem.hddyymxh.indexOf('list_history')!=-1){

                            }
                            else if (sunItem.llywmc.indexOf('现房') != -1) {
                                if (grInfo.dwinfo.dwlb == '经纪企业') {
                                    let shareConfig = {
                                        config3: `请分享二维码给开发企业授权`
                                    }
                                    Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_xf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}&type=middleman`);
                                } else {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_xf');
                                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                                }
                            } else if (sunItem.llywmc.indexOf('期房') != -1) {
                                if (grInfo.dwinfo.dwlb == '经纪企业') {
                                    let shareConfig = {
                                        config3: `请分享二维码给开发企业授权`
                                    }
                                    Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_qf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}&type=middleman`);
                                } else {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_qf');
                                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                                }
                            } else if (sunItem.llywmc.indexOf('房源发布注销')!=-1){
                                Vue.prototype.$bit.router.push('/list_clf_fb_delete',{ywxh:sunItem.ywdyxh})
                            }else if (sunItem.llywmc.indexOf('房源委托')!=-1){
                                //由于房源发布点击按钮就要生成ywbh
                                        let dw = await Vue.prototype.$api.getDwInfo({dwqch:grInfo.dwinfo.dwqch,zjhm:grInfo.dwinfo.zjhm?grInfo.dwinfo.zjhm:''},{errorHandle:false})
                                        let data =  await Vue.prototype.$bit.modulesDataFn({})
                                            let zjr = {
                                                qllb: '',
                                                grlb: '代理人',
                                                grqch: grInfo.grqch,
                                                zjlb: grInfo.zjlb,
                                                zjhm: grInfo.zjhm,
                                                lxdh: grInfo.lxdh ? grInfo.lxdh : '',
                                                dz: grInfo.dz ? grInfo.dz : '',
                                                grxh:grInfo.grxh,
                                                js:'代理人',
                                                zjrlb:'代理人',
                                                dwxx:{
                                                    dwqch: dw.dwqch,
                                                    zjlb: dw.zjlb,
                                                    zjhm: dw.zjhm,
                                                    dz: dw.dz ? dw.dz : '',
                                                    dwxh: dw.dwxh,
                                                    dwlb:dw.dwlb,
                                                    js:dw.dwlb,
                                                    lxdh: dw.lxdh ? dw.lxdh : '',
                                                }
                                            }
                                          
                                            data.zjr.push(zjr)
                                            data.ywxh = 80020
                                            data.hd.ywxlxh = '80010'
                                            let ywbh = await Vue.prototype.$http.post('/v2/business/getYwbh/direct',{ywxh:80020,ywxlxh:80010,optId:grInfo.grxh})
                                            await Vue.prototype.$http.post('/v2/business/save/temp/data',{ywbh:ywbh,data:data})
                                            Vue.prototype.$bit.router.push('/apply_clf_fb?ywbh',{ywbh:ywbh,ywxh:80020})
                                         
                                   
                            } else if (sunItem.llywmc.indexOf('存量房') != -1) {
                                if (grInfo.dwinfo.dwlb == '经纪企业') {
                                    let shareConfig = {
                                        config3: `请分享二维码给卖方授权`
                                    }
                                    //Vue.prototype.$bit.shareCodeFn(shareConfig, '/validatecode_zjr_yd', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}`);
                                    Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_clf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}&type=middleman`);
                                } else {

                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf');
                                    console.log(sunItem.hddyymxh)
                                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                                }
                            } 
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon1.svg")
                        }
                    }()),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
            else {
                typeArray.push({
                    name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc + '-' + sunItem.hdmc : sunItem.sjywmc.split("/")[1] + '-' + sunItem.hdmc,
                    fn: () => {
                        if (shzt === '已审核') {
                            Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                        }
                        else {
                            if(ywmcxh&&ywmcxh==7648){
                                Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }else{
                                Vue.prototype.$confirm('请等待工作人员审核,联系电话:023-88395660', [
                                    { text: '知道啦' }
                                ])
                            }
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon1.svg")
                        }
                    }()),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
        }
    });
    return typeArray
}
//拼音排序
function spellRow(typeArray) {
    typeArray = typeArray.sort((a, b) => {
        return a.name.localeCompare(b.name, "zh-CN");
    });
    return typeArray
}
//临时显示图标
function showMenu( typeArray,roles,dwlb) {
    if(dwlb.indexOf('开发企业')!=-1){
        typeArray.forEach(v=>{
            if(v.name=='项目管理'){
                company_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('项目管理')!=-1){
                        company_arr[0].data[k]=v
                        company_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/项目管理.png")
                        })()
                    }
                })
            }
            if(v.name=='价格会商'){
                company_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律会商')!=-1){
                        company_arr[0].data[k]=v
                        company_arr[0].data[k].name='自律会商'
                        company_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格再会商'){
                company_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律再会商')!=-1){
                        company_arr[0].data[k]=v
                        company_arr[0].data[k].name='自律再会商'
                        company_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='进度勘察'){
                company_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('进度勘察')!=-1){
                        company_arr[0].data[k]=v
                        company_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/进度勘察.png")
                        })()
                    }
                })
            }
            if(v.name=='预售方案'){
                company_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('销售方案')!=-1){
                        company_arr[0].data[k]=v
                        company_arr[0].data[k].name='销售方案'
                        company_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/销售方案.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('业务签章')!=-1){
                company_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('印章管理')!=-1){
                        company_arr[0].data[k]=v
                        company_arr[0].data[k].name='印章管理'
                        company_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/印章管理.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('模板')!=-1){
                company_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('模板下载')!=-1){
                        company_arr[1].data[k]=v
                        company_arr[1].data[k].name='模板下载'
                        company_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/模板下载.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('单位办件进度查询')!=-1){
                company_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务统计')!=-1){
                        company_arr[1].data[k]=v
                        company_arr[1].data[k].name='业务统计'
                        company_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
        })
        //不为普通成员
        if(roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            //保留权限管理菜单
            company_arr[1].data.forEach((v,i)=>{
                if(v.name=='成员管理'){
                    company_arr[1].data[i].show=true
                    company_arr[1].data[i].src=(function () {
                        return require("../../assets/cq/成员管理.png")
                    })()
                }
            })
        }
        return company_arr
    }else if(dwlb.indexOf('有房家庭')!=-1){
        typeArray.forEach(v=>{
            if(v.name=='房源发布'){
                gr_arr[0].data.forEach((m,k)=>{
                    if(m.name=='房源发布'){
                        gr_arr[0].data[k]=v
                        gr_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/房源发布.png")
                        })()
                    }
                })
            }
            if(v.name=='房源发布注销'){
                gr_arr[0].data.forEach((m,k)=>{
                    if(m.name=='房源发布解除'){
                        gr_arr[0].data[k]=v
                        gr_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/房源发布.png")
                        })()
                        gr_arr[0].data[k].fn = async ()=>{
                            Vue.prototype.$bit.router.push('/list_clf_zjfb?ywxh=80042')
                        }
                    }
                })
            }
            if(v.name=='房源发布变更'){
                gr_arr[0].data.forEach((m,k)=>{
                    if(m.name=='房源发布变更'){
                        gr_arr[0].data[k]=v
                        gr_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/房源发布.png")
                        })()
                        gr_arr[0].data[k].fn = async ()=>{
                            Vue.prototype.$bit.router.push('/list_clf_zjfb?ywxh=80110')
                        }
                    }
                })
            }
            if(v.name=='存量房买卖抵(买卖)'){
                gr_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('按揭买卖')!=-1){
                        gr_arr[0].data[k]=v
                        gr_arr[0].data[k].name='按揭买卖'
                        gr_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/合同网签.png")
                        })()
                    }
                })
            }
            if(v.name=='存量房转移（买卖）'){
                gr_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('全款买卖')!=-1){
                        gr_arr[0].data[k]=v
                        gr_arr[0].data[k].name='全款买卖'
                        gr_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/合同网签.png")
                        })()
                    }
                })
            }
            if(v.name=='单位新建-填写'){
                gr_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('添加单位')!=-1){
                        gr_arr[0].data[k]=v
                        gr_arr[0].data[k].name='添加单位'
                        gr_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/单位审核.png")
                        })()
                    }
                })
            }
        })
        let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
        if(grInfo.zjhm=='510902199812083853'||grInfo.zjhm=='511321199702220594'||grInfo.zjhm=='511022198203255536'||grInfo.zjhm=='513021198907262174'||grInfo.zjhm=='510311199505042331'||grInfo.zjhm=='510311199505042334'||grInfo.zjhm=='500240199804260649'){
            gr_arr[1].data.forEach((v,i)=>{
                if(v.name=='API测试'){
                    gr_arr[1].data[i].show=true
                }
            })
        }
        return gr_arr
    }else if(dwlb.indexOf('经纪企业')!=-1){
        typeArray.forEach(v=>{
            if(v.name=='房源委托'){
                zj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('房源委托')!=-1){
                        zj_arr[0].data[k]=v
                        zj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/房源委托.png")
                        })()
                        zj_arr[0].data[k].fn = async ()=>{
                            Vue.prototype.$bit.router.push('/list_clf_zjwt') 
                        }
                    }
                })
            }
            if(v.name=='房源发布'){
                zj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('房源发布')!=-1){
                        zj_arr[0].data[k]=v
                        zj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/房源发布.png")
                        })()
                        zj_arr[0].data[k].fn= ()=>{
                            Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:80033})
                        }
                    }
                })
            }
            if(v.name=='存量房买卖抵(买卖)'){
                zj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('按揭买卖')!=-1){
                        zj_arr[0].data[k]=v
                        zj_arr[0].data[k].name='按揭买卖'
                        zj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/合同网签.png")
                        })()
                        zj_arr[0].data[k].fn= ()=>{
                             Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:17869})   
                        }
                    }
                })
            }
            if(v.name=='存量房转移（买卖）'){
                zj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('全款买卖')!=-1){
                        zj_arr[0].data[k]=v
                        zj_arr[0].data[k].name='全款买卖'
                        zj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/合同网签.png")
                        })()
                        zj_arr[0].data[k].fn= ()=>{
                            Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:15991})  
                        }
                        
                    }
                })
            }
            if(v.name.indexOf('业务签章')!=-1){
                zj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('印章管理')!=-1){
                        zj_arr[0].data[k]=v
                        zj_arr[0].data[k].name='印章管理'
                        zj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/印章管理.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('单位办件进度查询')!=-1){
                zj_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务统计')!=-1){
                        zj_arr[1].data[k]=v
                        zj_arr[1].data[k].name='业务统计'
                        zj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
        })
        //不为普通成员
        if(roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            //保留权限管理菜单
            zj_arr[1].data.forEach((v,i)=>{
                if(v.name=='成员管理'){
                    zj_arr[1].data[i].show=true
                }
            })
        }
        return zj_arr
    }else if(dwlb.indexOf('住建')!=-1){
        typeArray.forEach((v,i)=>{
            if(v.name=='项目管理-一审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('项目管理-一审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/项目管理.png")
                        })()
                    }
                })
            }
            if(v.name=='项目管理|宗地新建-一审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('项目管理|宗地新建-一审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/项目管理.png")
                        })()
                    }
                })
            }
            if(v.name=='项目管理|幢新建-一审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('项目管理|幢新建-一审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/项目管理.png")
                        })()
                    }
                })
            }
            if(v.name=='价格会商-一审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律会商-一审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].name='自律会商-一审'
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格会商-二审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律会商-二审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].name='自律会商-二审'
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('价格会商-归档')!=-1){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律会商-归档')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].name='自律会商-归档'
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格再会商-一审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律再会商-一审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].name='自律再会商-一审'
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格再会商-归档'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律再会商-归档')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].name='自律再会商-归档'
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='进度勘察-受理'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('进度勘察-受理')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/进度勘察.png")
                        })()
                    }
                })
            }
            if(v.name=='进度勘察-现场签字确认1'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('进度勘察-现场签字确认1')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/进度勘察.png")
                        })()
                    }
                })
            }
            if(v.name=='进度勘察-现场签字确认2'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('进度勘察-现场签字确认2')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/进度勘察.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('进度勘察-归档')!=-1){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('进度勘察-归档')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/进度勘察.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('预售方案-一审')!=-1){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('预售方案-一审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/销售方案.png")
                        })()
                    }
                })
            }
            if(v.name=='预售方案-二审'){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('预售方案-二审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/销售方案.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('预售方案-三审')!=-1){
                zhuj_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('预售方案-三审')!=-1){
                        zhuj_arr[0].data[k]=v
                        zhuj_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/销售方案.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('存量房资金监管退款')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金监管-退款')!=-1){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='资金监管-退款'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('存量房资金监管报表')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('存量房资金监管报表')!=-1){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='存量房资金监管报表'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/通用.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('房源复核')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('房源复核')!=-1){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='房源复核'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/房源复核.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('从业主体管理限制-申请')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name=='发起限制'){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='发起限制'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/发起限制.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('从业主体管理解除限制-申请')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name=='解除限制'){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='解除限制'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/发起限制.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('从业主体管理限制-办结')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('发起限制-办结')!=-1){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='发起限制-办结'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/发起限制.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('从业主体管理解除限制-办结')!=-1){
                zhuj_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('解除限制-办结')!=-1){
                        zhuj_arr[1].data[k]=v
                        zhuj_arr[1].data[k].name='解除限制-办结'
                        zhuj_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/发起限制.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('单位新建-审核')!=-1){
                zhuj_arr[2].data.forEach((m,k)=>{
                    if(m.name.indexOf('单位注册')!=-1){
                        zhuj_arr[2].data[k]=v
                        zhuj_arr[2].data[k].name='单位注册'
                        zhuj_arr[2].data[k].src=(function () {
                            return require("../../assets/cq/单位审核.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('模板')!=-1){
                zhuj_arr[2].data.forEach((m,k)=>{
                    if(m.name.indexOf('模板上传')!=-1){
                        zhuj_arr[2].data[k]=v
                        zhuj_arr[2].data[k].name='模板上传'
                        zhuj_arr[2].data[k].src=(function () {
                            return require("../../assets/cq/模板上传.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('人员查看')!=-1){
                zhuj_arr[2].data.forEach((m,k)=>{
                    if(m.name.indexOf('人员信息')!=-1){
                        zhuj_arr[2].data[k]=v
                        zhuj_arr[2].data[k].name='人员信息'
                        zhuj_arr[2].data[k].src=(function () {
                            return require("../../assets/cq/成员管理.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('单位办件进度查询')!=-1){
                zhuj_arr[3].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务统计')!=-1){
                        zhuj_arr[3].data[k]=v
                        zhuj_arr[3].data[k].name='业务统计'
                        zhuj_arr[3].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('业务数据汇总')!=-1){
                zhuj_arr[3].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务数据汇总')!=-1){
                        zhuj_arr[3].data[k]=v
                        zhuj_arr[3].data[k].name='业务数据汇总'
                        zhuj_arr[3].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
        })
        //不为普通成员
        if(roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            //保留权限管理菜单
            zhuj_arr[2].data.forEach((v,i)=>{
                if(v.name=='成员管理'){
                    zhuj_arr[2].data[i].show=true
                }
            })
        }
        return zhuj_arr
    }else if(dwlb.indexOf('担保企业')!=-1){
        typeArray.forEach(v=>{
            if(v.name=='存量房买卖抵(买卖)'){
                db_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('按揭买卖')!=-1){
                        db_arr[0].data[k]=v
                        db_arr[0].data[k].name='按揭买卖'
                    }
                })
            }
            if(v.name=='存量房转移（买卖）'){
                db_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('全款买卖')!=-1){
                        db_arr[0].data[k]=v
                        db_arr[0].data[k].name='全款买卖'
                    }
                })
            }
            if(v.name=='存量房资金监管-结算初核'){
                db_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('结算初核')!=-1){
                        db_arr[0].data[k]=v
                        db_arr[0].data[k].name='结算初核'
                        db_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/结算初核.png")
                        })()
                    }
                })
            }
            if(v.name=='存量房资金监管-结算复核'){
                db_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('结算复核')!=-1){
                        db_arr[0].data[k]=v
                        db_arr[0].data[k].name='结算复核'
                        db_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/结算复核.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('入金校验失败业务')!=-1){
                db_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金校验')!=-1){
                        db_arr[0].data[k]=v
                        db_arr[0].data[k].name='资金校验'
                        db_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金校验.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('单位办件进度查询')!=-1){
                db_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务统计')!=-1){
                        db_arr[1].data[k]=v
                        db_arr[1].data[k].name='业务统计'
                        db_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
        })
        //不为普通成员
        if(roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            //保留权限管理菜单
            db_arr[1].data.forEach((v,i)=>{
                if(v.name=='成员管理'){
                    db_arr[1].data[i].show=true
                }
            })
        }
        return db_arr
    }else if(dwlb.indexOf('保证企业')!=-1){
        typeArray.forEach(v=>{
            console.log(v)
            if(v.name=='存量房买卖抵(买卖)'){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('按揭买卖')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='按揭买卖'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/合同网签.png")
                        })()
                    }
                })
            }
            if(v.name=='存量房转移（买卖）'){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('全款买卖')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='全款买卖'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/合同网签.png")
                        })()
                    }
                })
            }
            if(v.name=='存量房资金监管-结算初核'){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('结算初核')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='结算初核'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/结算初核.png")
                        })()
                    }
                })
            }
            if(v.name=='存量房资金监管-结算复核'){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('结算复核')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='结算复核'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/结算复核.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('房源复核')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('房源复核')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='房源复核'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/房源复核.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('入金校验失败业务')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金校验')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='资金校验'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金校验.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('存量房资金监管退款-一审')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金监管退款-一审')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='资金监管退款-一审'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('存量房资金监管退款-二审')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金监管退款-二审')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='资金监管退款-二审'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name=='不明款冲正'){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name=='不明款冲正'){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='不明款冲正-申请'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('不明款冲正-一审')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('不明款冲正-一审')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='不明款冲正-一审'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('不明款冲正-二审')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('不明款冲正-二审')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='不明款冲正-二审'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('存量房资金监管注销-一审')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金监管注销-一审')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='资金监管注销-一审'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('存量房资金监管注销-二审')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金监管注销-二审')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='资金监管注销-二审'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('监管台账')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('监管台账')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='监管台账'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('资金明细获取')!=-1){
                bz_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('资金明细获取')!=-1){
                        bz_arr[0].data[k]=v
                        bz_arr[0].data[k].name='资金明细获取'
                        bz_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/资金监管.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('台账统计')!=-1){
                if(Vue.prototype.$bit.deviceType=='PC'){
                    bz_arr[0].data.forEach((m,k)=>{
                        if(m.name.indexOf('台账统计')!=-1){
                            bz_arr[0].data[k]=v
                            bz_arr[0].data[k].name='台账统计'
                            bz_arr[0].data[k].src=(function () {
                                return require("../../assets/cq/资金监管.png")
                            })()
                        }
                    })
                }
            }
            if(v.name.indexOf('发起资金监管')!=-1){
                if(Vue.prototype.$bit.deviceType=='PC'){
                    bz_arr[0].data.forEach((m,k)=>{
                        if(m.name.indexOf('发起资金监管')!=-1){
                            bz_arr[0].data[k]=v
                            bz_arr[0].data[k].name='发起资金监管'
                            bz_arr[0].data[k].src=(function () {
                                return require("../../assets/cq/资金监管.png")
                            })()
                        }
                    })
                }
            }
            if(v.name.indexOf('资金监管窗口办理')!=-1){
                if(Vue.prototype.$bit.deviceType=='PC'){
                    bz_arr[0].data.forEach((m,k)=>{
                        if(m.name.indexOf('资金监管窗口办理')!=-1){
                            bz_arr[0].data[k]=v
                            bz_arr[0].data[k].name='资金监管窗口办理'
                            bz_arr[0].data[k].src=(function () {
                                return require("../../assets/cq/资金监管.png")
                            })()
                        }
                    })
                }
            }
            if(v.name.indexOf('资金监管注销窗口办理')!=-1){
                if(Vue.prototype.$bit.deviceType=='PC'){
                    bz_arr[0].data.forEach((m,k)=>{
                        if(m.name.indexOf('资金监管注销窗口办理')!=-1){
                            bz_arr[0].data[k]=v
                            bz_arr[0].data[k].name='资金监管注销窗口办理'
                            bz_arr[0].data[k].src=(function () {
                                return require("../../assets/cq/资金监管.png")
                            })()
                        }
                    })
                }
            }
            if(v.name.indexOf('资金对账')!=-1){
                if(Vue.prototype.$bit.deviceType=='PC'){
                    bz_arr[0].data.forEach((m,k)=>{
                        if(m.name.indexOf('资金对账')!=-1){
                            bz_arr[0].data[k]=v
                            bz_arr[0].data[k].name='资金对账'
                            bz_arr[0].data[k].src=(function () {
                                return require("../../assets/cq/资金监管.png")
                            })()
                        }
                    })
                }
            }
            if(v.name.indexOf('台账查询')!=-1){
                if(Vue.prototype.$bit.deviceType=='PC'){
                    bz_arr[0].data.forEach((m,k)=>{
                        if(m.name.indexOf('台账查询')!=-1){
                            bz_arr[0].data[k]=v
                            bz_arr[0].data[k].name='台账查询'
                            bz_arr[0].data[k].src=(function () {
                                return require("../../assets/cq/资金监管.png")
                            })()
                        }
                    })
                }
            }
            if(v.name.indexOf('单位办件进度查询')!=-1){
                bz_arr[1].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务统计')!=-1){
                        bz_arr[1].data[k]=v
                        bz_arr[1].data[k].name='业务统计'
                        bz_arr[1].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
        })
        //不为普通成员
        if(roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            //保留权限管理菜单
            bz_arr[1].data.forEach((v,i)=>{
                if(v.name=='成员管理'){
                    bz_arr[1].data[i].show=true
                }
            })
        }
        return bz_arr
    }else if(dwlb.indexOf('房地产协会')!=-1){
        typeArray.forEach(v=>{
            if(v.name=='价格会商-二审'){
                fdcxh_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律会商-二审')!=-1){
                        fdcxh_arr[0].data[k]=v
                        fdcxh_arr[0].data[k].name='自律会商-二审'
                        fdcxh_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格会商-归档'){
                fdcxh_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律会商-归档')!=-1){
                        fdcxh_arr[0].data[k]=v
                        fdcxh_arr[0].data[k].name='自律会商-归档'
                        fdcxh_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格再会商-一审'){
                fdcxh_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律再会商-一审')!=-1){
                        fdcxh_arr[0].data[k]=v
                        fdcxh_arr[0].data[k].name='自律再会商-一审'
                        fdcxh_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name=='价格再会商-归档'){
                fdcxh_arr[0].data.forEach((m,k)=>{
                    if(m.name.indexOf('自律再会商-归档')!=-1){
                        fdcxh_arr[0].data[k]=v
                        fdcxh_arr[0].data[k].name='自律再会商-归档'
                        fdcxh_arr[0].data[k].src=(function () {
                            return require("../../assets/cq/自律会商.png")
                        })()
                    }
                })
            }
            if(v.name.indexOf('单位办件进度查询')!=-1){
                fdcxh_arr[2].data.forEach((m,k)=>{
                    if(m.name.indexOf('业务统计')!=-1){
                        fdcxh_arr[2].data[k]=v
                        fdcxh_arr[2].data[k].name='业务统计'
                        fdcxh_arr[2].data[k].src=(function () {
                            return require("../../assets/cq/业务统计.png")
                        })()
                    }
                })
            }
        })
        //不为普通成员
        if(roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            //保留权限管理菜单
            fdcxh_arr[1].data.forEach((v,i)=>{
                if(v.name=='成员管理'){
                    fdcxh_arr[1].data[i].show=true
                }
            })
        }
        return fdcxh_arr
    }else {
        return qt_qrr
    }
}
//首页左上角 菜单归类
function menuGroup(typeArray){
  let map = {}, resDest = [];//map为标杆对象（可以理解为归类工具）,resDest为处理后 最终满足需求的数据集合，resDest[i].data即为该大类下的数据
  for(let i = 0; i < typeArray.length; i++){
    let ai = typeArray[i];
    if(!map[ai.hdczqllb]){
      //此处push插入的数据结构可根据需求，自我定制
      resDest.push({
        name: ai.hdczqllb,//按“hdczqllb”属性，将该属性值相同的归为一类
        data: [ai]//该大类下的数据list 需要什么数据就放入什么
      });
      map[ai.hdczqllb] = ai;
    }else{
      for(let j = 0; j < resDest.length; j++){
        let dj = resDest[j];
        if(dj.name== ai.hdczqllb){
          dj.data.push(ai);
          break;
        }
      }
    }
  }
  return resDest 
}
//首页左上角 分组排序
function menuNum(typeArray){
    let arrData=menuGroup(typeArray)
    let arr=[]
    arrData.forEach(v=>{
        if(v.name.indexOf('所有权')!==-1){
            arr.push(v)
        }
    })
    arrData.forEach(v=>{
        if(v.name.indexOf('抵押权')!==-1&&v.name.indexOf('所有权')==-1){
            arr.push(v)
        }
    })
    arrData.forEach(v=>{
        if(v.name.indexOf('用益权')!==-1){
            arr.push(v)
        }
    })
    arrData.forEach(v=>{
        if(v.name.indexOf('限制权')!==-1){
            arr.push(v)
        }
    })
    arrData.forEach(v=>{
        if(v.name.indexOf('其它')!==-1){
            arr.push(v)
        }
    })
    return arr
}
//自动补全白色背景
function addBlackCard(typeArray){
    let data={
        show:true,
        fn:()=>{}
    }
    //剔除无效数据
    let showArr=[]
    typeArray.forEach(v=>{
        if(v.data.length>0){
            v.data.forEach(m=>{
                if(m.show){
                    m.fzmc=v.name
                    showArr.push(m)
                }
            })
        }
    })
    //接受分组
    let objArr=[]
    showArr.forEach((v,k)=>{
        objArr.push({name:v.fzmc})
    })
    //分组去重
    let obj={}
    objArr=objArr.reduce((newarr,next)=>{
        obj[next.name]?'':(obj[next.name] = true && newarr.push(next));
        return newarr
    },[])
    console.log(showArr)
    //组装数据
    let objArrn=objArr
    showArr.forEach((v,i)=>{
        objArr.forEach((m,k)=>{
            if(v.fzmc==m.name){
                if(!objArrn[k].data){
                    objArrn[k].data=[]
                }
                objArrn[k].data.push(v)
            }
        })
    })
    objArr.forEach((v,k)=>{
        if(document.body.clientWidth>960){
            if(v.data.length>0){
                let num=(v.data.length)%4
                if(num!=0){
                    let len=4-(v.data.length)%4
                    if(len>0){
                        for(let i=0;i<len;i++){
                            typeArray[k].data.push(data)
                        }
                    }
                }
            }
        }else{
            if(v.data.length>0){
                let len=(v.data.length)%2
                if(len>0){
                    for(let i=0;i<len;i++){
                        typeArray[k].data.push(data)
                    }
                }
            }
        }
    })
    return typeArray
}
//初始化数据
function getData(){
    //1.开发企业
    company_arr=[
        {
            name: '业务办理',
            data: [
                {
                    name: '项目管理',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '自律会商',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '自律再会商',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '进度勘察',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '销售方案',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '印章管理',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '销售公示',
                    show:true,
                    src: (function () {
                        return require("../../assets/cq/销售公示.png")
                    })(),
                    fn: () => { 
                        Vue.prototype.$confirm('该功能正在开发中,敬请期待!',[{
                            text:'知道了'
                        }])
                    }
                }]
        },
        {
            name: '综合事项',
            data: [{
                name: '我的业务', 
                show:true,
                src: (function () {
                    return require("../../assets/cq/我的业务.png")
                })(), 
                fn: () => { 
                    if(Vue.prototype.$bitconfig.showES()){
                        Vue.prototype.$bit.router.push('/list_history')
                    }else{
                        Vue.prototype.$bit.router.push('/list_history')
                    }
                }
            }, {
                name: '业务统计', 
                show:false,
                src: (function () {
                    return require("../../assets/办件查询.svg")
                })(), 
                fn: () => { }
            },{
                    name: '成员管理',
                    show:false,
                    src: (function () {
                        return require("../../assets/办件查询.svg")
                    })(),
                    fn: () => {
                        Vue.prototype.$bit.router.push('/user/myunit')
                     }
                },  
                {
                        name: '模板下载',
                        show:false,
                        src: (function () {
                            return require("../../assets/icon1.svg")
                        })(),
                        fn: () => { }
                    },
            ]
        }
    ]
    //2.个人
    gr_arr = [
    {
        name: '业务办理',
        data: [
            {
                name: '房源发布',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '房源发布解除',
                show:false,
                src: (function () {
                    return require("../../assets/cq/合同网签.png")
                })(),
                fn: () => { Vue.prototype.$bit.router.push('/list_clf_zjfb?ywxh=16316') }
            },
            {
                name: '房源发布变更',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { Vue.prototype.$bit.router.push('/list_clf_zjfb?ywxh=16316') }
            },
            {
                name: '核验异议',
                show:true,
                src: (function () {
                    return require("../../assets/cq/核验异议.png")
                })(),
                fn: () => { 
                    Vue.prototype.$bit.router.push('/list_clf_fyhy')
                }
            },
            {
                name: '按揭买卖',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '全款买卖',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '资金监管',
                show:true,
                src: (function () {
                    return require("../../assets/cq/资金监管.png")
                })(),
                fn: () => { 
                    Vue.prototype.$bit.router.push('/list_clf_zjjg')
                }
            },
            {
                name: '贷款申请',
                show:true,
                src: (function () {
                    return require("../../assets/cq/贷款申请.png")
                })(),
                fn: () => {
                    Vue.prototype.$confirm('该功能正在开发中,敬请期待!',[{
                        text:'知道了'
                    }])
                }
            },
            {
                name: '担保申请',
                show:true,
                src: (function () {
                    return require("../../assets/cq/担保申请.png")
                })(),
                fn: () => {
                    Vue.prototype.$confirm('该功能正在开发中,敬请期待!',[{
                        text:'知道了'
                    }])
                }
            },
            {
                name: '买卖合同变更',
                show:true,
                src: (function () {
                    return require("../../assets/cq/合同网签.png")
                })(),
                fn: () => {
                    Vue.prototype.$bit.router.push('/list_clf_zjwq?ywxh=80290')
                }
            },
            {
                name: '买卖合同解除',
                show:true,
                src: (function () {
                    return require("../../assets/cq/合同网签.png")
                })(),
                fn: () => {
                    Vue.prototype.$bit.router.push('/list_clf_zjwq?ywxh=16316')
                }
            },
            {
                name: '添加单位',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },]
    },
    {
        name: '综合事项',
        data: [{
            name: '我的业务', 
            show:true,
            src: (function () {
                return require("../../assets/cq/我的业务.png")
            })(), 
            fn: () => { 
                if(Vue.prototype.$bitconfig.showES()){
                    Vue.prototype.$bit.router.push('/list_history')
                }else{
                    Vue.prototype.$bit.router.push('/list_history')
                }
            }
        }, {
            name: '我的房屋', 
            show:true,
            src: (function () {
                return require("../../assets/cq/我的房屋.png")
            })(), 
            fn: () => { 
                Vue.prototype.$bit.router.push('/user/myhouses')
            }
        }, {
            name: '我的资金', 
            show:true,
            src: (function () {
                return require("../../assets/cq/我的资金.png")
            })(), 
            fn: () => { 
                Vue.prototype.$bit.router.push('/list_collection_pay')
            }
        },{
            name: 'API测试', 
            show:false,
            src: (function () {
                return require("../../assets/办件查询.svg")
            })(), 
            fn: () => { 
                Vue.prototype.$bit.router.push('/apitest')
            }
        }]
    }
    ]
    //3.经纪机构
    zj_arr = [
    {
        name: '业务办理',
        data: [
            {
                name: '房源委托',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '房源发布',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '按揭买卖',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '全款买卖',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '买卖合同变更',
                show:true,
                src: (function () {
                    return require("../../assets/cq/合同网签.png")
                })(),
                fn: () => {
                    Vue.prototype.$bit.router.push('/list_clf_zjwq?ywxh=80290')
                }
            },
            {
                name: '买卖合同解除',
                show:true,
                src: (function () {
                    return require("../../assets/cq/合同网签.png")
                })(),
                fn: () => {
                    Vue.prototype.$bit.router.push('/list_clf_zjwq?ywxh=16316')
                }
            },
            {
                name: '资金监管',
                show:true,
                src: (function () {
                    return require("../../assets/cq/资金监管.png")
                })(),
                fn: () => { 
                    Vue.prototype.$bit.router.push('/list_clf_zjjg')
                }
            },
            {
                name: '印章管理',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },]
    },
    {
        name: '综合事项',
        data: [{
            name: '我的业务', 
            show:true,
            src: (function () {
                return require("../../assets/cq/我的业务.png")
            })(), 
            fn: () => { 
                if(Vue.prototype.$bitconfig.showES()){
                    Vue.prototype.$bit.router.push('/list_history')
                }else{
                    Vue.prototype.$bit.router.push('/list_history')
                }
            }
        }, {
            name: '业务统计', 
            show:false,
            src: (function () {
                return require("../../assets/办件查询.svg")
            })(), 
            fn: () => { }
        },{
            name: '成员管理',
            show:false,
            src: (function () {
                return require("../../assets/cq/成员管理.png")
            })(),
            fn: () => {
                Vue.prototype.$bit.router.push('/user/myunit')
             }
        },
        {
            name: '信用评价',
            show:true,
            src: (function () {
                return require("../../assets/cq/信用管理.png")
            })(),
            fn: () => { 
                Vue.prototype.$confirm('该功能正在开发中,敬请期待!',[{
                    text:'知道了'
                }])
            }
        }]
    }
    ]
    //4.住建
    zhuj_arr = [
    {
        name: '商品房业务办理',
        data: [
            {
                name: '项目管理-一审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '项目管理|宗地新建-一审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '项目管理|幢新建-一审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '自律会商-一审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '自律会商-二审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '自律会商-归档',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '自律再会商-一审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => {}
            },
            {
                name: '自律再会商-归档',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => {}
            },
            {
                name: '进度勘察-受理',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '进度勘察-现场签字确认1',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '进度勘察-现场签字确认2',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '进度勘察-归档',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '预售方案-一审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '预售方案-二审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            },
            {
                name: '预售方案-三审',
                show:false,
                src: (function () {
                    return require("../../assets/icon1.svg")
                })(),
                fn: () => { }
            }]
    },
    {
        name: '存量房业务办理',
        data: [{
            name: '发起限制', 
            show:false,
            src: (function () {
                return require("../../assets/cq/发起限制.png")
            })(), 
            fn: () => {}
        },{
            name: '解除限制', 
            show:false,
            src: (function () {
                return require("../../assets/cq/发起限制.png")
            })(), 
            fn: () => {}
        },{
            name: '发起限制-办结', 
            show:false,
            src: (function () {
                return require("../../assets/cq/发起限制.png")
            })(), 
            fn: () => {}
        },{
            name: '解除限制-办结', 
            show:false,
            src: (function () {
                return require("../../assets/cq/发起限制.png")
            })(), 
            fn: () => {}
        },{
            name: '房源复核', 
            show:false,
            src: (function () {
                return require("../../assets/cq/房源复核.png")
            })(), 
            fn: () => {}
        },{
            name: '合同备案', 
            show:true,
            src: (function () {
                return require("../../assets/cq/合同备案.png")
            })(), 
            fn: () => {
                Vue.prototype.$confirm('该功能正在开发中,敬请期待!',[{
                    text:'知道了'
                }])
             }
        },{
            name: '资金监管', 
            show:true,
            src: (function () {
                return require("../../assets/cq/资金监管.png")
            })(), 
            fn: () => {
                Vue.prototype.$bit.router.push('/list_clf_zjjg')
             }
        },{
            name: '资金监管-退款', 
            show:false,
            src: (function () {
                return require("../../assets/cq/资金监管.png")
            })(), 
            fn: () => {}
        },{
            name: '存量房资金监管报表', 
            show:false,
            src: (function () {
                return require("../../assets/cq/通用.png")
            })(), 
            fn: () => {}
        }]
    },
    {
        name: '综合事项办理',
        data: [{
            name: '单位注册', 
            show:false,
            src: (function () {
                return require("../../assets/icon1.svg")
            })(), 
            fn: () => { }
        },{
            name: '成员管理', 
            show:false,
            src: (function () {
                return require("../../assets/cq/成员管理.png")
            })(), 
            fn: () => { 
                Vue.prototype.$bit.router.push('/user/myunit')
            }
        },
        {
            name: '模板上传',
            show:false,
            src: (function () {
                return require("../../assets/icon1.svg")
            })(),
            fn: () => { }
        },
        {
            name: '人员信息',
            show:false,
            src: (function () {
                return require("../../assets/cq/成员管理.png")
            })(),
            fn: () => { }
        }
        
    ]
    },
    {
        name: '综合事项查询',
        data: [{
            name: '我的业务', 
            show:true,
            src: (function () {
                return require("../../assets/cq/我的业务.png")
            })(), 
            fn: () => { 
                if(Vue.prototype.$bitconfig.showES()){
                    Vue.prototype.$bit.router.push('/list_history')
                }else{
                    Vue.prototype.$bit.router.push('/list_history')
                }
            }
        },
        {
            name: '业务统计', 
            show:false,
            src: (function () {
                return require("../../assets/办件查询.svg")
            })(), 
            fn: () => { }
        },
        {
            name: '业务数据汇总',
            show:false,
            src: (function () {
                return require("../../assets/cq/成员管理.png")
            })(),
            fn: () => { }
        }
    ]
    }
    ]
    //5.担保企业
    db_arr = [
        {
            name: '业务办理',
            data: [
                {
                    name: '按揭买卖',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '全款买卖',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '结算初核',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/结算初核.png")
                    })(),
                    fn: () => {}
                },
                {
                    name: '结算复核',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/结算复核.png")
                    })(),
                    fn: () => {}
                },
                {
                    name: '资金校验',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金校验.png")
                    })(),
                    fn: () => {}
                }]
        },
        {
            name: '综合事项',
            data: [{
                name: '我的业务', 
                show:true,
                src: (function () {
                    return require("../../assets/cq/我的业务.png")
                })(), 
                fn: () => { 
                    if(Vue.prototype.$bitconfig.showES()){
                        Vue.prototype.$bit.router.push('/list_history')
                    }else{
                        Vue.prototype.$bit.router.push('/list_history')
                    }
                }
            }, {
                name: '业务统计', 
                show:false,
                src: (function () {
                    return require("../../assets/办件查询.svg")
                })(), 
                fn: () => { }
            },{
                name: '成员管理',
                show:false,
                src: (function () {
                    return require("../../assets/cq/成员管理.png")
                })(),
                fn: () => {
                    Vue.prototype.$bit.router.push('/user/myunit')
                }
            }]
        }
    ]
    //6.保证企业
    bz_arr = [
        {
            name: '业务办理',
            data: [
                {
                    name: '按揭买卖',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '全款买卖',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '结算初核',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/结算初核.png")
                    })(),
                    fn: () => {}
                },
                {
                    name: '结算复核',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/结算复核.png")
                    })(),
                    fn: () => {}
                },
                {
                    name: '房源复核',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/房源复核.png")
                    })(),
                    fn: () => { }
                },
                {
                    name: '资金校验',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金校验.png")
                    })(),
                    fn: () => {}
                },{
                    name: '资金监管退款-一审', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {}
                },{
                    name: '资金监管退款-二审', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {}
                },
                {
                    name: '不明款冲正',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(),
                    fn: () => { }
                },
                {
                    name: '不明款冲正-一审',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(),
                    fn: () => { }
                },
                {
                    name: '不明款冲正-二审',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(),
                    fn: () => { }
                },
                {
                    name: '资金监管注销-一审', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {}
                },{
                    name: '资金监管注销-二审', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {}
                },{
                    name: '监管台账', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },
                {
                    name: '资金明细获取', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },{
                    name: '台账统计', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },{
                    name: '台账查询', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },{
                    name: '资金对账', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },{
                    name: '发起资金监管', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },{
                    name: '资金监管窗口办理', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                },{
                    name: '资金监管注销窗口办理', 
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/资金监管.png")
                    })(), 
                    fn: () => {
                    }
                }]
        },
        {
            name: '综合事项',
            data: [{
                name: '我的业务', 
                show:true,
                src: (function () {
                    return require("../../assets/cq/我的业务.png")
                })(), 
                fn: () => { 
                    if(Vue.prototype.$bitconfig.showES()){
                        Vue.prototype.$bit.router.push('/list_history')
                    }else{
                        Vue.prototype.$bit.router.push('/list_history')
                    }
                }
            }, {
                name: '业务统计', 
                show:false,
                src: (function () {
                    return require("../../assets/办件查询.svg")
                })(), 
                fn: () => { }
            },{
                name: '成员管理',
                show:false,
                src: (function () {
                    return require("../../assets/cq/成员管理.png")
                })(),
                fn: () => {
                    Vue.prototype.$bit.router.push('/user/myunit')
                }
            }]
        }
    ]
    //7.房地产协会
    fdcxh_arr = [
        {
            name: '业务办理',
            data: [
                {
                    name: '自律会商-二审',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '自律会商-归档',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '自律再会商-一审',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                },
                {
                    name: '自律再会商-归档',
                    show:false,
                    src: (function () {
                        return require("../../assets/icon1.svg")
                    })(),
                    fn: () => { }
                }]
        },
        {
            name:'综合事项办理',
            data:[
                {
                    name: '成员管理',
                    show:false,
                    src: (function () {
                        return require("../../assets/cq/成员管理.png")
                    })(),
                    fn: () => {
                        Vue.prototype.$bit.router.push('/user/myunit')
                    }
                }
            ]
        },
        {
            name: '综合事项查询',
            data: [{
                name: '我的业务', 
                show:true,
                src: (function () {
                    return require("../../assets/cq/我的业务.png")
                })(), 
                fn: () => { 
                    if(Vue.prototype.$bitconfig.showES()){
                        Vue.prototype.$bit.router.push('/list_history')
                    }else{
                        Vue.prototype.$bit.router.push('/list_history')
                    }
                }
            }, {
                name: '业务统计', 
                show:false,
                src: (function () {
                    return require("../../assets/办件查询.svg")
                })(), 
                fn: () => { }
            }]
        }
    ]
    //8.其它暂未归类的单位
    qt_qrr = [
    {
        name: '业务办理',
        data: []
    },
    {
        name: '综合事项',
        data: [
            {
                name: '我的业务', 
                show:true,
                src: (function () {
                    return require("../../assets/办件查询.svg")
                })(), 
                fn: () => { 
                    if(Vue.prototype.$bitconfig.showES()){
                        Vue.prototype.$bit.router.push('/list_history')
                    }else{
                        Vue.prototype.$bit.router.push('/list_history')
                    }
                }
            }
        ]
    }
    ]
}
export {
    menuRouter, menuRouter1, menuRouter2, menuRouter3, spellRow, userRouter, showMenu,menuNum,addBlackCard,getData
}