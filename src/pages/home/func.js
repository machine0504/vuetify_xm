
import Vue from 'vue'
//添加菜单+路由 
/*开发企业，银行，法院，有房家庭*/
function menuRouter(res, dwlb, typeArray, shzt) {
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化') {
                try {
                    typeArray.push({
                        name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc : sunItem.sjywmc.split("/")[0],
                        fn: () => {
                            if (shzt === '已审核') {
                                console.log(77788899,Vue.prototype.$bit.isStaffFn({},sunItem),sunItem.sjywmc)
                                if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
                                    if (sunItem.xtmc == '一体化') {
                                        sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_staff');
                                    }
                                }else if (sunItem.llywmc.indexOf('现房') != -1) {
                                    sunItem.hddyymxh = sunItem.hddyymxh.replace('list', 'list_xf');
                                } else if (sunItem.llywmc.indexOf('期房') != -1) {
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
                            try {
                                return item.sjywmc.indexOf("/") == -1
                                    ? require(`../../assets/icon/${item.sjywmc}${dwlb}.svg`)
                                    : require(`../../assets/icon/${item.sjywmc.split("/")[0]}${dwlb}.svg`)
                            } catch (e) {
                                if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                    return require("../../assets/iconYanCheng.png")
                                } else {
                                    return require("../../assets/icon.png")
                                }
                            }
                        }())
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
                            try {
                                return item.sjywmc.indexOf("/") == -1
                                    ? require(`../../assets/icon/${item.sjywmc}${dwlb}.svg`)
                                    : require(`../../assets/icon/${item.sjywmc.split("/")[0]}${dwlb}.svg`)
                            } catch (e) {
                                if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                    return require("../../assets/iconYanCheng.png")
                                } else {
                                    return require("../../assets/icon.png")
                                }

                            }
                        }())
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
                src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png')
            })
        }
    }
    return typeArray
}
//体验师
function menuRouter1(res, grlb, typeArray, shzt) {
    res.forEach((item, i) => {
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化') {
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
                        try {
                            return sunItem.sjywmc.indexOf("/") == -1
                                ? require(`../../assets/icon/${sunItem.sjywmc}${grlb}.svg`)
                                : require(`../../assets/icon/${sunItem.sjywmc.split("/")[1]}${grlb}.svg`)
                        } catch (e) {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon.png")
                            }
                        }
                    }())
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
                        try {
                            return sunItem.sjywmc.indexOf("/") == -1
                                ? require(`../../assets/icon/${sunItem.sjywmc}${grlb}.svg`)
                                : require(`../../assets/icon/${sunItem.sjywmc.split("/")[1]}${grlb}.svg`)
                        } catch (e) {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon.png")
                            }
                        }
                    }())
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
            if (sunItem.xtmc === '一体化') {
                typeArray.push({
                    name: sunItem.sjywmc,
                    fn: () => {
                        if (shzt === '已审核') {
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
                    src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png')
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
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: window.baseConfig.versionType.indexOf('盐城') != -1 ? require('../../assets/iconYanCheng.png') : require('../../assets/icon.png')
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
                    name: grInfo.dwinfo.dwlb.indexOf('资规') != -1?staffEdit(sunItem.sjywmc):sunItem.sjywmc + '-' + sunItem.hdmc, //业务名称进行处理
                    // name: sunItem.sjywmc + '-' + sunItem.hdmc, //业务名称进行处理
                    fn: () => {
                        if (shzt === '已审核') {
                            if (Vue.prototype.$bit.isStaffFn({},sunItem)=='是') {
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
                    src: (function () {
                        try {
                            return require(`../../assets/zjfg1/${sunItem.llywmc
                                .replace(new RegExp(/(：)/g), "")
                                .replace("|", "")
                                .replace("+", "")
                                .replace("/", "")}.svg`);
                        } catch (e) {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon.png")
                            }
                        }
                    })(),
                });
            }
    });
    return typeArray
}
//资规展示菜单名称修改
function staffEdit(data){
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
    res.forEach((item, i) => {
        //消费者
        for (let sunItem of item.children) {
            if (sunItem.xtmc === '一体化') {
                typeArray.push({
                    name: sunItem.sjywmc.indexOf("/") == -1 ? sunItem.sjywmc : sunItem.sjywmc.split("/")[1],
                    fn: () => {
                        if (shzt === '已审核') {
                            console.log(sunItem)
                            
                            console.log(sunItem.llywmc.indexOf('房源发布'))
                            let grInfo = JSON.parse(Vue.prototype.$bit.storage.getItem('_userinfo'));
                            if (sunItem.llywmc.indexOf('现房') != -1) {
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
                            } else if (sunItem.llywmc.indexOf('房源发布')!=-1){
                                //由于房源发布点击按钮就要生成ywbh
                               
                                    Vue.prototype.$http.post('/v2/business/cq/getYwbh',{ywdyxh:'18705',ywxlxh:'18701'}).then(async res=>{
                                        //Vue.prototype.$bit.router.push('/apply_clf_fb?ywbh='+res)
                                        let dw = await Vue.prototype.$api.getDwInfo({dwqch:grInfo.dwinfo.dwqch,zjhm:grInfo.dwinfo.zjhm?grInfo.dwinfo.zjhm:''},{errorHandle:false})
                                        let ywbha = res
                                        let data =  await Vue.prototype.$bit.modulesDataFn({})
                                            let jingjiqiye  = {
                                                qllb: '',
                                                dwlb: dw.dwlb,
                                                dwqch: dw.dwqch,
                                                zjlb: dw.zjlb,
                                                zjhm: dw.zjhm,
                                                lxdh: dw.fddbr.lxdh ? dw.fddbr.lxdh : '',
                                                dz: dw.dz ? dw.dz : '',
                                                grxh:dw.fddbr.grxh,
                                                dwxh: dw.dwxh,
                                                js:'经纪企业',
                                                grxx:[{
                                                    dwxh: dw.dwxh,
                                                    qllb: '',
                                                    grlb: '法定代表人',
                                                    grqch: dw.fddbr.grqch,
                                                    zjlb:  dw.fddbr.zjlb,
                                                    zjhm: dw.fddbr.zjhm,
                                                    lxdh: dw.fddbr.lxdh ? dw.fddbr.lxdh : '',
                                                    grxh:dw.fddbr.grxh,
                                                    dz: dw.fddbr.dz ? dw.fddbr.dz : '',
                                                   
                                                },
                                                    {
                                                        qllb: '',
                                                        grlb: '代理人',
                                                        grqch: grInfo.grqch,
                                                        zjlb: grInfo.zjlb,
                                                        zjhm: grInfo.zjhm,
                                                        lxdh: grInfo.lxdh ? grInfo.lxdh : '',
                                                        dz: grInfo.dz ? grInfo.dz : '',
                                                        grxh:grInfo.grxh,
                                                       
                                                    }
                                                ]
                                            }
                                         
                                            data.yd_gr.push(jingjiqiye)
                                            data.ywbh = ywbha
                                            data.hd.ywxlxh = '18701'
                                            
                                            let isGo = await Vue.prototype.$http.post('/v2/business/cq/saveData',{ywbh:ywbha,businessV2VO:data,ywxh:18705,ywxlxh:18701})
                                    
                                            if(isGo){Vue.prototype.$bit.router.push('/apply_clf_fb?ywbh='+ywbha)}else{}
                                        });
                                   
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
                            Vue.prototype.$confirm('请等待法人代表审核通过.014MDX', [
                                { text: '知道啦' }
                            ])
                        }
                    },
                    show: true,
                    src: (function () {
                        try {
                            return sunItem.sjywmc.indexOf("/") == -1
                                ? require(`../../assets/icon/${sunItem.sjywmc}${grlb}.svg`)
                                : require(`../../assets/icon/${sunItem.sjywmc.split("/")[1]}${grlb}.svg`)
                        } catch (e) {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon.png")
                            }
                        }
                    }())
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
                        try {
                            return sunItem.sjywmc.indexOf("/") == -1
                                ? require(`../../assets/icon/${sunItem.sjywmc}${grlb}.svg`)
                                : require(`../../assets/icon/${sunItem.sjywmc.split("/")[1]}${grlb}.svg`)
                        } catch (e) {
                            if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                                return require("../../assets/iconYanCheng.png")
                            } else {
                                return require("../../assets/icon.png")
                            }
                        }
                    }())
                });
            }
        }
    });
    return typeArray
}
//去除重复名称
function deleteName(typeArray) {
    let newarr = [];
    typeArray.forEach((v) => {
        var flag = true;
        newarr.forEach((l) => {
            if (v.name === l.name) {
                flag = false;
            }
        });
        if (flag) {
            newarr.push(v);
        }
    });
    return newarr
}
//拼音排序
function spellRow(typeArray) {
    typeArray = typeArray.sort((a, b) => {
        return a.name.localeCompare(b.name, "zh-CN");
    });
    return typeArray
}
//临时显示图标
function showMenu(menuarr, typeArray, expanArray) {
    let liarr = [];
    typeArray.forEach((v) => {
        if (menuarr.indexOf(v.name) !== -1) {
            liarr.push(v);
        } else {
            expanArray.push(v);
        }
    });
    typeArray = liarr;
    return {
        typeArray: typeArray,
        expanArray: expanArray
    }
}
//住建临时显示图标
function showMenu1(typeArray) {
    let liarr = [];
    if(window.baseConfig.versionType.indexOf('重庆') !== -1){
        typeArray.forEach((v) => {
            if (v.name.indexOf('单位管理') !== -1 || v.name.indexOf('价格会商') !== -1 || v.name.indexOf('进度勘察') !== -1 || v.name.indexOf('项目管理') !== -1 || v.name.indexOf('预售方案') !== -1 || v.name.indexOf('业务数据汇总') !== -1) {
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
    return liarr
}
//资规临时显示图标
function showMenu2(typeArray) {
    let liarr = [];
    typeArray.forEach((v) => {
        if (v.name.indexOf('期房买卖') !== -1 || v.name.indexOf('现房买卖') !== -1 || v.name.indexOf('存量房买卖') !== -1) {
            liarr.push(v);
        }
    });
    return liarr
}
//权籍调查临时显示图标
function showMenu3(typeArray) {
    let liarr = [];
    typeArray.forEach((v) => {
        if (v.name.indexOf('权调成果备案新建') !== -1 || v.name.indexOf('权调成果备案注销') !== -1 || v.name.indexOf('地籍区新建') !== -1 || v.name.indexOf('地籍子区新建') !== -1 || v.name.indexOf('宗地新建') !== -1) {
            liarr.push(v);
        }
    });
    return liarr
}
//测绘临时显示图标
function showMenu4(typeArray) {
    let liarr = [];
    typeArray.forEach((v) => {
        if (v.name.indexOf('测绘成果备案新建') !== -1 || v.name.indexOf('测绘成果备案注销') !== -1 || v.name.indexOf('幢新建') !== -1 || v.name.indexOf('户新建') !== -1 || v.name.indexOf('期转现新建') !== -1) {

                liarr.push(v);
        }
    });
    return liarr
}
//加载多少图标 然后换行到扩展面板
function expandArr(typeArray, expanArray, initeTypeArray) {
    typeArray.forEach((v, i) => {
        if (document.body.clientWidth > 960) {
            if (i > 15) {
                expanArray.push(v)
            } else {
                initeTypeArray.push(v)
            }
        } else if (document.body.clientWidth > 320) {
            if (i > 9) {
                expanArray.push(v)
            } else {
                initeTypeArray.push(v)
            }
        } else {
            if (i > 6) {
                expanArray.push(v)
            } else {
                initeTypeArray.push(v)
            }
        }
    })
    return {
        expanArray: expanArray,
        initeTypeArray: initeTypeArray
    }
}
//住建-资规-开发企业等
function indexdata() {
    let homedata = {
        zj: [
            {
                name: "无权利",
                data: [],
            },
            {
                name: "全部权利",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    }
                ],
            },
            {
                name: "所有权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "所有权+抵押权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "抵押权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "用益权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "限制权",
                data: [
                    {
                        name: '期房',
                        data: []
                    }
                ],
            },
            {
                name: "填写",
                data: [],
            },
            {
                name: "审核",
                data: [],
            },
            {
                name: "反馈",
                data: [],
            },
            {
                name: "其它",
                data: [],
            },
        ],
        zg: [
            {
                name: "无权利",
                data: [],
            },
            {
                name: "全部权利",
                data: [
                    {
                        name: '现房',
                        data: []
                    }
                ],
            },
            {
                name: "所有权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "所有权+抵押权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "抵押权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "限制权",
                data: [
                    {
                        name: '期房',
                        data: []
                    },
                    {
                        name: '现房',
                        data: []
                    },
                    {
                        name: '存量房',
                        data: []
                    }
                ],
            },
            {
                name: "其它",
                data: [],
            },
        ],
        kfqy: [
            {
                name: "期房",
                data: [],
            },
            {
                name: "现房",
                data: [],
            },
            {
                name: "填写",
                data: [],
            },
            {
                name: "审核",
                data: [],
            },
            {
                name: "反馈",
                data: [],
            },
            {
                name: "其它",
                data: [],
            },
        ],
        yh: [
            {
                name: "期房",
                data: [],
            },
            {
                name: "现房",
                data: [],
            },
            {
                name: "存量房",
                data: [],
            },
            {
                name: "其它",
                data: [],
            },
        ],
        xfz: [
            {
                name: "现房",
                data: [],
            },
            {
                name: "存量房",
                data: [],
            },
            {
                name: "其它",
                data: [],
            },
        ],
        fkfqy: [
            {
                name: "现房",
                data: [],
            },
            {
                name: "其它",
                data: [],
            },
        ],
        qjdc: [
            {
                name: "其它",
                data: [],
            },
        ],
        ch: [
            {
                name: "其它",
                data: [],
            },
        ],
    }
    return homedata
}
//有房家庭-开发企业-住建/房管菜单名称修改
function setting(dwlb, typeArray) {
    if (window.baseConfig.versionType.indexOf('连云港') !== -1) {
        if (dwlb.indexOf('有房家庭') !== -1||dwlb.indexOf('经纪企业')!=-1) {
            typeArray.forEach(v => {
                if (v.name.indexOf('存量房买卖抵') !== -1) {
                    v.name = '二手房买卖(买家贷款)'
                }
                else if (v.name.indexOf('存量房转移') !== -1) {
                    v.name = '二手房买卖(买家全款)'
                }
                else if (v.name.indexOf('现房买卖抵') !== -1) {
                    v.name = '新购商品房办证(贷款)'
                }
                else if (v.name === '现房买卖') {
                    v.name = '新购商品房办证(全款)'
                }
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
                    return require("../../assets/iconYanCheng.png")
                }())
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
export {
    menuRouter, menuRouter1, menuRouter2, menuRouter3, deleteName, spellRow, userRouter, showMenu, expandArr, indexdata, showMenu1, showMenu2, showMenu3, showMenu4, setting,menuSorting
}