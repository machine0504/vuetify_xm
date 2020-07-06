export default [
    // {
    // 	path: 'ziyuan/zd/change/list',
    // 	name: 'ctt-ziyuan-zd-change-list',
    // 	component: () => import('@/pages/ctt/ziyuan/zd/change/list'),
    // 	meta:{ title: '宗地列表',cttBar: true}
    // },
    // {
    // 	path: 'ziyuan/zd/change/detail',
    // 	name: 'ctt-ziyuan-zd-change-detail',
    // 	component: () => import('@/pages/ctt/ziyuan/zd/change/detail'),
    // 	meta:{ title: '宗地详情',cttBar: true}
    // },
	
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
		name: 'ctt-ziyuan-zd-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/xj/detail'),
		meta:{ title: '宗地详情',cttBar: true}
	},
	{
		path: 'ziyuan/zd/xj/detail',
		name: 'ctt-ziyuan-zd-xj-detail',
		component: () => import('@/pages/ctt/ziyuan/zd/xj/detail'),
		meta:{ title: '宗地新建详情',cttBar: true}
	},
]