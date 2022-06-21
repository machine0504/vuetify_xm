
import Vue from 'vue'
//忽略拦截
function routerInterceptIgnoreFn(routerStr){
	let routerInterceptIgnoreArr = ['list_history','list_zhx','list_bz'];
	for (let item of routerInterceptIgnoreArr) {
		console.log(routerStr,routerStr.indexOf(item))
		if(routerStr.indexOf(item)!=-1){
			return true;
			break;
		}
	}
	return false;
}

//添加菜单+路由 
/*开发企业，银行，法院，有房家庭*/
function menuRouter(res, dwlb, typeArray, shzt) {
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
                                if(routerInterceptIgnoreFn(sunItem.hddyymxh)){
                                                                        
                                }else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                    if (sunItem.xtmc == '一体化') {
                                        sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                    }
                                }else if (sunItem.llywmc.indexOf('现房') != -1) {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_xf');
                                } else if (sunItem.llywmc.indexOf('期房') != -1&&sunItem.llywmc.indexOf('更内容') == -1) {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_qf');
                                } else if (sunItem.llywmc.indexOf('存量房') != -1) {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf');
                                }
                            
                                Vue.prototype.$bit.router.push(
                                    sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh,
                                    true
                                );
                            }
                            else {
                                if (dwlb == '银行') {
                                    Vue.prototype.$confirm('请等待法人代表或单位负责人审核通过.014MDX', [
                                        { text: '知道啦' }
                                    ])
                                } else {
                                    Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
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
                                return require("../../assets/icon.png")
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
                                Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                    { text: '知道啦' }
                                ])
                            }
                        },
                        show: true,
                        src: (function () {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon.png")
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
    // 新增代码
    if(window.baseConfig.versionType.indexOf('连云港') == -1){
        //连云港拆迁安置房图标放在交房即发证后面
        if (dwlb.indexOf('有房家庭') !== -1 && window.baseConfig.versionType.indexOf('盐城') == -1) {
            typeArray.push({
                name: '拆迁安置房办证',
                fn: () => {
                    Vue.prototype.$bit.router.push('/list_xf?ywxh=15951&ywxlxh=18297')
                },
                show: true,
                src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png'),
                hdczqllb:'所有权'
            })
        }
    }
    return typeArray
}
//体验师
function menuRouter1(res, grlb, typeArray, shzt) {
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
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon.png")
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
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon.png")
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
function menuRouter2(res, typeArray, shzt) {
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化'&&sunItem.hdmc=='申请') {
                typeArray.push({
                    name: sunItem.sjywmc,
                    fn: () => {
                        if (shzt === '已审核') {
                            if(routerInterceptIgnoreFn(sunItem.hddyymxh)){
                                                                    
                            }else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                if (sunItem.xtmc == '一体化') {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                }
                            }
                            Vue.prototype.$bit.router.push(
                                sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true
                            );
                        }
                        else {
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png'),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            } else {
                typeArray.push({
                    name: sunItem.sjywmc + '-' + sunItem.hdmc,//业务名称+步骤
                    fn: () => {
                        if (shzt === '已审核') {
                            if(routerInterceptIgnoreFn(sunItem.hddyymxh)){
                                                                    
                            }else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                if (sunItem.xtmc == '一体化') {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                }
                            }
                            Vue.prototype.$bit.router.push(
                                sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true
                            );
                        }
                        else {
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png'),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
        }
    });
    return typeArray
}
//添加菜单+路由 
/*住建-资规*/
function menuRouter3(res, typeArray, shzt) {
    let grInfo = JSON.parse(localStorage.getItem('_userinfo'));
    res.forEach((item, i) => {
            for (let sunItem of item.children) {
                typeArray.push({
                    //资规展示
                    name: grInfo.dwinfo.dwlb.indexOf('资规') != -1&&sunItem.hdmc=='申请'?staffEdit(sunItem.sjywmc,sunItem.hdmc):sunItem.sjywmc + '-' + sunItem.hdmc, //业务名称进行处理
                    // name: sunItem.sjywmc + '-' + sunItem.hdmc, //业务名称进行处理
                    fn: () => {
                        if (shzt === '已审核') {
                            
                            if(routerInterceptIgnoreFn(sunItem.hddyymxh)){
                                                                    
                            }
                            else if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                if (sunItem.xtmc == '一体化') {
                                    if(sunItem.sjywmc.indexOf('存量房买卖合同注销')>=0){
                                        sunItem.hddyymxh = sunItem.hddyymxh.replace('list_zjwq', 'list_staff');
                                    }else{
                                        sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                    }
                                    
                                }
                                
                            }
                            Vue.prototype.$bit.router.push(
                                sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true
                            );
                        }
                        else {
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon.png")
                        }
                    })(),
                    hdczqllb:item.hdczqllb?item.hdczqllb=='无'?'其它':item.hdczqllb:'其它'
                });
            }
    });
    return typeArray
}
//资规展示菜单名称修改
function staffEdit(data,hdmc){
    switch(data){
        case '存量房转移（买卖）':
            return '存量房买卖'
        case '期房买卖抵(买卖)':
            return '期房买卖抵'
        case '现房买卖抵(买卖)':
            return '现房买卖抵'
        case '存量房买卖抵(买卖)':
            return '存量房买卖抵'
        default:
            return data;
    }
}
//添加菜单+路由 
/*消费者*/
function userRouter(res, grlb, typeArray, shzt) {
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
                            let grInfo = JSON.parse(Vue.prototype.$bit.storage.getItem('_userinfo'));
                            if(routerInterceptIgnoreFn(sunItem.hddyymxh)){
                                                                    
                            }else if (sunItem.llywmc.indexOf('现房') != -1) {
                                if (grInfo.dwinfo.dwlb == '经纪企业') {
                                    let shareConfig = {
                                        config3: `请分享二维码给开发企业授权`
                                    }
                                    Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_xf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}&type=middleman`);
                                } else {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_xf');
                                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                                }
                            } else if (sunItem.llywmc.indexOf('期房') != -1&&sunItem.llywmc.indexOf('更内容') == -1) {
                                if (grInfo.dwinfo.dwlb == '经纪企业') {
                                    let shareConfig = {
                                        config3: `请分享二维码给开发企业授权`
                                    }
                                    Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_qf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}&type=middleman`);
                                } else {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_qf');
                                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                                }
                            }else if(sunItem.sjywmc.indexOf('合同注销')!=-1){
                                Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:80290})
                            }else if(sunItem.llywmc.indexOf('买卖更内容')!=-1){
                                Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:80290})
                            }else if(sunItem.llywmc.indexOf('房源发布注销')!=-1){
                                Vue.prototype.$bit.router.push('/list_clf_fb_delete',{ywxh:80044})
                            }else if(sunItem.llywmc.indexOf('房源发布变更')!=-1){
                                Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:80130})
                            }else if(sunItem.llywmc.indexOf('房源委托变更')!=-1){
                                Vue.prototype.$bit.router.push('/list_clf_zjwt',{ywxh:80090})
                            }else if(sunItem.llywmc.indexOf('房源发布')!=-1){
                                if (grInfo.dwinfo.dwlb == '经纪企业'){
                                    Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:80033})
                                }
                            } 
                            else if (sunItem.llywmc.indexOf('房源委托')!=-1){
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
                                                sfyd:'将登',
                                                dwxx:{
                                                    dwqch: dw.dwqch,
                                                    zjlb: dw.zjlb,
                                                    zjhm: dw.zjhm,
                                                    dz: dw.dz ? dw.dz : '',
                                                    dwxh: dw.dwxh,
                                                    js:dw.dwlb,
                                                    lxdh: dw.lxdh ? dw.lxdh : '',
                                                   
                                                    dwlb:dw.dwlb,
                                                }
                                            }
                                            data.zjr.push(zjr)
                                            data.ywxh = 80020
                                            data.hd.ywxlxh = '80011'
                                            let ywbh = await Vue.prototype.$http.post('/v2/business/getYwbh/direct',{ywxh:80020,ywxlxh:80011,optId:grInfo.grxh})
                                            await Vue.prototype.$http.post('/v2/business/save/temp/data',{ywbh:ywbh,data:data})
                                            Vue.prototype.$bit.router.push('/fywt_sq?ywbh',{ywbh:ywbh,ywxh:80020})
                            } else if (sunItem.llywmc.indexOf('存量房') != -1) {
                                if (grInfo.dwinfo.dwlb == '经纪企业') {
                                    if(window.baseConfig.versionType.indexOf('重庆') !== -1){
                                        Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:sunItem.ywdyxh})
                                    }else{
                                        let shareConfig = {
                                            config3: `请分享二维码给卖方授权`
                                        }
                                        //Vue.prototype.$bit.shareCodeFn(shareConfig, '/validatecode_zjr_yd', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}`);
                                         Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_clf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${sunItem.ywdyxh}&type=middleman`); 
                                    }
                                } else {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_clf');
                                    console.log(sunItem.hddyymxh)
                                    Vue.prototype.$bit.router.push(sunItem.hddyymxh.indexOf('~') == -1 ? sunItem.hddyymxh : sunItem.hddyymxh.indexOf("@@@") == -1 ? sunItem.hddyymxh.split("~")[0] + sunItem.ywdyxh : sunItem.hddyymxh.split("@@@")[0].split("~")[0] + sunItem.ywdyxh, true);
                                }
                            } 
                        }
                        else {
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon.png")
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
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: (function () {
                        if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                            return require("../../assets/iconYanCheng.png")
                        } else {
                            return require("../../assets/icon.png")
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
//其余临时显示图标
function showMenu(menuarr, typeArray,roles) {
    let liarr = [];
    if(setMenuName()){
        if(window.baseConfig.versionType.indexOf('铜陵') !== -1){
            menuarr=menuarr.concat(setMenuName())
        }else{
            menuarr.push(setMenuName())
        }
    }
    //都不是 则为普通成员
    if(roles&&roles[0].id!=50&&roles[0].id!=51&&roles[0].id!=52){
        liarr=typeArray
    }else{
        typeArray.forEach((v) => {
            if (menuarr.indexOf(v.name) !== -1) {
                liarr.push(v);
            }
        });
    }
    return liarr
}
//住建临时显示图标
function showMenu1(typeArray,roles) {
    let liarr = [];
    //都不是 则为普通成员
    if(roles&&roles[0].id!=50&&roles[0].id!=51&&roles[0].id!=52){
        liarr=typeArray
    }else{
        if(window.baseConfig.versionType.indexOf('重庆') !== -1){
            typeArray.forEach((v) => {
                if (v.name.indexOf('个人新建-审核') !== -1||v.name.indexOf('模板上传') !== -1||v.name.indexOf('单位新建-审核') !== -1 ||v.name.indexOf('单位管理') !== -1 || v.name.indexOf('价格会商') !== -1 || v.name.indexOf('进度勘察') !== -1 || v.name.indexOf('项目管理') !== -1 || v.name.indexOf('预售方案') !== -1 || v.name.indexOf('业务数据汇总') !== -1) {
                    liarr.push(v);
                }
            });
        }else{
            typeArray.forEach((v) => {
                if ((v.name.indexOf('期房买卖') !== -1 && v.name !== '期房买卖-申请' && v.name !== '期房买卖抵(买卖)-申请') || (v.name.indexOf('在建工程抵押') !== -1 && v.name !== '在建工程抵押-申请') || (v.name.indexOf('存量房抵押') !== -1 && v.name !== '存量房抵押-申请' && v.name.indexOf('存量房抵押注销') === -1) || (v.name.indexOf('存量房租赁') !== -1 && v.name !== '存量房租赁-申请') || (v.name.indexOf('存量房转移') !== -1 && v.name !== '存量房转移（买卖）-申请') || (v.name.indexOf('存量房买卖抵') !== -1 && v.name !== '存量房买卖抵(买卖)-申请')) {
                    liarr.push(v);
                }
            });
        }
    }
    return liarr
}
//资规临时显示图标
function showMenu2(typeArray,roles) {
    let liarr = [];
    //都不是 则为普通成员
    if(roles&&roles[0].id!=50&&roles[0].id!=51&&roles[0].id!=52){
        liarr=typeArray
    }else{
        typeArray.forEach((v) => {
            if(window.baseConfig.versionType.indexOf('宝鸡') !== -1){
                if (v.name.indexOf('期房买卖') !== -1 || v.name.indexOf('现房买卖') !== -1 || v.name.indexOf('存量房买卖') !== -1 || v.name.indexOf('存量房抵押') !== -1) {
                    liarr.push(v);
                }
            }else{
                if (v.name.indexOf('期房买卖') !== -1 || v.name.indexOf('现房买卖') !== -1 || v.name.indexOf('存量房买卖') !== -1) {
                    liarr.push(v);
                }
            }
        });
    }
    return liarr
}
//权籍调查临时显示图标
function showMenu3(typeArray,roles) {
    let liarr = [];
    //都不是 则为普通成员
    if(roles&&roles[0].id!=50&&roles[0].id!=51&&roles[0].id!=52){
        liarr=typeArray
    }else{
        typeArray.forEach((v) => {
            if (v.name.indexOf('权调成果备案新建') !== -1 || v.name.indexOf('权调成果备案注销') !== -1 || v.name.indexOf('地籍区新建') !== -1 || v.name.indexOf('地籍子区新建') !== -1 || v.name.indexOf('宗地新建') !== -1) {
                liarr.push(v);
            }
        });
    }
    return liarr
}
//测绘临时显示图标
function showMenu4(typeArray,roles) {
    let liarr = [];
    //都不是 则为普通成员
    if(roles&&roles[0].id!=50&&roles[0].id!=51&&roles[0].id!=52){
        liarr=typeArray
    }else{
        typeArray.forEach((v) => {
            if (v.name.indexOf('测绘成果备案新建') !== -1 || v.name.indexOf('测绘成果备案注销') !== -1 || v.name.indexOf('幢新建') !== -1 || v.name.indexOf('户新建') !== -1 || v.name.indexOf('期转现新建') !== -1) {
                    liarr.push(v);
            }
        });
    }
    return liarr
}
//有房家庭-开发企业-住建/房管菜单名称修改
function setting(dwlb, typeArray) {
    if (window.baseConfig.versionType.indexOf('连云港') !== -1) {
        if (dwlb.indexOf('有房家庭') != -1||dwlb.indexOf('经纪企业')!=-1) {
            typeArray.forEach(v => {
                if (v.name.indexOf('存量房买卖抵') !== -1) {
                    v.name = '二手房买卖(买家贷款)'
                }
                else if (v.name.indexOf('存量房转移') !== -1) {
                    v.name = '二手房买卖(买家全款)'
                }
                // else if (v.name.indexOf('现房买卖抵') !== -1) {
                //     v.name = '新购商品房办证(贷款)'
                // }
                // else if (v.name === '现房买卖') {
                //     v.name = '新购商品房办证(全款)'
                // }
            })
        }
        else if (dwlb.indexOf('开发企业') !== -1) {
            typeArray.forEach(v => {
                if (v.name === '现房买卖') {
                    v.name = '新购商品房办证(全款)'
                }
                else if (v.name.indexOf('现房买卖抵') !== -1) {
                    v.name = '新购商品房办证(贷款)'
                }
            })
        }
    }
    else if (window.baseConfig.versionType.indexOf('铜陵') !== -1) {
        if (dwlb.indexOf('有房家庭') !== -1) {
            typeArray.forEach(v => {
                if (v.name.indexOf('存量房买卖抵') !== -1) {
                    v.name = '二手房买卖(买方贷款)'
                }
                else if (v.name.indexOf('存量房转移') !== -1) {
                    v.name = '二手房买卖(买方全款)'
                }
                else if (v.name.indexOf('现房买卖抵') !== -1) {
                    v.name = '新购商品房办证(买方贷款)'
                }
                else if (v.name === '现房买卖') {
                    v.name = '新购商品房办证(买方全款)'
                }
                else if (v.name === '期房买卖'){
                    v.name = '期房买卖(预告登记)'
                }
                else if (v.name === '期房买卖抵(买卖)'){
                    v.name = '期房买卖抵(预告预抵合并办理)'
                }
            })
        }
    }
    else if(window.baseConfig.versionType.indexOf('重庆') !== -1){
        if (dwlb.indexOf('开发企业') !== -1||dwlb.indexOf('住建') !== -1) {
            typeArray.forEach(v => {
                if (v.name.indexOf('预售许可') !== -1) {
                    v.name=v.name.replace('预售许可','销售计划')
                }
            })
        }
    }
    else if(window.baseConfig.versionType.indexOf('盐城') !== -1){
        if(dwlb.indexOf('资规') !== -1){
            typeArray.forEach((v,i) => {
                if (v.name.indexOf('存量房买卖抵') !== -1) {
                    v.name = '二手房办证(转移+抵押)'
                }
                else if (v.name.indexOf('存量房买卖') !== -1) {/*这里*/
                    v.name = '二手房办证(转移登记)'
                }
                else if (v.name.indexOf('现房买卖抵') !== -1) {
                    typeArray.splice(i,1)
                }
                else if (v.name === '现房买卖') {
                    v.name = '商品房办证(转移登记)'
                }
            })
        }else{
            if(dwlb.indexOf('住建') !== -1){
                typeArray.forEach((v,i) => {
                    if (v.name.indexOf('存量房买卖抵') !== -1) {
                        v.name = '二手房办证(转移+抵押)'+'-'+v.name.split('-')[1]
                    }
                    else if (v.name.indexOf('存量房转移') !== -1) {
                        v.name = '二手房办证(转移登记)'+'-'+v.name.split('-')[1]
                    }
                    else if (v.name.indexOf('现房买卖抵') !== -1) {
                        typeArray.splice(i,1)
                    }
                    else if (v.name === '现房买卖') {
                        v.name = '商品房办证(转移登记)'+'-'+v.name.split('-')[1]
                    }
                })
            }else{
                typeArray.forEach((v,i) => {
                    if (v.name.indexOf('存量房买卖抵') !== -1) {
                        v.name = '二手房办证(转移+抵押)'
                    }
                    else if (v.name.indexOf('存量房转移') !== -1) {
                        v.name = '二手房办证(转移登记)'
                    }
                    else if (v.name.indexOf('现房买卖抵') !== -1) {
                        typeArray.splice(i,1)
                    }
                    else if (v.name === '现房买卖') {
                        v.name = '商品房办证(转移登记)'
                    }
                })
            }
        }
    }
    else if(window.baseConfig.versionType.indexOf('延安') !== -1){
        typeArray.forEach((v,i) => {
            if (v.name.indexOf('期房买卖抵') !== -1) {
                v.name = '预告登记预抵押'
            }
            else if (v.name.indexOf('期房买卖') !== -1) {
                v.name = '预告登记'
            }
        })
    }
    return typeArray
}
//盐城菜单名称排序 20211102
function menuSorting(menuArr){
    let newArr=[]
    let oldArr=menuArr
    if(window.baseConfig.versionType.indexOf('盐城') !== -1){
        if(menuArr.length>0){
            menuArr.some((v,i)=>{
                if(v.name=='商品房办证(转移登记)'){
                    //解决王剑峰20220427-004问题
                    if(JSON.parse(localStorage.getItem('_userinfo')).dqdwlb.indexOf('有房家庭')!=-1){
                        v.fn=()=>{
                            Vue.prototype.$bit.router.push(`/list_xf?ywxh=15951&jfjfz=1&type=agent`);
                        }
                    }
                    newArr.push(v)
                    oldArr.splice(i,1)
                    return;
                }
            })
            menuArr.some((v,i)=>{
                if(v.name=='二手房办证(转移登记)'){
                    newArr.push(v)
                    oldArr.splice(i,1)
                    return;
                }
            })
            menuArr.some((v,i)=>{
                if(v.name=='二手房办证(转移+抵押)'){
                    newArr.push(v)
                    oldArr.splice(i,1)
                    return;
                }
            })
            newArr=newArr.concat(oldArr)
            let newArr1=newArr
            let data={
                fn:()=>{
                    if(Vue.prototype.$bit.isStaffFn()==='是'){
                        Vue.prototype.$bit.router.push(`/list_staff?ywxh=17709&jfjfz=1`);
                    }else{
                        Vue.prototype.$bit.router.push(`/list_xf?ywxh=17709&jfjfz=1&type=agent`);
                    }
                },
                name:'商品房办证(转移+抵押)',
                show:true,
                src:(function () {
                    if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                        return require("../../assets/iconYanCheng.png")
                    } else {
                        return require("../../assets/icon.png")
                    }
                }()),
                hdczqllb:'所有权抵押权'
            }
            let isExist=false
            newArr.some((v,i)=>{
                //如果现房买卖存在 往后面插入现房买卖抵菜单
                if(v.name=='商品房办证(转移登记)'){
                    newArr1.splice(i+1,0,data)
                    isExist=true
                    return;
                }
            })
            ////现房买卖不存在 往最前面插入现房买卖抵菜单
            if(!isExist){
                newArr1.unshift(data)
            }
            return newArr1
        }
    }else{
        return oldArr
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
//从左上角移入图标到主页的方法
function setMenuName(){
    //1.添加存量房抵押到首页(由于其它地方此菜单名称可能有不同,所以暂没有全部添加)
    if(window.baseConfig.versionType.indexOf('宝鸡') !== -1||window.baseConfig.versionType.indexOf('马鞍山') !== -1){
        let name='存量房抵押'
        return name
    }else{
        let grinfo=JSON.parse(localStorage.getItem('_userinfo'))
        if(window.baseConfig.versionType.indexOf('铜陵') !== -1&&grinfo.dqdwlb=='有房家庭'){
            let name=['存量房抵押','现房抵押','存量房最高额抵押','现房最高额抵押','期房买卖','期房买卖抵(买卖)']
            return name
        }else{
            return false
        }
    }
}
//如若有单位办件查询 添加至首页
function dwbjcx(res,roles){
    console.log(55555,res)
    let jsonarr={}
    res.forEach(v=>{
        //普通成员全部菜单展示在首页
        if(v.name.indexOf('单位办件进度查询')!=-1&&roles&&(roles[0].id==50||roles[0].id==51||roles[0].id==52)){
            jsonarr=v
        }
    })
    jsonarr.src=(function () {
            return require("../../assets/worklist.svg")
    }())
    return jsonarr
}
export {
    menuRouter, menuRouter1, menuRouter2, menuRouter3, spellRow, userRouter, showMenu, showMenu1, showMenu2, showMenu3, showMenu4, setting,menuSorting,menuNum,dwbjcx
}