export default [{
    path: '/index',
    name: 'index',
    component: () =>window.baseConfig.versionType.indexOf( '连云港' ) != -1?import('../pages/home/home_lyg'):window.baseConfig.versionType.indexOf( '盐城' ) != -1||window.baseConfig.versionType.indexOf( '延安' ) != -1||window.baseConfig.versionType.indexOf( '邢台' ) != -1||window.baseConfig.versionType.indexOf( '北海' ) != -1||window.baseConfig.versionType.indexOf( '宝鸡' ) != -1||window.baseConfig.versionType.indexOf( '济源' ) != -1||window.baseConfig.versionType.indexOf( '体验' ) != -1||window.baseConfig.versionType.indexOf( '息县' ) != -1||window.baseConfig.versionType.indexOf( '府谷' ) != -1||window.baseConfig.versionType.indexOf( '重庆' ) != -1||window.baseConfig.versionType.indexOf( '铜陵' ) != -1||(window.baseConfig.versionType.indexOf( '汉中' ) != -1&&window.baseConfig.lb.indexOf( '测试' ) != -1)?import('../pages/home/new_index'):import('../pages/home/home'),
    // meta: {
    //     keepAlive: true
    // }
},
//最新版首页
{
    path: '/new_index',
    name: 'new_index',
    component: () => import('../pages/home/new_index'), 
    // meta: {
    //     keepAlive: true
    // }
},
{
    path: '/filecard',
    name: 'filecard',
    component: () => import('../pages/home/filecard'), 
},
{
    path: '/help/list',
    name: 'helplist',
    component: () => import('../pages/home/help'), 
},
{
    path: '/adi_manage',
    name: 'adi_manage',
    component: () => import('../pages/home/adi_manage'), 
},
{
    path: '/help/img',
    name: 'helpimg',
    component: () => import('../pages/home/helpimg'), 
},
{
    path: '/qianming',
    name: 'qianming',
    component: () => import('../components/qianming/index'), 
},
//签章
{
    path: '/qzsign',
    name: 'qzsign',
    component: () => import('../pages/qzsign/index'), 
},
//跳转外部签字框
{
    path: '/qianziiframe',
    name: 'qianziiframe',
    component: () => import('../pages/qzsign/qianziiframe'), 
},

//测试北京ca公司签字
//跳转外部签字框
{
    path: '/qianzitest',
    name: 'qianzitest',
    component: () => import('../pages/qzsign/qianzitest'), 
},
//资源管理
{
    path: '/resource/identify',
    name: 'identify',
    component: () => import('../pages/resource/identify'), 
},
{
    path: '/resource/relation',
    name: 'relation',
    component: () => import('../pages/resource/relation'), 
},
{
    path: '/resource/server',
    name: 'server',
    component: () => import('../pages/resource/server'), 
},
{
    path: '/resourcelist',
    name: 'list',
    component: () => import('../pages/resource/list'), 
},
{
    path: '/apitest',
    name: 'apiname',
    component: () => import('../pages/home/apitest'), 
},
{
    path: '/previewimg',
    name: 'previewimg',
    component: () => import('../pages/test/previewimg'), 
},
    //region 问与答
    {
    path: '/solveWord',
    name: 'solveWord',
    component: () => import('../pages/solveWord/index'), 
    },
    {
        path: '/wyd_yh_list',
        name: 'wyd_yh_list',
        component: () => import('@/pages/solveWord/wyd_yh_list'),
    },
    {
        path: '/wyd_yh_add',
        name: 'wyd_yh_add',
        component: () => import('@/pages/solveWord/wyd_yh_add'),
    },
    {
        path: '/wyd_yh_pl',
        name: 'wyd_yh_pl',
        component: () => import('@/pages/solveWord/wyd_yh_pl'),
    },
    {
        path: '/wyd_gly_list',
        name: 'wyd_gly_list',
        component: () => import('@/pages/solveWord/wyd_gly_list'),
    },
    {
        path: '/wyd_gly_jd',
        name: 'wyd_gly_jd',
        component: () => import('@/pages/solveWord/wyd_gly_jd'),
    },
    //资金监管协议
    {
        path: '/zjjg',
        name: 'zjjg',
        component: () => import('@/pages/zjjg/index'),
    },
		//建账户
		{
		    path: '/zjjg_create',
		    name: 'zjjg_create',
		    component: () => import('@/pages/zjjg/create'),
		},
		//收款
		{
		    path: '/zjjg_collect',
		    name: 'zjjg_collect',
		    component: () => import('@/pages/zjjg/collect'),
		},
		//付款
		{
		    path: '/zjjg_pay',
		    name: 'zjjg_pay',
		    component: () => import('@/pages/zjjg/pay'),
		},
		//平衡
		{
		    path: '/zjjg_balance',
		    name: 'zjjg_balance',
		    component: () => import('@/pages/zjjg/balance'),
		},
        //付款节点审核
		{
		    path: '/zjjg_audit',
		    name: 'zjjg_audit',
		    component: () => import('@/pages/zjjg/audit'),
		},
    //endregion
    // 新增动态页签管理页面路由
    {
        path: '/dtyq/ym',
        name: 'ym',
        component: () => import('@/pages/dtyq/ym'),
    },
    {
        path: '/dtyq/yq',
        name: 'dtyq/yq',
        component: () => import('@/pages/dtyq/yq'),
    },
    {
        path: '/dtyq/ziduan',
        name: 'dtyq/ziduan',
        component: () => import('@/pages/dtyq/ziDuan')
    },
    {
        path: '/dtyq/fzxx',
        name: 'dtyq/fzxx',
        component: () => import('@/pages/dtyq/fzxx')
    },
    //印章管理员获取待签章列表
    {
        path:'/hqqzywlb',
        name:'hqqzywlb',
        component:()=>import('@/pages/qzsign/qzgl')
    },
    {
        path:'/detail_qf_qz',
        name:'detail_qf_qz',
        component:()=>import('@/pages/qzsign/detail_qf_qz')
    },
    //铜陵登记官隐私保护
    {
        path:'/tlys',
        name:'tlys',
        component:()=>import('@/pages/websocket/tlys')
    },
    //办事指南
    {
        path:'/third_page/bszn',
        name:'bszn',
        component:()=>import('@/pages/thirdPage/bszn')
    },
    //智能客服
    {
        path:'/third_page/znkf',
        name:'znkf',
        component:()=>import('@/pages/thirdPage/znkf')
    },
    //企业资质发布
    {
        path:'/third_page/zzfblist',
        name:'zzfblist',
        component:()=>import('@/pages/thirdPage/yc/zzfblist')
    },
    //企业信用发布
    {
        path:'/third_page/xyfblist',
        name:'xyfblist',
        component:()=>import('@/pages/thirdPage/yc/xyfblist')
    },
    //铜陵-不动产登记可视化查询
    {
        path:'/third_page/bdckshcx',
        name:'bdckshcx',
        component:()=>import('@/pages/thirdPage/tl/bdckshcx')
    },
    //铜陵-出证步骤不动产电子证照查询
    {
        path:'/third_page/tldzqzh',
        name:'tldzqzh',
        component:()=>import('@/pages/thirdPage/tl/tldzqzh')
    },
    //新版办件查询
    {
        path:'/new_list_history',
        name:'new_list_history',
        component:()=>import('@/pages/list/new_list_history')
    },
    //跳转第三方页面-html内容行啥
    {
        path:'/go_page_html',
        name:'go_page_html',
        component:()=>import('@/pages/pay/go_page_html')
    },
    {
        path:'/tlbdccx',
        name:'tlbdccx',
        component:()=>import('@/pages/bdcselect/tlbdccx')
    },
    //chart报表
    {
        path:'/charts_mdx',
        name:'charts_mdx',
        component:()=>import('@/pages/charts_mdx/index')
    }

]