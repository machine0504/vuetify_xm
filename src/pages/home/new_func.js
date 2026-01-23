import Vue from "vue"
//忽略拦截
function routerInterceptIgnoreFn(routerStr){
	let routerInterceptIgnoreArr = ['list_lsjl','list_history','list_zhx','list_bz','zzfblist','xyfblist','/list_collection_pay',"list_dz"];
	for (let item of routerInterceptIgnoreArr) {
		console.log(routerStr,routerStr.indexOf(item))
		if(routerStr.indexOf(item)!=-1){
			return true;
			break;
		}
	}
	return false;
}
//给菜单添加点击事件
function menuAddClickFn(menu,shzt,dwlb,ywmcxh) {
    if(menu.length>0){
        let grInfo = JSON.parse(Vue.prototype.$bit.storage.getItem('_userinfo'));
        menu.forEach(v=>{
            if(v.children.length>0){
                v.children.forEach(m=>{
                    m.hdczqllb=m.hdczqllb?m.hdczqllb=='无'?'其它':m.hdczqllb:'其它'
                    m.fn=async ()=>{
                        if (shzt === '已审核') {
                            //添加title
                            if(dwlb.indexOf('开发企业')!=-1||dwlb.indexOf('银行')!=-1||dwlb.indexOf('担保企业')!=-1||dwlb.indexOf('权籍调查企业')!=-1||dwlb.indexOf('测绘企业')!=-1||dwlb.indexOf('法院')!=-1||dwlb.indexOf('有房单位')!=-1||dwlb.indexOf('有房家庭')!=-1){
                                console.log('2222')
                                if(routerInterceptIgnoreFn(m.hddyymxh)){
                                                        
                                }else if (Vue.prototype.$bit.isStaffFn({},m)=='是') {
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_staff');
                                    }
                                }else if(m.sjywmc == '存量房买卖合同注销'&&dwlb.indexOf('有房单位')!=-1){
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list_staff', 'list_clf_zjwq');
                                    }
                                }else if(m.sjywmc == '现房按揭'&&(dwlb.indexOf('银行')!=-1||dwlb.indexOf('担保')!=-1)){
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_staff');
                                    }
                                }else if(m.sjywmc == '存量房房源核验'&&(dwlb.indexOf('有房家庭')!=-1)){
                                  
                                    m.hddyymxh = m.hddyymxh.replace('list_clf_gr_fb', 'list_clf');

                                }else if(m.sjywmc == '存量房银行更名'&&(dwlb.indexOf('担保')!=-1)){
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_staff');
                                    }
                                }else if ((m.sjywmc == '国有建设用地使用权及房屋所有权注销登记')&&dwlb.indexOf('有房家庭')!=-1) {
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_clf');
                                    }
                                }else if ((m.sjywmc == '存量房买卖合同注销'||m.sjywmc == '存量房买卖注销')&&dwlb.indexOf('有房家庭')!=-1) {
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list_staff', 'list_clf_zjwq');
                                    }
                                }else if (m.sjywmc =='产权更正登记') {
                                    if (m.xtmc == '一体化') {
                                          m.hddyymxh = m.hddyymxh.replace('list', 'list_clf');
                                    }
                                }else if (m.sjywmc == '在建工程抵押'||m.sjywmc == '不动产在建工程抵押注销') {
                                    m.hddyymxh = m.hddyymxh.replace('list', 'list_f')
                                }else if (m.sjywmc == '首次登记') {
                                    m.hddyymxh = m.hddyymxh.replace('list', 'list_f')
                                }else if (m.sjywmc == '国有建设用地使用权首次登记'||m.sjywmc == '国有建设用地抵押权转移登记') {
                                    m.hddyymxh = m.hddyymxh.replace('apply_tddj', 'list_f')
                                }else if (m.llywmc.indexOf('现房') != -1&&m.llywmc.indexOf('更内容') == -1) {
                                    m.hddyymxh = m.hddyymxh.replace('list', 'list_xf');
                                } else if (m.llywmc.indexOf('期房') != -1&&m.llywmc.indexOf('更内容') == -1&&m.llywmc.indexOf('更人名') == -1&&m.llywmc.indexOf('更物') == -1) {
                                    m.hddyymxh = m.hddyymxh.replace('list', 'list_qf');
                                } else if (m.llywmc.indexOf('存量房') != -1) {
                                    m.hddyymxh = m.hddyymxh.replace('list', 'list_clf');
                                }
                                if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc=='存量房转移（买卖）'){
                                    Vue.prototype.$DialogTitle({path:'list',name:'clfzy'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        )
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc=='存量房国有建设用地使用权及房屋所有权注销登记'){
                                    Vue.prototype.$DialogTitle({path:'list',name:'clfzx'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc=='补证换证'){
                                    Vue.prototype.$DialogTitle({path:'list',name:'bzhz'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc.indexOf('抵押')!=-1&&m.sjywmc.indexOf('注销')==-1&&m.sjywmc.indexOf('变更')==-1){
                                    Vue.prototype.$DialogTitle({path:'list',name:'dy'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc.indexOf('抵押变更')!=-1){
                                    Vue.prototype.$DialogTitle({path:'list',name:'dybg'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc.indexOf('存量房主更名')!=-1){
                                    Vue.prototype.$DialogTitle({path:'list',name:'clfgm'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc.indexOf('存量房主更物')!=-1){
                                    Vue.prototype.$DialogTitle({path:'list',name:'clfgw'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc.indexOf('居住权登记')!=-1){
                                    Vue.prototype.$DialogTitle({path:'list',name:'jzqdj'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&(m.sjywmc.indexOf('利害人关系查询')!=-1||m.sjywmc.indexOf('查档证明')!=-1)){
                                    Vue.prototype.$DialogTitle({path:'list',name:'lhrcx'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else if(window.baseConfig.versionType.indexOf('铜陵') != -1&&m.sjywmc.indexOf('预购商品房预告登记注销')!=-1){
                                    Vue.prototype.$DialogTitle({path:'list',name:'zxspf'}).then(res=>{
                                        Vue.prototype.$bit.router.push(
                                            m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                            true
                                        );
                                    })
                                }
                                else{
                                    Vue.prototype.$bit.router.push(
                                        m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                        true
                                    );
                                }
                            }else if(dwlb.indexOf('住建/房管')!=-1||dwlb.indexOf('资规局')!=-1||dwlb.indexOf('行政审批局')!=-1||dwlb.indexOf('资规局')!=-1||dwlb.indexOf('房地产协会')!=-1||dwlb.indexOf('保证企业')!=-1){
                                if(routerInterceptIgnoreFn(m.hddyymxh)){
                                                                    
                                }else if (Vue.prototype.$bit.isStaffFn({},m)=='是') {

                                    if(m.hdmc=='申请'&&m.sjywmc=='存量房买卖合同注销'){
                                        if(window.baseConfig.versionType.indexOf('北海')>=0||window.baseConfig.versionType.indexOf('邢台')>=0){
                                            m.hddyymxh = m.hddyymxh.replace('list_clf_zjwq', 'list_staff');
                                        }else{
                                            m.hddyymxh = m.hddyymxh.replace('list_zjwq', 'list_staff');
                                        }
                                    }else if(m.hdmc=='申请'&&window.baseConfig.versionType.indexOf('邢台')>=0&&m.sjywmc == '存量房抵押'){
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_drdfdy');
                                    }else if(m.hdmc=='申请'&&m.sjywmc == '存量房房源核验'){
                                        m.hddyymxh = m.hddyymxh.replace('list_clf_gr_fb', 'list_staff');
                                    }else if(m.hdmc=='申请'&&window.baseConfig.versionType.indexOf('重庆')>=0&&(m.sjywmc == '存量房买卖抵(买卖)'||m.sjywmc == '存量房转移（买卖）')){
                                        m.hddyymxh = m.hddyymxh.replace('list_fb', 'staff_clf');
                                    }else if(m.sjywmc.indexOf('交易数据日|月报表')>=0){
										m.hddyymxh = m.hddyymxh.replace('list', 'list');
									}else if(m.sjywmc.indexOf('资金对账')>=0){
                                        console.log(m)
										m.hddyymxh = m.hddyymxh.replace('list', 'list');
									}else if(m.sjywmc.indexOf('信息公示')>=0){
                                        m.hddyymxh = m.hddyymxh.replace('list', 'noticeList_manage');
                                    }else if(m.sjywmc.indexOf('办事指南')>=0){
                                        m.hddyymxh = m.hddyymxh.replace('list', 'noticeList_manage');
                                    }else if(m.sjywmc.indexOf('智能客服')>=0){
                                        m.hddyymxh = m.hddyymxh.replace('list', 'noticeList_manage');
                                    }else if(m.sjywmc.indexOf('企业资质')>=0){
                                        m.hddyymxh = m.hddyymxh.replace('list', 'noticeList_manage');
                                    }else if(m.sjywmc.indexOf('企业信用')>=0){
                                        m.hddyymxh = m.hddyymxh.replace('list', 'noticeList_manage');
                                    }else if(m.sjywmc.indexOf('预购商品房预告登记注销')>=0){
                                         m.hddyymxh = m.hddyymxh.replace('list_qf', 'list_staff');
                                    }
                                    else if (m.xtmc == '一体化') {
                                        if(m.sjywmc=='国有建设用地使用权首次登记'||m.sjywmc=='国有建设用地抵押权转移登记'){
                                            m.hddyymxh = m.hddyymxh.replace('apply_tddj', 'list_staff');
                                        }else{
                                            m.hddyymxh = m.hddyymxh.replace('list', 'list_staff');
                                        }
                                    }
                                }
                                Vue.prototype.$bit.router.push(
                                    m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh, true
                                );
                            }else if(dwlb.indexOf('经纪企业')!=-1){
                                let grInfo = JSON.parse(Vue.prototype.$bit.storage.getItem('_userinfo'));
                                if(m.sjywmc=='房屋租赁备案注销'||m.sjywmc=='房屋租赁备案变更'){
                                    let shareConfig ={}
                                    shareConfig = {
                                        config3: `请分享二维码给出租方授权`
                                    }
                                     Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_clf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}&type=middleman`);
                                }
                                else if(routerInterceptIgnoreFn(m.hddyymxh)){
                                    Vue.prototype.$bit.router.push(
                                        m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh,
                                        true
                                    );
                                }else if (m.llywmc.indexOf('现房') != -1) {
                                    if (grInfo.dwinfo.dwlb == '经纪企业') {
                                        let shareConfig = {
                                            config3: `请分享二维码给开发企业授权`
                                        }
                                        Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_xf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}&type=middleman`);
                                    } else {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_xf');
                                        Vue.prototype.$bit.router.push(m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh, true);
                                    }
                                } else if (m.llywmc.indexOf('期房') != -1&&m.llywmc.indexOf('更内容') == -1) {
                                    if (grInfo.dwinfo.dwlb == '经纪企业') {
                                        let shareConfig = {
                                            config3: `请分享二维码给开发企业授权`
                                        }
                                        Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_qf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}&type=middleman`);
                                    } else {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_qf');
                                        Vue.prototype.$bit.router.push(m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh, true);
                                    }
                                    //lch 添加重庆配置 房源发布 合同注销  中介发起的网签业务
                                }else if(m.sjywmc.indexOf('合同注销')!=-1){
                                    Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:16316})
                                }else if(m.sjywmc.indexOf('存量房转移（买卖）')!=-1&&window.baseConfig.versionType.indexOf('重庆')>=0){
                                    Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:15991})
                                }else if(m.sjywmc.indexOf('存量房买卖抵(买卖)')!=-1&&window.baseConfig.versionType.indexOf('重庆')>=0){
                                    Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:17869})
                                }else if(m.llywmc.indexOf('买卖更内容')!=-1){
                                    Vue.prototype.$bit.router.push('/list_clf_zjwq',{ywxh:80290})
                                }else if(m.llywmc.indexOf('房源发布注销')!=-1){
                                    Vue.prototype.$bit.router.push('/list_clf_fb_delete',{ywxh:80044})
                                }else if(m.llywmc.indexOf('房源发布变更')!=-1){
                                    Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:80130})
                                }else if(m.llywmc.indexOf('房源委托变更')!=-1){
                                    Vue.prototype.$bit.router.push('/list_clf_zjwt',{ywxh:80090})
                                }else if(m.llywmc.indexOf('资金监管')!=-1){
                                    if (grInfo.dwinfo.dwlb == '经纪企业'){
                                        Vue.prototype.$bit.router.push('/list_clf_zjjg')
                                    }
                                }else if(m.hdmc=='申请'&&m.sjywmc == '存量房房源核验'){
                                   
                                    Vue.prototype.$bit.router.push('/list_clf?',{ywxh:m.ywdyxh})
                                }else if(m.llywmc.indexOf('房源发布')!=-1){
                                    if(window.baseConfig.versionType.indexOf('北海') != -1){
                                        let shareConfig = {config3: `请分享二维码给权利人授权`}
                                        Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_clf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}&type=middleman`);
                                    }else{
                                        Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:80033})
                                    }
                                }else if (m.llywmc.indexOf('经纪服务合同网签新')!=-1){
                                    let shareConfig ={ config3: `请分享二维码给委托方授权`}
                                    Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_clf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}&type=middleman`); 
                                    // lch 配置结束
                                }else if (m.llywmc.indexOf('房源委托')!=-1){
                                    Vue.prototype.$bit.router.push('/list_clf_zjwt?')
                                    // lch 配置结束
                                }else if (m.llywmc.indexOf('存量房买卖手工录')!=-1){
                                    Vue.prototype.$bit.router.push('/detail_sglr?',{ywxh:m.ywdyxh})
                                    // lch 配置结束
                                }else if (m.llywmc.indexOf('存量房') != -1) {
                                    if (grInfo.dwinfo.dwlb == '经纪企业') {
                                        if(window.baseConfig.versionType.indexOf('重庆') !== -1){
                                            Vue.prototype.$bit.router.push('/list_clf_zjfb',{ywxh:m.ywdyxh})
                                        }else{
                                            let shareConfig ={}
                                            if(m.sjywmc=='房屋租赁备案'){
                                                shareConfig = {
                                                    config3: `请分享二维码给出租方授权`
                                                }
                                            }else{
                                                shareConfig = {
                                                    config3: `请分享二维码给卖方授权`
                                                }
                                            }
                                            //Vue.prototype.$bit.shareCodeFn(shareConfig, '/validatecode_zjr_yd', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}`);
                                             Vue.prototype.$bit.shareCodeFn(shareConfig, '/list_clf', `tokenInfo=${Vue.prototype.$bit.storage.getItem('isToken')}&ywxh=${m.ywdyxh}&type=middleman`); 
                                        }
                                    } else {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_clf');
                                        console.log(m.hddyymxh)
                                        Vue.prototype.$bit.router.push(m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh, true);
                                    }
                                } else{
                                    Vue.prototype.$bit.router.push(
                                        m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh, true
                                    );
                                }
                            }else{
                                if(routerInterceptIgnoreFn(m.hddyymxh)){
                                                                    
                                }else if (Vue.prototype.$bit.isStaffFn({},m)=='是') {
                                    if (m.xtmc == '一体化') {
                                        m.hddyymxh = m.hddyymxh.replace('list', 'list_staff');
                                    }
                                }
                                Vue.prototype.$bit.router.push(
                                    m.hddyymxh.indexOf('~') == -1 ? m.hddyymxh : m.hddyymxh.indexOf("@@@") == -1 ? m.hddyymxh.split("~")[0] + m.ywdyxh : m.hddyymxh.split("@@@")[0].split("~")[0] + m.ywdyxh, true
                                );
                            }
                        }
                        else {
                            if (grInfo.dwinfo.dwlb == '银行') {
                                if(ywmcxh&&ywmcxh==7648){
                                    Vue.prototype.$confirm('请等待法定代表人或单位负责人审核通过.014MDX', [
                                        { text: '知道啦' }
                                    ])
                                }else{
                                    Vue.prototype.$confirm('请等待工作人员审核通过.014MDX', [
                                        { text: '知道啦' }
                                    ])
                                }
                            } else {
                                if(ywmcxh&&ywmcxh==7648){
                                    Vue.prototype.$confirm('请等待法定代表人审核通过.014MDX', [
                                        { text: '知道啦' }
                                    ])
                                }else{
                                    Vue.prototype.$confirm('请等待工作人员审核通过.014MDX', [
                                        { text: '知道啦' }
                                    ])
                                }
                            }
                        }
                    }
                })
            }
        })
        //把分组菜单和未分组菜单剥离
        let objmenu={
            menusGroup:[],
            menusNoGroup:[]
        }
        menu.forEach(v=>{
            if(v.fzmc!='未分组'){
                objmenu.menusGroup.push(v)
            }else{
                objmenu.menusNoGroup=v.children
            }
        })
        return objmenu
    }
}
//首页左上角 菜单归类
function menuGroup(menu){
    //盐城资金监管协议半路上车
    let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
    if (window.baseConfig.versionType.indexOf('盐城') != -1&&grInfo.dqdwlb === '开发企业'){
        let zjjgblsc={
            hdzsmc:'商品房资金监管协议(半路上车)',
            sjywmc:'商品房资金监管协议(半路上车)',
            hdmc:'申请',
            fn:()=>{
                Vue.prototype.$bit.router.push('/list_zjjg_blsc', true);
            },
            hdtb:'通用.png',
            hdczqllb:'准所有权'
        }
        menu.push(zjjgblsc)
    }
    let map = {}, resDest = [];//map为标杆对象（可以理解为归类工具）,resDest为处理后 最终满足需求的数据集合，resDest[i].data即为该大类下的数据
    for(let i = 0; i < menu.length; i++){
      let ai = menu[i];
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
//将未被分组的菜单罗列到更多中
function menuAddToMore(menu){
      let arrData=menuGroup(menu)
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
//自定义菜单添加进对应分组
function customMenuAddGroup(menu){
    let grInfo=JSON.parse(localStorage.getItem('_userinfo'))
    //目前首页自定义的菜单

    //交房即发证(全款)
    let jfjfz_qk={
        hdzsmc:dealCustomMenu('交房即发证(全款)'),
        sjywmc:'交房即发证(全款)',
        hdtb:window.baseConfig.versionType.indexOf('宝鸡') != -1?'宝鸡_交房即发证(全款).png':'交房即发证(全款).png',
        fn:()=>{
            if(window.baseConfig.versionType.indexOf('延安') != -1){
                Vue.prototype.$bit.router.push(`/list_xf_lpb?ywxh=15951&jfjfz=1&type=agent`);
            }else{
                if (Vue.prototype.$bit.isStaffFn() === '是') {
                    Vue.prototype.$bit.router.push(`/list_staff?ywxh=15951&jfjfz=1`);
                } else {
                    Vue.prototype.$bit.router.push(`/list_cqaz?ywxh=15951&jfjfz=1&type=agent`);
                }
            }
        },
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'jfjfz_qk'
    }
    //交房即发证(贷款)
    let jfjfz_dk={
        hdzsmc:dealCustomMenu('交房即发证(贷款)'),
        sjywmc:'交房即发证(贷款)',
        hdtb:window.baseConfig.versionType.indexOf('宝鸡') != -1?'宝鸡_交房即发证(贷款).png':'交房即发证(贷款).png',
        fn:()=>{
            if(window.baseConfig.versionType.indexOf('延安') != -1){
                Vue.prototype.$bit.router.push(`/list_xf_lpb?ywxh=17709&jfjfz=1&type=agent`);
            }else{
                if (Vue.prototype.$bit.isStaffFn() === '是') {
                    Vue.prototype.$bit.router.push(`/list_staff?ywxh=17709&jfjfz=1`);
                } else {
                    Vue.prototype.$bit.router.push(`/list_cqaz?ywxh=17709&jfjfz=1&type=agent`);
                }
            }
        },
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'jfjfz_dk'
    }
    //人工智能聊天入口
    let chatAI={
        hdzsmc:'智能聊天',
        sjywmc:'智能聊天',
        fn:()=>{
            Vue.prototype.$bit.router.push(`/ai_chat`);
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'chatAI'
    }
    //信息公示菜单
    let xxgs={
        hdzsmc:'信息公示',
        sjywmc:'信息公示',
        fn:()=>{
            Vue.prototype.$bit.router.push(`/noticeList?llywmc=信息公示`);
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'xxgs'
    }
    let bszn={
        hdzsmc:'办事指南',
        sjywmc:'办事指南',
        fn:()=>{
            Vue.prototype.$bit.router.push('/noticeList?llywmc=办事指南');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'xxbszngs'
    }
    let znkf={
        hdzsmc:'智能客服',
        sjywmc:'智能客服',
        fn:()=>{
            Vue.prototype.$bit.router.push('/noticeList?llywmc=智能客服');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'znkf'
    }
    let zlxz={
        hdzsmc:'资料下载',
        sjywmc:'资料下载',
        fn:()=>{
            Vue.prototype.$bit.router.push('/tableList?llywmc=资料下载');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'zlxz'
    }
    let qyzz={
        hdzsmc:'企业资质',
        sjywmc:'企业资质',
        fn:()=>{
            Vue.prototype.$bit.router.push('/noticeList?llywmc=企业资质');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'qyzz'
    }
    let qyxy={
        hdzsmc:'企业信用',
        sjywmc:'企业信用',
        fn:()=>{
            Vue.prototype.$bit.router.push('/noticeList?llywmc=企业信用');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'qyxy'
    }
    //延安老旧小区办证
    let ljxqbz={
        hdzsmc:'老旧小区办证',
        sjywmc:'老旧小区办证',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_xf_lpb?ywxh=15951&ywxlxh=18297');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'ljxqbz'
    }
    //延安住建现房
    let jysyzb={
        hdzsmc:'(交易所)预转本',
        sjywmc:'(交易所)预转本',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_xf_lpb?ywxh=15951&ywxlxh=18298');
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'jysyzb'
    }
    //延安涉企不动产登记
    let sqbdcdj={
        hdzsmc:'涉企不动产登记',
        sjywmc:'涉企不动产登记',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_staff?ywxh=15991');
        },
        hdtb:window.baseConfig.versionType.indexOf('宝鸡') != -1?'宝鸡_合同网签.png':'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'sqbdcdj'
    }
    //宝鸡-有房企业 涉企不动产转移
    let sqbdczy={
        hdzsmc:'涉企不动产转移',
        sjywmc:'涉企不动产转移',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_clf?ywxh=15991');
        },
        hdtb:window.baseConfig.versionType.indexOf('宝鸡') != -1?'宝鸡_合同网签.png':'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'sqbdczy'
    }
    //延安二手房转移登记及水电气(暖)联动过户
    let esfzydj={
        hdzsmc:'二手房转移及水电气(暖)联动过户',
        sjywmc:'二手房转移及水电气(暖)联动过户',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_staff?ywxh=15991');
        },
        hdtb:window.baseConfig.versionType.indexOf('宝鸡') != -1?'宝鸡_合同网签.png':'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'esfzydj'
    }
    //盐城公积金提取
    let ycgjjtq={
        hdzsmc:'公积金提取',
        sjywmc:'公积金提取',
        fn:()=>{
            window.location.href = 'https://weixin.ycgjj.yancheng.gov.cn/mobileApp/weixin/clound/myycfund.jsp';
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'ycgjjtq'
    }
    //铜陵土地出让金录入
    let tltdcrj={
        hdzsmc:'土地出让金录入',
        sjywmc:'土地出让金录入',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_tdcrj');
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'tltdcrj'
    }
    //连云港拆迁安置房
    let lygcqaz={
        hdzsmc:'拆迁安置房办证',
        sjywmc:'拆迁安置房办证',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_cqaz?ywxh=15951&ywxlxh=18297');
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'lygcqaz'
    }
    //铜陵法院判决
    let tlfypj={
        hdzsmc:'法院判决',
        sjywmc:'法院判决',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_clf?ywxh=15991&ywxlxh=18283')
        },
        hdtb:'法院判决.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'tlfypj'
    }
    //铜陵经公证继承转移登记
    let gzjc={
        hdzsmc:'经公证继承转移登记',
        sjywmc:'经公证继承转移登记',
        fn:()=>{
            Vue.prototype.$DialogTitle({path:'list',name:'jgzzydj'}).then(res=>{
                Vue.prototype.$bit.router.push(
                    '/list_clf?ywxh=15991&ywxlxh=92276',true
                );
            })
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'gzjc'
    }
    //铜陵其他登记
    let tlqtdj={
        hdzsmc:'其他登记',
        sjywmc:'其他登记',
        fn:()=>{
            Vue.prototype.$bit.router.push('/third_page/scbg')
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'tlqtdj'
    }
    //铜陵查解封入口
    let tlcjf={
        hdzsmc:'查/解封',
        sjywmc:'查/解封',
        fn:()=>{
            Vue.prototype.$bit.router.push('/third_page/scbg')
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'tlcjf'
    }
    //API测试
    let apitest={
        hdzsmc:'API测试',
        sjywmc:'API测试',
        fn:()=>{
            Vue.prototype.$bit.router.push('/apitest');
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'apitest'
    }
    //预售许可反馈
    let ysxkfk={
        hdzsmc:'预售许可反馈',
        sjywmc:'预售许可反馈',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_yslsjl');
        },
        hdtb:'通用.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'ysxkfk'
    }
    //邢台法院执行
    let xtfyzx={
        hdzsmc:'存量房转让(法院执行)',
        sjywmc:'存量房转让(法院执行)',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_clf?ywxh=15991&ywxlxh=17819')
        },
        hdtb:'法院判决.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'xtfyzx'
    }
    //邢台继承
    let xtjc={
        hdzsmc:'存量房转让(继承)',
        sjywmc:'存量房转让(继承)',
        fn:()=>{
            Vue.prototype.$bit.router.push('/list_clf?ywxh=15991&ywxlxh=18200')
        },
        hdtb:'合同网签.png',
        xtmc:'一体化',
        hdmc:'申请',
        ywdyxh:'xtjc'
    }
    let objArr=menu
    //如果没有以下这三个分组 创建分组 为了放自定义菜单

    let arr=[]
    objArr.forEach(v=>{
        arr.push(v.fzmc)
    })
    if(arr.indexOf('一件事一次办专栏')==-1){
        objArr.push({children:[],fzmc:'一件事一次办专栏',zssxh:0})
    }
    if(arr.indexOf('商品房业务办理')==-1){
        objArr.push({children:[],fzmc:'商品房业务办理',zssxh:0})
    }
    if(arr.indexOf('存量房业务办理')==-1){
        objArr.push({children:[],fzmc:'存量房业务办理',zssxh:9998})
    }
    if(arr.indexOf('其他业务办理')==-1){
        objArr.push({children:[],fzmc:'其他业务办理',zssxh:99998})
    }
    if(arr.indexOf('综合事项查询')==-1){
        objArr.push({children:[],fzmc:'综合事项查询',zssxh:99999})
    }
    let allArr=objArr
    if(allArr.length>0){
        allArr.forEach((v,i)=>{
            if(v.fzmc=='商品房业务办理'){
                if(window.baseConfig.versionType.indexOf('马鞍山') == -1 && window.baseConfig.versionType.indexOf('重庆') == -1 && window.baseConfig.versionType.indexOf('汉中') == -1 && window.baseConfig.versionType.indexOf('邢台') == -1 && window.baseConfig.versionType.indexOf('济源') == -1 &&window.baseConfig.versionType.indexOf('北海') == -1 &&window.baseConfig.versionType.indexOf('息县') == -1){
                    if(window.baseConfig.versionType.indexOf('盐城') != -1){
                        if(grInfo.dqdwlb=='有房家庭'||grInfo.dqdwlb=='经纪企业'||grInfo.dqdwlb=='资规局'){
                            menu[i].children.push(jfjfz_qk)
                            menu[i].children.push(jfjfz_dk)
                        }
                    }
                    else if(window.baseConfig.versionType.indexOf('延安') != -1){
                        if(grInfo.dqdwlb=='资规局'||grInfo.dqdwlb=='开发企业'){
                            menu[i].children.push(jfjfz_qk)
                            menu[i].children.push(jfjfz_dk)
                        }
                    }
                    else{
                        if(grInfo.dqdwlb=='有房家庭'||grInfo.dqdwlb=='经纪企业'||grInfo.dqdwlb=='资规局'||grInfo.dqdwlb=='有房单位'||grInfo.dqdwlb=='开发企业'){
                            menu[i].children.push(jfjfz_qk)
                            menu[i].children.push(jfjfz_dk)
                        }
                    }
                }
                if((window.baseConfig.versionType.indexOf('铜陵') != -1||window.baseConfig.versionType.indexOf('连云港') != -1)&&grInfo.dqdwlb=='有房家庭'){
                    menu[i].children.push(lygcqaz)
                }
                if(window.baseConfig.versionType.indexOf('延安') != -1&&grInfo.dqdwlb=='资规局'){
                    menu[i].children.push(ljxqbz)
                }
                if(window.baseConfig.versionType.indexOf('延安') != -1&&(grInfo.dqdwlb.indexOf('住建')!=-1||grInfo.dqdwlb=='资规局')){
                    if(window.baseConfig.lb.indexOf('测试') != -1){
                        if(grInfo.dqdwlb.indexOf('住建')!=-1||grInfo.dqdwlb=='资规局'){
                            menu[i].children.push(jysyzb)
                        }
                    }else{
                        if(grInfo.dqdwlb=='资规局'){
                            menu[i].children.push(jysyzb)
                        }
                    }
                }
            }
            else if(v.fzmc.indexOf('一件事')!=-1){
                if(window.baseConfig.versionType.indexOf('延安') != -1||window.baseConfig.versionType.indexOf('宝鸡') != -1){
                    if(grInfo.dqdwlb=='资规局'){
                        menu[i].children.push(sqbdcdj)
                        menu[i].children.push(esfzydj)
                        menu[i].children.push(jfjfz_qk)
                        menu[i].children.push(jfjfz_dk)
                    }
                }
            }
            else if(v.fzmc=='存量房业务办理'){
                if(window.baseConfig.versionType.indexOf('铜陵') != -1&&(grInfo.dqdwlb=='有房家庭'||grInfo.dqdwlb=='有房单位')){
                    menu[i].children.push(tlfypj)
                    menu[i].children.push(gzjc)
                }
                if(window.baseConfig.versionType.indexOf('宝鸡') != -1&&grInfo.dqdwlb=='有房单位'){
                    menu[i].children.push(sqbdczy)
                }
                // if(window.baseConfig.versionType.indexOf('邢台') != -1&&(grInfo.dqdwlb=='有房家庭'||grInfo.dqdwlb=='有房单位')){
                //     menu[i].children.push(xtfyzx)
                //     menu[i].children.push(xtjc)
                // }
            }
            else if(v.fzmc=='预售许可业务办理'){
                if((grInfo.dqdwlb == '开发企业'||(grInfo.dqdwlb == '住建/房管'&&window.baseConfig.versionType.indexOf('邢台') != -1)) && window.baseConfig.versionType.indexOf('重庆') == -1 && window.baseConfig.versionType.indexOf('府谷') == -1){
                    menu[i].children.push(ysxkfk)
                }
            }
            else if(v.fzmc=='综合事项查询'){
                // menu[i].children.push(grbjcx)
                                //苏服办
                let ua = navigator.userAgent
                if(window.baseConfig.versionType.indexOf('盐城') != -1 &&ua.indexOf('hanweb') == -1&& Vue.prototype.$bit.deviceType == 'Mobile' && grInfo.dqdwlb === '有房家庭'){
                    menu[i].children.push(ycgjjtq)
                }
                if(window.baseConfig.versionType.indexOf('铜陵')!=-1&&Vue.prototype.$bit.isStaffFn()=='是'){
                    menu[i].children.push(tltdcrj)
                }
                if(grInfo.zjhm=='511022198203255536'||grInfo.zjhm=='510311199505042334'||grInfo.zjhm=='513021198907262174'){
                    menu[i].children.push(apitest)
                }
                //信息公示等添加
                if(window.baseConfig.versionType.indexOf('铜陵')==-1){
                    menu[i].children.push(xxgs)
                    menu[i].children.push(bszn)
                    menu[i].children.push(znkf)
                    menu[i].children.push(zlxz)
                }else{
                    menu[i].children.push(bszn)
                }
                // if(grInfo.dqdwlb != '有房家庭'){
                //     menu[i].children.push(qyzz)
                //     menu[i].children.push(qyxy)
                // }
                if(window.baseConfig.versionType.indexOf('体验') != -1){
                    menu[i].children.push(chatAI)
                }
                if(window.baseConfig.versionType.indexOf('邢台') != -1&&window.baseConfig.lb.indexOf('测试') != -1){
                    menu[i].children.push(chatAI)
                }
            }
            else if(v.fzmc=='其他业务办理'){
                if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
                    menu[i].children.push(tlqtdj)
                    if(grInfo.dqdwlb.indexOf('法院') !=-1){
                        menu[i].children.push(tlcjf)
                    }
                }
            }
        })
    }
    //移除分组中 为空的children
    let spliceArr=[]
    menu.forEach((v,i)=>{
        if(v.children.length>0){
            spliceArr.push(v)
        }
    })
    menu=spliceArr
    menu=menusArraySort(menu,'zssxh')
    return menu
}
//处理自定义菜单添加逻辑
function dealCustomMenu(name){
    if(name=='交房即发证(全款)'){
        if(window.baseConfig.versionType.indexOf('铜陵') != -1){
            name='新购商品房办证(已预告)'
            return name
        }
        else if(window.baseConfig.versionType.indexOf('盐城') != -1){
            name='商品房办证(转移登记)'
            return name
        }
        else{
            return name
        }
    }else if(name=='交房即发证(贷款)'){
        if(window.baseConfig.versionType.indexOf('铜陵') != -1){
            name='预购商品房预告预抵转商品房所有权抵押权登记'
            return name
        }
        else if(window.baseConfig.versionType.indexOf('盐城') != -1){
            name='商品房办证(转移+抵押)'
            return name
        }
        else{
            return name
        }
    }
}
//数组排序
function menusArraySort(array,key){
    return array.sort((a,b)=>{
        var x=a[key]
        var y=b[key]
        return ((x<y)?-1:((x>y)?1:0))
      })
}
//菜单展示自动补全白色背景
function menuAddBlackBg(menu){
    let data={
        fn:()=>{}
    }
    let showArr=menu
    showArr.forEach((v,k)=>{
        if(document.body.clientWidth>960){
            if(v.children.length>0){
                let num=(v.children.length)%4
                if(num!=0){
                    let len=4-(v.data.length)%4
                    if(len>0){
                        for(let i=0;i<len;i++){
                            menu[k].children.push(data)
                        }
                    }
                }
            }
        }else{
            if(v.children.length>0){
                let len=(v.children.length)%2
                if(len>0){
                    for(let i=0;i<len;i++){
                        menu[k].children.push(data)
                    }
                }
            }
        }
    })
    return menu
}
export{
    menuAddClickFn,menuAddToMore,customMenuAddGroup,menuAddBlackBg
}