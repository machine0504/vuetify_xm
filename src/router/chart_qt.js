export default [
	{
		path: '/chart_qt',
		name: 'chart_qt',
		component: () => import('../pages/chart_qt/chart_dataView'),
	},
	{
		path: '/chart_max_qt',
		name: 'chart_max_qt',
		component: () => import('../pages/chart_qt/chart_pageMax'),
	},
	{
		path: '/chart_jj_qt',
		name: 'chart_jj_qt',
		component: () => import('../pages/chart_qt/chart_jj'),
	},
	{
		path: '/chart_zj_qt',
		name: 'chart_zj_qt',
		component: () => import('../pages/chart_qt/chart_zj'),
	},
	{
		path: '/chart_mj_qt',
		name: 'chart_mj_qt',
		component: () => import('../pages/chart_qt/chart_mj'),
	},
	{
		path: '/chart_ts_qt',
		name: 'chart_ts_qt',
		component: () => import('../pages/chart_qt/chart_ts'),
	}
]
