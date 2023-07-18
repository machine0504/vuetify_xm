export default [{
  //个人中心
  path: '/user',
  name: 'user',
  component: () => window.baseConfig.versionType.indexOf( '重庆' ) != -1||window.baseConfig.versionType.indexOf( '合浦' ) != -1||window.baseConfig.versionType.indexOf( '宁晋' ) != -1||window.baseConfig.versionType.indexOf( '盐城' ) != -1||window.baseConfig.versionType.indexOf( '延安' ) != -1||window.baseConfig.versionType.indexOf( '邢台' ) != -1||window.baseConfig.versionType.indexOf( '北海' ) != -1||window.baseConfig.versionType.indexOf( '宝鸡' ) != -1||window.baseConfig.versionType.indexOf( '济源' ) != -1||window.baseConfig.versionType.indexOf( '体验' ) != -1||window.baseConfig.versionType.indexOf( '息县' ) != -1||window.baseConfig.versionType.indexOf( '府谷' ) != -1||window.baseConfig.versionType.indexOf( '铜陵' ) != -1||(window.baseConfig.versionType.indexOf( '汉中' ) != -1&&window.baseConfig.lb.indexOf( '测试' ) != -1)?import('../pages/user/index_cq'):import('../pages/user/index')
},
{
  path: '/user/resetpassword',
  name: 'resetpassword',
  component: () => import('../pages/user/password/resetpassword'),
},
{
  path: '/user/resetmobile',
  name: 'resetmobile',
  component: () => import('../pages/user/mobile/resetmobile')
},
{
  path: '/user/resetmobile/idcard',
  name: 'resetmobileidcard',
  component: () => import('../pages/user/mobile/idcard')
},
{
  path: '/user/resetmobile/mobile',
  name: 'resetmobilemobile',
  component: () => import('../pages/user/mobile/mobile')
},{
  path: '/user/visitmember',
  name: 'visitmember',
  component: () => import('../pages/user/visitmember/index')
}, {
  path: '/user/joinunit',
  name: 'joinunit',
  component: () => import('../pages/user/joinunit/index')
}, {
  path: '/user/myhome',
  name: 'myhome',
  component: () => import('../pages/user/myhome/index')
}, {
  path: '/user/tranfer',
  name: 'tranfer',
  component: () => import('../pages/user/tranfer/index')
}, {
  path: '/user/myhouses',
  name: 'myhouses',
  component: () => import('../pages/user/tranfer/myhouses'),
  // meta:{
  //   keepAlive: true,
	// 	auth: true
  // }
}, 
{
  path: '/user/housedetailesu',
  name: 'addhouse',
  component: () => import('../pages/user/tranfer/housedetailesu')
},
{
  path: '/user/entry',
  name: 'addhouse',
  component: () => import('../pages/user/tranfer/addhouse')
},{
  path: '/user/myunit',
  name: 'myunit',
  component: () => import('../pages/user/myunit/index'),
  // meta: {
  //   keepAlive: true
  // }
},
//批量授权
{
  path: '/user/myunit/plsq',
  name: 'plsq',
  component: () => import('../pages/user/myunit/plsq/index')
},
//全部授权
{
  path: '/user/myunit/allplsq',
  name: 'allplsq',
  component: () => import('../pages/user/myunit/allplsq/index')
},
//子单位批量授权
{
  path: '/user/myunit/zdwplsq',
  name: 'zdwplsq',
  component: () => import('../pages/user/myunit/zdwplsq/index')
},
//子单位全部授权
{
  path: '/user/myunit/zdwallplsq',
  name: 'zdwallplsq',
  component: () => import('../pages/user/myunit/zdwallplsq/index')
},
{
  path: '/user/childunit',
  name: 'childunit',
  component: () => import('../pages/user/childunit/index')
},{
  path: '/user/menu',
  name: 'menu',
  component: () => import('../pages/user/menu/index')
},{
  path: '/user/selectmenu',
  name: 'selectmenu',
  component: () => import('../pages/user/menu/selectmenu')
},{
  path: '/user/editmenu',
  name: 'editmenu',
  component: () => import('../pages/user/menu/editmenu')
},{
  path: '/user/myunit/wcndata',
  name: 'wcn',
  component: () => import('../pages/user/myunit/wcndata')
},{
  path: '/user/myunit/selectyj',
  name: 'selectyj',
  component: () => import('../pages/user/myunit/selectyj')
},
{
  path: '/user/myunit/removeuser',
  name: 'removeuser',
  component: () => import('../pages/user/myunit/removeuser')
},{
  path: '/user/myaddress',
  name: 'myaddress',
  component: () => import('../pages/user/myaddress/index')
},{
  path: '/user/myunit/treeview',
  name: 'treeview',
  component: () => import('../pages/user/myunit/treeview/index')
},{
  path: '/user/swtichuser',
  name: 'swtichuser',
  component: () => import('../pages/user/swtichuser/index')
},{
  path: '/user/setting',
  name: 'setting',
  component: () => import('../pages/user/setting/index')
},{
  path: '/user/express',
  name: 'express',
  component: () => import('../pages/user/express/index')
},{
  path: '/user/swtichroles',
  name: 'swtichroles',
  component: () => import('../pages/user/swtichroles/index')
},{
  path: '/user/myinfo',
  name: 'myinfo',
  component: () => import('../pages/user/myinfo/index')
},
// {
//   path: '/test/array',
//   name: 'array',
//   component: () => import('../pages/test/array')
// },
//未成年人有房无房查询
{
  path: '/user/wcnselect',
  name: 'wcnselect',
  component: () => import('../pages/user/tranfer/wcnselect')
},
//有房无房查询
{
  path: '/user/yfwfcx',
  name: 'yfwfcx',
  component: () => import('../pages/user/tranfer/yfwfcx')
},
//更改法人
{
  path: '/editfr',
  name: 'editfr',
  component: () => import('../pages/editfr/index')
},
//不动产证书查询
{
  path: '/bdcselect',
  name: 'bdcselect',
  component: () => import('../pages/bdcselect/index')
},
//重庆人脸识别
{
  path: '/faceiframe',
  name: 'faceiframe',
  component: () => import('../pages/qzsign/faceiframe')
},
//重庆人脸识别
{
  path: '/qc_face',
  name: 'qc_face',
  component: () => import('../pages/qzsign/qc_face')
},
//期房买卖合同注销退款
{
  path:'/refund',
  name:'refund',
  component: () => import('../pages/pay/refund')
},
//挂载单位
{
  path:'/user/gzunit',
  name:'gzunit',
  component: () => import('../pages/user/myunit/gzunit')
},
//解除挂载
{
  path:'/user/jcgzunit',
  name:'jcgzunit',
  component: () => import('../pages/user/myunit/jcgzunit')
},
//发起单位限制
{
  path:'/fz/dw_limit',
  name:'dw_limit',
  component: () => import('../pages/limit/dw_index')
},
//解除单位限制
{
  path:'/js/dw_limit',
  name:'dw_limit_js',
  component: () => import('../pages/limit/dw_index_js')
},
//发起个人限制
{
  path:'/fz/gr_limit',
  name:'gr_limit',
  component: () => import('../pages/limit/gr_index')
},
//解除个人限制
{
  path:'/js/gr_limit',
  name:'gr_limit_js',
  component: () => import('../pages/limit/gr_index_js')
},
//限制详情
{
  path:'/limit_detail',
  name:'limit_detail',
  component: () => import('../pages/limit/limit_detail')
},
//发起限制
{
  path:'/xz_limit',
  name:'xz_limit',
  component: () => import('../pages/limit/xz_limit')
},
//解除限制
{
  path:'/js_limit',
  name:'js_limit',
  component: () => import('../pages/limit/js_limit')
},
//上传头像
{
  path:'/user/headimg',
  name:'headimg',
  component: () => import('../pages/user/myunit/headimg')
},
//上传企业logo
{
  path:'/user/companylogo',
  name:'companylogo',
  component: () => import('../pages/user/myunit/companylogo')
},
//人员信息
{
  path:'/user/personinfo',
  name:'personinfo',
  component: () => import('../pages/user/personinfo/index')
},
//微信-人脸识别
{
  path:'/wx/face',
  name:'wx_face',
  component: () => import('../pages/wx/face')
},
//微信-获取人脸识别结果
{
  path:'/wx/result',
  name:'wx_result',
  component: () => import('../pages/wx/result')
},
]
