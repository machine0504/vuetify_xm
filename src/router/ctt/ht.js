export default [
    {
        path: 'ht/xf',
        name: 'ctt-xfht',
        component: () => import('@/pages/ctt/ht/xf'),
        meta:{ title: '商品房买卖合同',cttBar: true}
    },
	{
	    path: 'ht/xfmb',
	    name: 'ctt-xfhtmb',
	    component: () => import('@/pages/ctt/ht/xf'),
	    meta:{ title: '商品房买卖合同模板',cttBar: true}
	},
    {
        path: 'ht/qf',
        name: 'ctt-qfht',
        component: () => import('@/pages/ctt/ht/qf'),
        meta:{ title: '商品房买卖合同(预售)',cttBar: true}
    },
	{
	    path: 'ht/qfmb',
	    name: 'ctt-qfhtmb',
	    component: () => import('@/pages/ctt/ht/qf'),
	    meta:{ title: '商品房买卖合同模板(预售)',cttBar: true}
	},
    {
        path: 'ht/preview',
        name: 'ctt-ht-preview',
        component: () => import('@/pages/ctt/ht/preview'),
        meta:{ title: '合同预览',cttBar: true}
    },
    {
        path: 'ht/clfzxjy',
        name: 'ctt-ht-clfzxjy',
        component: () => import('@/pages/ctt/ht/clfwqzxjy'),
        meta:{ title: '存量房买卖合同',cttBar: true}
    },
    {
        path: 'ht/zl',
        name: 'ctt-ht-zl',
        component: () => import('@/pages/ctt/ht/zl'),
        meta:{ title: '租赁合同',cttBar: true}
    },
    {
        path: 'ht/dyjk',
        name: 'ctt-ht-dyjk',
        component: () => import('@/pages/ctt/ht/dyjk'),
        meta:{ title: '抵押借款合同',cttBar: true}
    },
    {
        path: 'ht/dydb',
        name: 'ctt-ht-dydb',
        component: () => import('@/pages/ctt/ht/dydb'),
        meta:{ title: '抵押担保合同',cttBar: true}
    },
    {
        path: 'ht/mmjj',
        name: 'ctt-ht-clfjjht',
        component: () => import('@/pages/ctt/ht/clfwqjjht'),
        meta:{ title: '存量房网签居间合同',cttBar: true}
    },
    // {
    //     path: 'ht/editTemplate',
    //     name: 'ctt-ht-template-edit',
    //     component: () => import('@/pages/ctt/ht/custom-template/AdminTemplateEditOnePage'),
    //     meta:{ title: '合同模版编辑',cttBar: true}
    // },
    // {
    //     path: 'ht/editContract',
    //     name: 'ctt-ht-contract-edit',
    //     component: () => import('@/pages/ctt/ht/custom-template/ContractEditOnePage'),
    //     meta:{ title: '合同编辑',cttBar: true}
    // },
    {
        path: 'ht/clfmm',
        name: 'ctt-ht-clfmm',
        component: () => import('@/pages/ctt/ht/lygclf'),
        meta:{ title: '存量房买卖合同',cttBar: true}
    },
    {
        path: 'ht/tlbdcmm',
        name: 'ctt-ht-tlbdcmm',
        component: () => import('@/pages/ctt/ht/tlbdcmm'),
        meta:{ title: '存量房买卖合同',cttBar: true}
    },
    {
        path: 'ht/editTemplate',
        name: 'ctt-ht-template',
        component: () => import('@/pages/ctt/ht/edit-template'),
        meta:{ title: '文档详情',cttBar: true}
    },
    {
        path: 'ht/editContract',
        name: 'ctt-ht-contract',
        component: () => import('@/pages/ctt/ht/edit-contract/index1'),
        meta:{ title: '文档填写',cttBar: true}
    },
]
