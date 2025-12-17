import Vue from 'vue'
export default [
    // {
    //     path: '/login',
    //     name: 'login',
    //     component: () => import('../pages/login/login'),
    // },
    {
        path: '/login',
        name: 'new_login',
        component: () => (window.baseConfig.versionType.indexOf( '铜陵' ) != -1&&window.baseConfig.lb.indexOf( '测试' ) == -1&&Vue.prototype.$bit.deviceType == 'PC')?import('../pages/login/tl_login'):(window.baseConfig.versionType.indexOf( '汉中' ) != -1&&Vue.prototype.$bit.deviceType == 'PC')?import('../pages/login/hz_login'):window.baseConfig.versionType.indexOf( '延安' ) != -1?import('../pages/login/yanan_login'):import('../pages/login/new_login'),
    },
    {
        path:'/ad_login',
        name:'ad_login',
        component: () => import('../pages/login/ad_login'), 
    },
    //AITT账号登录 解决重庆需要验证码问题
    {
        path:'/aitt_login',
        name:'aitt_login',
        component: () => import('../pages/login/aitt_login'), 
    },
    //铜陵正式验证码登录
    {
        path: '/tl_yzm_login',
        name: 'tl_yzm_login',
        component: () => import('../pages/login/tl_yzm_login'),
    },
    //铜陵登录界面
    {
        path: '/tl_login',
        name: 'tl_login',
        component: () => import('../pages/login/new_login'),
    },
    {
        path: '/facelogin',
        name: 'new_facelogin',
        component: () => import('../pages/login/new_facelogin'),
    },
    {
		path: '/govlogin',
		name: 'govlogin',
		component: () => import('@/pages/thirdLogin/third-login-gov-pc')
	},
    {
		path: '/dfqgovlogin',
		name: 'dfqgovlogin',
		component: () => import('@/pages/thirdLogin/third-login-gov-dfq')
	},
    {
        path: '/govlogintuser',
        name: 'user',
        component: () => import('@/pages/thirdLogin/suxiaodeng/user.vue'),
     },
    {
		path: '/govlogintext',
		name: 'govlogintext',
		component: () => import('@/pages/thirdLogin/third-login-sxd'),
        children:[
             {
                path: '/govlogintext/text',
                name: 'text',
                component: () => import('@/pages/thirdLogin/suxiaodeng/texttable.vue'),
             },
             {
                path: '/govlogintext/textcontent',
                name: 'textcontent',
                component: () => import('@/pages/thirdLogin/suxiaodeng/textcontent.vue'),
             },
             {
                path: '/govlogintext/pdfLoad',
                name: 'pdfLoad',
                component: () => import('@/pages/thirdLogin/suxiaodeng/pdfLoad.vue'),
             },
             {
                path: '/govlogintext/yuyue',
                name: 'yuyue',
                component: () => import('@/pages/thirdLogin/suxiaodeng/yuyue.vue'),
             },
             {
                path: '/govlogintext/scdj',
                name: 'scdj',
                component: () => import('@/pages/thirdLogin/suxiaodeng/scdj.vue'),
             },
            
        ]
	},
    //忘记密码
    // {
    //     path: '/forgetPassworld',
    //     name: 'forgetPassworld',
    //     component: () => import('../pages/login/forgetPassworld')
    // }, 
    {
        path: '/forgetPassworld',
        name: 'forgetPassworld',
        component: () => import('../pages/login/new_fpas')
    }, 
    //验证码登录
    // {
    //     path: '/checking',
    //     name: 'checking',
    //     component: () => import('../pages/login/checking')
    // },
    {
        path: '/checking',
        name: 'checking',
        component: () =>(window.baseConfig.versionType.indexOf( '北海' ) != -1&&window.baseConfig.lb.indexOf( '测试' ) != -1?import('../pages/login/new_yzm_img'):import('../pages/login/new_yzm')) 
    },{
        path: '/xxuploads',
        name: 'xxuploads',
        component: () => import('../pages/xxuploads/index')
    },{
        path: '/staff/qianzi',
        name: 'qianzi',
        component: () => import('../pages/staff/components/qianzi')
    },{
        path: '/websocket',
        name: 'websocket',
        component: () => import('../pages/websocket/index'),
        meta: {
            keepAlive: true
        }
    },{
        path: '/cardOCR',
        name: 'cardOCR',
        component: () => import('../pages/websocket/cardOCR')
    },{
        path: '/websocket/pdfview',
        name: 'webpdfview',
        component: () => import('../pages/websocket/pdfview')
    }
]
