export default [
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
	}
]