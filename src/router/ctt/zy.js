export default [
	//宗地
    {
    	path: 'ziyuan/zd/change/list/sq',
    	name: 'ctt-ziyuan-zd-change-list-sq',
    	component: () => import('@/pages/ctt/ziyuan/zd/change/list'),
    	meta:{ title: '宗地变更申请',cttBar: true}
    },
	{
		path: 'ziyuan/zd/change/list/sh',
		name: 'ctt-ziyuan-zd-change-list-sh',
		component: () => import('@/pages/ctt/ziyuan/zd/change/list'),
		meta:{ title: '宗地变更审核',cttBar: true}
	},
    {
    	path: 'ziyuan/zd/change/detail',
    	name: 'ctt-ziyuan-zd-change-detail',
    	component: () => import('@/pages/ctt/ziyuan/zd/change/detail'),
    	meta:{ title: '宗地详情',cttBar: true}
    },
	{
		path: 'ziyuan/zd/change/detail/bg',
		name: 'ctt-ziyuan-zd-change-detail-bg',
		component: () => import('@/pages/ctt/ziyuan/zd/change/detail'),
		meta:{ title: '宗地变更详情',cttBar: true}
	},
	{
		path: 'ziyuan/zdxj/sq',
		name: 'ctt-ziyuan-zd-xj-sq-list',
		component: () => import('@/pages/ctt/ziyuan/zd/xj/list'),
		meta:{ title: '宗地新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/zdxj/sh',
		name: 'ctt-ziyuan-zd-xj-sh-list',
		component: () => import('@/pages/ctt/ziyuan/zd/xj/list'),
		meta:{ title: '宗地新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/zd/detail',
		name: 'ctt-ziyuan-zd-xj-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/xj/detail'),
		meta:{ title: '宗地详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/xj/detail',
		name: 'ctt-ziyuan-zd-xj-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/xj/detail'),
		meta:{ title: '宗地新建详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/zx/list/sq',
		name: 'ctt-ziyuan-zd-zx-list-sq',
		component: () => import('@/pages/ctt/ziyuan/zd/zx/list'),
		meta:{ title: '宗地注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/zd/zx/list/sh',
		name: 'ctt-ziyuan-zd-zx-list-sh',
		component: () => import('@/pages/ctt/ziyuan/zd/zx/list'),
		meta:{ title: '宗地注销审核',cttBar: true}
	},
	{
		path: 'ziyuan/zd/zx/detail',
		name: 'ctt-ziyuan-zd-zx-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/zx/detail'),
		meta:{ title: '宗地详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/zx/detail/zx',
		name: 'ctt-ziyuan-zd-zx-detail-zx',
		component: () => import('@/pages/ctt/ziyuan/zd/zx/detail'),
		meta:{ title: '宗地注销详情',cttBar: true}
	},
	{
		path: 'ziyuan/zdhb/sq',
		name: 'ctt-ziyuan-zd-hb-sq-list',
		component: () => import('@/pages/ctt/ziyuan/zd/hb/list'),
		meta:{ title: '宗地合并申请',cttBar: true}
	},
	{
		path: 'ziyuan/zdhb/sh',
		name: 'ctt-ziyuan-zd-hb-sh-list',
		component: () => import('@/pages/ctt/ziyuan/zd/hb/list'),
		meta:{ title: '宗地合并审核',cttBar: true}
	},
	{
		path: 'ziyuan/zd/h/detail',
		name: 'ctt-ziyuan-zd-hb-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/hb/detail'),
		meta:{ title: '宗地详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/hb/detail',
		name: 'ctt-ziyuan-zd-hb-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/hb/detail'),
		meta:{ title: '宗地合并详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/hb/merge',
		name: 'ctt-ziyuan-zd-hb-merge',
		component: () => import('@/pages/ctt/ziyuan/zd/hb/merge'),
		meta:{ title: '宗地合并详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/split/list/sq',
		name: 'ctt-ziyuan-zd-split-list-sq',
		component: () => import('@/pages/ctt/ziyuan/zd/split/list'),
		meta:{ title: '宗地拆分申请',cttBar: true}
	},
	{
		path: 'ziyuan/zd/split/list/sh',
		name: 'ctt-ziyuan-zd-split-list-sh',
		component: () => import('@/pages/ctt/ziyuan/zd/split/list'),
		meta:{ title: '宗地拆分审核',cttBar: true}
	},
	{
		path: 'ziyuan/zd/split/detail',
		name: 'ctt-ziyuan-zd-split-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/split/detail'),
		meta:{ title: '宗地详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/split/split',
		name: 'ctt-ziyuan-zd-split-split',
		component: () => import('@/pages/ctt/ziyuan/zd/split/split'),
		meta:{ title: '宗地拆分详情',cttBar: true}
	},
	//期转现分区
	{
		path: 'ziyuan/qzx/xj/sq',
		component: () => import('@/pages/ctt/ziyuan/qzx/xj/sq/list'),
		meta:{ title: '期转现新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/qzx/xj/sq/zhDetail',
		component: () => import('@/pages/ctt/ziyuan/qzx/xj/sq/zhDetail'),
		meta:{ title: '幢详细',cttBar: true}
	},
	{
		path: 'ziyuan/qzx/xj/sq/qzx',
		component: () => import('@/pages/ctt/ziyuan/qzx/xj/sq/qzx'),
		meta:{ title: '期转现新建',cttBar: true}
	},
	{
		path: 'ziyuan/qzx/xj/sh',
		component: () => import('@/pages/ctt/ziyuan/qzx/xj/sh/list'),
		meta:{ title: '期转现新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/qzx/xj/qzxDetail',
		component: () => import('@/pages/ctt/ziyuan/qzx/xj/qzxDetail'),
		meta:{ title: '详细信息',cttBar: true}
	},
	{
		path: 'ziyuan/qzx/zx/sq',
		component: () => import('@/pages/ctt/ziyuan/qzx/zx/sq/list'),
		meta:{ title: '期转现注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/qzx/zx/sh',
		component: () => import('@/pages/ctt/ziyuan/qzx/zx/sh/list'),
		meta:{ title: '期转现注销审核',cttBar: true}
	},
	//幢
	{
		path: 'ziyuan/zh1/xjsq',
		name: 'ctt-ziyuan-zh1-xjsq',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/xjsh',
		name: 'ctt-ziyuan-zh1-xjsh',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/zxsq',
		name: 'ctt-ziyuan-zh1-zxsq',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/zxsh',
		name: 'ctt-ziyuan-zh1-zxsh',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢注销审核',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/bgsq',
		name: 'ctt-ziyuan-zh1-bgsq',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢变更申请',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/bgsh',
		name: 'ctt-ziyuan-zh1-bgsh',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢变更审核',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/cfsq',
		name: 'ctt-ziyuan-zh1-cfsq',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢拆分申请',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/cfsh',
		name: 'ctt-ziyuan-zh1-cfsh',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢拆分审核',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/split',
		name: 'ctt-ziyuan-zh1-xx',
		component: () => import('@/pages/ctt/ziyuan/zh1/split'),
		meta:{ title: '幢拆分详情',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/hbsq',
		name: 'ctt-ziyuan-zh1-hbsq',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢合并申请',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/hbsh',
		name: 'ctt-ziyuan-zh1-hbsh',
		component: () => import('@/pages/ctt/ziyuan/zh1/list'),
		meta:{ title: '幢合并审核',cttBar: true}
	},
	{
	    path: 'ziyuan/zh1/merge',
	    name: 'ctt-ziyuan-zh1-merge',
	    component: () => import('@/pages/ctt/ziyuan/zh1/merge'),
	    meta:{ title: '幢合并详情',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/detail',
		name: 'ctt-ziyuan-zh1-detail',
		component: () => import('@/pages/ctt/ziyuan/zh1/detail'),
		meta:{ title: '幢详情',cttBar: true}
	},
	{
		path: 'ziyuan/zh1/yw/detail',
		name: 'ctt-ziyuan-zh1-yw-detail',
		component: () => import('@/pages/ctt/ziyuan/zh1/detail'),
		meta:{ title: '幢业务详情',cttBar: true}
	},
	
	//层
	{
		path: 'ziyuan/c1/xjsq',
		name: 'ctt-ziyuan-c1-xjsq',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/c1/xjsh',
		name: 'ctt-ziyuan-c1-xjsh',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/c1/zxsq',
		name: 'ctt-ziyuan-c1-zxsq',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/c1/zxsh',
		name: 'ctt-ziyuan-c1-zxsh',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层注销审核',cttBar: true}
	},
	{
		path: 'ziyuan/c1/bgsq',
		name: 'ctt-ziyuan-c1-bgsq',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层变更申请',cttBar: true}
	},
	{
		path: 'ziyuan/c1/bgsh',
		name: 'ctt-ziyuan-c1-bgsh',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层变更审核',cttBar: true}
	},
	{
		path: 'ziyuan/c1/change',
		name: 'ctt-ziyuan-c1-xx',
		component: () => import('@/pages/ctt/ziyuan/c1/change'),
		meta:{ title: '层变更详情',cttBar: true}
	},
	{
		path: 'ziyuan/c1/cfsq',
		name: 'ctt-ziyuan-c1-cfsq',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层拆分申请',cttBar: true}
	},
	{
		path: 'ziyuan/c1/cfsh',
		name: 'ctt-ziyuan-c1-cfsh',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层拆分审核',cttBar: true}
	},
	{
		path: 'ziyuan/c1/split',
		name: 'ctt-ziyuan-c1-xx',
		component: () => import('@/pages/ctt/ziyuan/c1/split'),
		meta:{ title: '层拆分详情',cttBar: true}
	},
	{
		path: 'ziyuan/c1/hbsq',
		name: 'ctt-ziyuan-c1-hbsq',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层合并申请',cttBar: true}
	},
	{
		path: 'ziyuan/c1/hbsh',
		name: 'ctt-ziyuan-c1-hbsh',
		component: () => import('@/pages/ctt/ziyuan/c1/list'),
		meta:{ title: '层合并审核',cttBar: true}
	},
	{
	    path: 'ziyuan/c1/merge',
	    name: 'ctt-ziyuan-c1-merge',
	    component: () => import('@/pages/ctt/ziyuan/c1/merge'),
	    meta:{ title: '层合并详情',cttBar: true}
	},
	{
		path: 'ziyuan/c1/detail',
		name: 'ctt-ziyuan-c1-detail',
		component: () => import('@/pages/ctt/ziyuan/c1/detail'),
		meta:{ title: '层详情',cttBar: true}
	},
	{
		path: 'ziyuan/c1/yw/detail',
		name: 'ctt-ziyuan-c1-yw-detail',
		component: () => import('@/pages/ctt/ziyuan/c1/detail'),
		meta:{ title: '层业务详情',cttBar: true}
	},
	//户
	{
		path: 'ziyuan/h/xjsq',
		name: 'ctt-ziyuan-h-xjsq',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/h/xjsh',
		name: 'ctt-ziyuan-h-xjsh',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/h/zxsq',
		name: 'ctt-ziyuan-h-zxsq',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/h/zxsh',
		name: 'ctt-ziyuan-h-zxsh',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户注销审核',cttBar: true}
	},
	{
		path: 'ziyuan/h/bgsq',
		name: 'ctt-ziyuan-h-bgsq',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户变更申请',cttBar: true}
	},
	{
		path: 'ziyuan/h/bgsh',
		name: 'ctt-ziyuan-h-bgsh',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户变更审核',cttBar: true}
	},
	{
		path: 'ziyuan/h/change',
		name: 'ctt-ziyuan-h-xx',
		component: () => import('@/pages/ctt/ziyuan/h/change'),
		meta:{ title: '户变更详情',cttBar: true}
	},
	{
		path: 'ziyuan/h/yw/detail',
		name: 'ctt-ziyuan-h-yw-detail',
		component: () => import('@/pages/ctt/ziyuan/h/detail'),
		meta:{ title: '户业务详情',cttBar: true}
	},
	{
		path: 'ziyuan/h/cfsq',
		name: 'ctt-ziyuan-h-cfsq',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户拆分申请',cttBar: true}
	},
	{
		path: 'ziyuan/h/cfsh',
		name: 'ctt-ziyuan-h-cfsh',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户拆分审核',cttBar: true}
	},
	{
		path: 'ziyuan/h/split',
		name: 'ctt-ziyuan-h-xx',
		component: () => import('@/pages/ctt/ziyuan/h/split'),
		meta:{ title: '户拆分详情',cttBar: true}
	},
	{
		path: 'ziyuan/h/hbsq',
		name: 'ctt-ziyuan-h-hbsq',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户合并申请',cttBar: true}
	},
	{
		path: 'ziyuan/h/hbsh',
		name: 'ctt-ziyuan-h-hbsh',
		component: () => import('@/pages/ctt/ziyuan/h/list'),
		meta:{ title: '户合并审核',cttBar: true}
	},
	{
		path: 'ziyuan/h/merge',
		name: 'ctt-ziyuan-h-merge',
		component: () => import('@/pages/ctt/ziyuan/h/merge'),
		meta:{ title: '户合并详情',cttBar: true}
	},
	//单位
	{
		path: 'ziyuan/dw/xjsq',
		name: 'ctt-ziyuan-dw-xjsq',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/dw/xjsh',
		name: 'ctt-ziyuan-dw-xjsh',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/dw/zxsq',
		name: 'ctt-ziyuan-dw-zxsq',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/dw/zxsh',
		name: 'ctt-ziyuan-dw-zxsh',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位注销审核',cttBar: true}
	},
	{
		path: 'ziyuan/dw/bgsq',
		name: 'ctt-ziyuan-dw-bgsq',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位变更申请',cttBar: true}
	},
	{
		path: 'ziyuan/dw/bgsh',
		name: 'ctt-ziyuan-dw-bgsh',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位变更审核',cttBar: true}
	},
	{
		path: 'ziyuan/dw/hbsq',
		name: 'ctt-ziyuan-dw-hbsh',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位合并申请',cttBar: true}
	},
	{
		path: 'ziyuan/dw/hbsh',
		name: 'ctt-ziyuan-dw-hbsh',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位合并审核',cttBar: true}
	},
	{
		path: 'ziyuan/dw/merge',
		name: 'ctt-ziyuan-dw-merge',
		component: () => import('@/pages/ctt/ziyuan/dw/merge'),
		meta:{ title: '单位合并详情',cttBar: true}
	},
	{
		path: 'ziyuan/dw/cfsq',
		name: 'ctt-ziyuan-dw-cfsq',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位拆分申请',cttBar: true}
	},
	{
		path: 'ziyuan/dw/cfsh',
		name: 'ctt-ziyuan-dw-cfsh',
		component: () => import('@/pages/ctt/ziyuan/dw/list'),
		meta:{ title: '单位拆分审核',cttBar: true}
	},
	{
		path: 'ziyuan/dw/split',
		name: 'ctt-ziyuan-dw-xx',
		component: () => import('@/pages/ctt/ziyuan/dw/split'),
		meta:{ title: '单位拆分详情',cttBar: true}
	},
	{
		path: 'ziyuan/dw/detail',
		name: 'ctt-ziyuan-dw-detail',
		component: () => import('@/pages/ctt/ziyuan/dw/detail'),
		meta:{ title: '单位详情',cttBar: true}
	},
	{
		path: 'ziyuan/dw/yw/detail',
		name: 'ctt-ziyuan-dw-yw-detail',
		component: () => import('@/pages/ctt/ziyuan/dw/detail'),
		meta:{ title: '单位业务详情',cttBar: true}
	},
	
	//个人
	{
		path: 'ziyuan/gr/xjsq',
		name: 'ctt-ziyuan-gr-xjsq',
		component: () => import('@/pages/ctt/ziyuan/gr/list'),
		meta:{ title: '个人新建申请',cttBar: true}
	},
	{
		path: 'ziyuan/gr/xjsh',
		name: 'ctt-ziyuan-gr-xjsh',
		component: () => import('@/pages/ctt/ziyuan/gr/list'),
		meta:{ title: '个人新建审核',cttBar: true}
	},
	{
		path: 'ziyuan/gr/zxsq',
		name: 'ctt-ziyuan-gr-zxsq',
		component: () => import('@/pages/ctt/ziyuan/gr/list'),
		meta:{ title: '个人注销申请',cttBar: true}
	},
	{
		path: 'ziyuan/gr/zxsh',
		name: 'ctt-ziyuan-gr-zxsh',
		component: () => import('@/pages/ctt/ziyuan/gr/list'),
		meta:{ title: '个人注销审核',cttBar: true}
	},
	{
		path: 'ziyuan/gr/bgsq',
		name: 'ctt-ziyuan-gr-bgsq',
		component: () => import('@/pages/ctt/ziyuan/gr/list'),
		meta:{ title: '个人变更申请',cttBar: true}
	},
	{
		path: 'ziyuan/gr/bgsh',
		name: 'ctt-ziyuan-gr-bgsh',
		component: () => import('@/pages/ctt/ziyuan/gr/list'),
		meta:{ title: '个人变更审核',cttBar: true}
	},
	{
		path: 'ziyuan/gr/detail',
		name: 'ctt-ziyuan-gr-detail',
		component: () => import('@/pages/ctt/ziyuan/gr/detail'),
		meta:{ title: '个人详情',cttBar: true}
	},
	{
		path: 'ziyuan/gr/yw/detail',
		name: 'ctt-ziyuan-gr-yw-detail',
		component: () => import('@/pages/ctt/ziyuan/gr/detail'),
		meta:{ title: '个人业务详情',cttBar: true}
	},

]