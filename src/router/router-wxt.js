//路由 applclfyzy 
export default [
	//  {
	// 	path: '/wxt-test',
	// 	name: 'wxt-test',
	// 	component: ( ) => import( '@/pages/test/wxtTest' )
	// }, 
	{
		path: '/query_nontax',
		name: 'query_nontax',
		component: () => import('@/pages/query_nontax/query_nontax'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},{
		path: '/applyzy_self',
		name: 'applyzy_self',
		component: () => import('@/pages/apply/applyzy_self'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_ywq',
		name: 'applyzy_ywq',
		component: () => import('@/pages/apply/applyzy_ywq'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_xf',
		name: 'applyzy_xf',
		component: () => import('@/pages/apply/applyzy_xf'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_qf',
		name: 'applyzy_qf',
		component: () => import('@/pages/apply/applyzy_qf'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_clf',
		name: 'applyzy_clf',
		component: () => import('@/pages/apply/applyzy_clf'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_staff',
		name: 'applyzy_staff',
		component: () => import('@/pages/staff/applyzy_staff'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_self_multiple',
		name: 'applyzy_self_multiple',
		component: () => import('@/pages/apply/applyzy_self_multiple'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_gov',
		name: 'applyzy_gov',
		component: () => import('@/pages/apply/applyzy_gov'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_tlxx',
		name: 'applyzy_tlxx',
		component: () => import('@/pages/tlxx/apply_tlxx'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applyzy_tlxx_ywq',
		name: 'applyzy_tlxx_ywq',
		component: () => import('@/pages/tlxx/apply_tlxx_ywq'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/previewImg',
		name: 'previewImg',
		// component: () => import('@/pages/apply/applyzy_gov'),
		//铜陵线下
		component: () => import('@/pages/ext-device/previewImg'),
	}, {
		path: '/applytys',
		name: 'applytys',
		component: () => import('@/pages/apply/applytys'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/applygrm',
		name: 'applygrm',
		component: () => import('@/pages/apply/applygrm'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applygw',
		name: 'applygw',
		component: () => import('@/pages/apply/applygw'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/applygnr',
		name: 'applygnr',
		component: () => import('@/pages/apply/applygnr'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/validatecode',
		name: 'validatecode',
		component: () => import('@/pages/validatecode/validatecode'),
		meta: {
			auth: true
		}
	}, {
		path: '/validatecode_xf',
		name: 'validatecode_xf',
		component: () => import('@/pages/validatecode/validatecode_xf'),
		meta: {
			auth: true
		}
	}, {
		path: '/validatecode_qf',
		name: 'validatecode_qf',
		component: () => import('@/pages/validatecode/validatecode_qf'),
		meta: {
			auth: true
		}
	}, {
		path: '/validatecode_clf',
		name: 'validatecode_clf',
		component: () => import('@/pages/validatecode/validatecode_clf'),
		meta: {
			auth: true
		}
	}, {
		path: '/validatecode_zjr',
		name: 'validatecode_zjr',
		component: () => import('@/pages/validatecode/validatecode_zjr'),
		meta: {
			auth: true
		}
	}, {
		path: '/validatecode_zjr_yd',
		name: 'validatecode_zjr_yd',
		component: () => import('@/pages/validatecode/validatecode_zjr_yd'),
		meta: {
			auth: true
		}
	}, {
		path: '/validatecode_zjr_jd',
		name: 'validatecode_zjr_jd',
		component: () => import('@/pages/validatecode/validatecode_zjr_jd'),
		meta: {
			auth: true
		}
	},

	{
		path: '/share',
		name: 'share',
		component: () => import('@/pages/share/share'),
		meta: {
			auth: true
		}
	}, {
		path: '/list',
		name: 'list',
		component: () => import('@/pages/list/list'),
		meta: {
			auth: true
		}
	}, {
		path: '/dwbglist',
		name: 'dwbglist',
		component: () => import('@/pages/list/dwbglist'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_gzh',
		name: 'list_gzh',
		component: () => import('@/pages/list/list_gzh'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_history',
		name: 'list_history',
		component: () => import('@/pages/list/list_history.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_tdcrj',
		name: 'list_tdcrj',
		component: () => import('@/pages/list/list_tdcrj.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/view_history',
		name: 'view_history',
		component: () => import('@/pages/list/view_history.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_zjjg_lpb',
		name: 'list_zjjg_lpb',
		component: () => import('@/pages/list/list_zjjg_lpb.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/cq_zjjg_mx',
		name: 'cq_zjjg_mx',
		component: () => import('@/pages/cq_clf/cq_zjjg_mx.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/detail_wxzj',
		name: 'detail_wxzj',
		component: () => import('@/pages/wxzj/detail_wxzj.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/apply_grsqwt',
		name: 'apply_grsqwt',
		component: () => import('@/pages/grsqwt/apply_grsqwt.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_grsqwt',
		name: 'detail_grsqwt',
		component: () => import('@/pages/grsqwt/detail_grsqwt.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/grsqwt_cx',
		name: 'grsqwt_cx',
		component: () => import('@/pages/grsqwt/grsqwt_cx.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/sqwt_cxtj',
		name: 'sqwt_cxtj',
		component: () => import('@/pages/grsqwt/sqwt_cxtj.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_jjjg',
		name: 'detail_jjjg',
		component: () => import('@/pages/jjjg/detail_jjjg.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_bl',
		name: 'detail_bl',
		component: () => import('@/pages/jjjg/detail_bl.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/ywdy_list',
		name: 'ywdy_list',
		component: () => import('@/pages/cq_clf/ywdy_list.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/ywdy_update',
		name: 'ywdy_update',
		component: () => import('@/pages/cq_clf/ywdy_update.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_update_ywdy',
		name: 'detail_update_ywdy',
		component: () => import('@/pages/cq_clf/detail_update_ywdy.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_jjjgwt',
		name: 'detail_jjjgwt',
		component: () => import('@/pages/jjjg/detail_jjjgwt.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_ydfyfb',
		name: 'detail_ydfyfb',
		component: () => import('@/pages/jjjg/detail_ydfyfb.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/apply_jjjg',
		name: 'apply_jjjg',
		component: () => import('@/pages/jjjg/apply_jjjg.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/list_bz',
		name: 'list_bz',
		component: () => import('@/pages/list/list_bz.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_zhxj_xm',
		name: 'list_zhxj_xm',
		component: () => import('@/pages/list/list_zhxj_xm.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_collect',
		name: 'list_collect',
		component: () => import('@/pages/list/list_collect.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/view_lpb',
		name: 'view_lpb',
		component: () => import('@/pages/viewLpb/view_lpb.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_zhx',
		name: 'list_zhx',
		component: () => import('@/pages/list/list_zhx.vue'),
		meta: {
			auth: true
		}
	},{
		path: '/detail_chbg',
		name: 'detail_chbg',
		component: () => import('@/pages/bhxsba/detail_chbg.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_ywbh_bg',
		name: 'list_ywbh_bg',
		component: () => import('@/pages/list/list_ywbh_bg.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/bus_tranfer',
		name: 'bus_tranfer',
		component: () => import('@/pages/user/tranfer/bus_tranfer.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/view_xm',
		name: 'view_xm',
		component: () => import('@/pages/viewLpb/view_xm.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_zjjg_xm',
		name: 'list_zjjg_xm',
		component: () => import('@/pages/list/list_zjjg_xm.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_zjjg_pay',
		name: 'list_zjjg_pay',
		component: () => import('@/pages/list/list_zjjg_pay.vue'),
		meta: {
			auth: true
		}
	},
	{
		path: '/list_qf',
		name: 'list_qf',
		component: () => import('@/pages/list/list_qf'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_f',
		name: 'list_f',
		component: () => import('@/pages/list/list_f'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_xf',
		name: 'list_xf',
		component: () => window.baseConfig.versionType.indexOf( '铜陵' ) != -1?import('@/pages/list/list_xf'):import('@/pages/list/list_xf_lpb'),
		meta: {
			auth: true
		}
	},  {
		path: '/list_cqaz',
		name: 'list_xf',
		component: () => import('@/pages/list/list_xf'),
		meta: {
			auth: true
		}
	},{
		path: '/list_xf_lpb',
		name: 'list_xf_lpb',
		component: () => import('@/pages/list/list_xf_lpb'),
		meta: {
			auth: true
		}
	},{
		path: '/change_zgdata',
		name: 'list_zgdata',
		component: () => import('@/pages/list/list_zgdata'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_ysxk',
		name: 'list_ysxk',
		component: () => import('@/pages/list/list_ysxk'),
		meta: {
			auth: true
		}
	}, {
		path: '/view_qfwba',
		name: 'view_qfwba',
		component: () => import('@/pages/list/view_qfwba'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_staff_dacx',
		name: 'list_dacx',
		component: () => import('@/pages/list/list_dacx'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_clf',
		name: 'list_clf',
		component: () => import('@/pages/list/list_clf'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_clf_fb',
		name: 'list_gr_wt',
		component: () => import('@/pages/cq_clf/list_gr_wt'),
		meta: {
			auth: true
		}
	},
	{
		path: '/list_clf_gr_fb',
		name: 'list_clf_gr_fb',
		component: () => import('@/pages/list/list_clf_gr_fb'),
		meta: {
			auth: true
		}
	},
	{
		path: '/list_staff',
		name: 'staff_list',
		component: () => import('@/pages/staff/staff_list'),
		meta: {
			auth: true
		}
	}, {
		//重庆 保证企业发起买卖的彩带
		path: '/staff_clf',
		name: 'staff_clf',
		component: () => import('@/pages/cq_clf/staff_clf'),
		meta: {
			auth: true
		}
	}, {
		//重庆 保证企业发起资金监管的菜单
		path: '/staff_clf_mm',
		name: 'staff_clf_mm',
		component: () => import('@/pages/cq_clf/staff_clf_mm'),
		meta: {
			auth: true
		}
	}, {
		//重庆 保证企业帮助提交资金监管的菜单
		path: '/staff_clf_zjjg',
		name: 'staff_clf_zjjg',
		component: () => import('@/pages/cq_clf/staff_clf_zjjg'),
		meta: {
			auth: true
		}
	},
	{
		//重庆 保证企业帮助提交资金监管的菜单
		path: '/cqzh_cx',
		name: 'cqzh_cx',
		component: () => import('@/pages/cq_clf/list_cqzh_cx'),
		meta: {
			auth: true
		}
	},
	{
		//重庆 保证企业帮助提交资金监管的菜单
		path: '/staff_clf_zxzjjg',
		name: 'staff_clf_zxzjjg',
		component: () => import('@/pages/cq_clf/staff_clf_zxzjjg'),
		meta: {
			auth: true
		}
	},
	{
		path: '/query_list',
		name: 'query_list',
		component: () => import('@/pages/business/query_list.vue'),
		meta: {
			auth: true
		}
	},
	{
		path: '/quertlistt',
		name: 'quertlist',
		component: () => import('@/pages/business/queryList/queryList.vue'),
		meta: {
			auth: true
		}
	}, {
		path: '/details',
		name: 'details',
		component: () => import('@/pages/business/details'),
		meta: {
			auth: true
		}
	}, {
		path: '/listYuShou',
		name: 'listYuShou',
		component: () => import('@/pages/list/listYuShou'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_ysxm',
		name: 'list_ysxm',
		component: () => import('@/pages/list/list_ysxm'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_xsfa',
		name: 'list_xsfalpb',
		component: () => import('@/pages/list/list_xsfalpb'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_yslpb',
		name: 'list_yslpb',
		component: () => import('@/pages/list/list_yslpb'),
		meta: {
			auth: true
		}
	},

	{
		path: '/ysxk_louPanBiao',
		name: 'ysxk_louPanBiao',
		component: () => import('@/pages/loupanbiao/ysxk_louPanBiao'),
		meta: {
			auth: true
		}
	}, {
		path: '/detail',
		name: 'detail',
		component: () => import('@/pages/detail/detail'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/detail_bz',
		name: 'detail_bz',
		component: () => import('@/pages/detail/detail_bz'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/detail_zhxj',
		name: 'detail_zhxj',
		component: () => import('@/pages/detail/detail_zhxj'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/zhglDetail',
		name: 'zhglDetail',
		component: () => import('@/pages/detail/zhglDetail'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/detail_xf',
		name: 'detail_xf',
		component: () => import('@/pages/detail/detail_xf'),
		meta: {
			keepAlive: true,
			auth: true
		},
	}, {
		path: '/detail_qf',
		name: 'detail_qf',
		component: () => import('@/pages/detail/detail_qf'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/detail_clf',
		name: 'detail_clf',
		component: () => import('@/pages/detail/detail_clf'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},  {
		path: '/detail_cqgz',
		name: 'detail_cqgz',
		component: () => import('@/pages/detail/detail_cqgz'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/detail_sglr',
		name: 'detail_sglr',
		component: () => import('@/pages/detail/detail_sglr'),
		meta: {
			auth: true
		}
	},

	{
		path: '/detail_staff',
		name: 'detail_staff',
		component: () => import('@/pages/staff/detail_staff'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detail_qzx',
		name: 'detail_qzx',
		component: () => import('@/pages/detail/detail_qzx'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detail_zjr',
		name: 'detail_zjr',
		component: () => import('@/pages/detail/detail_zjr'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detail_chxj',
		name: 'detail_chxj',
		component: () => import('@/pages/detail/detail_chxj'),
		meta: {

			auth: true
		}
	},
	{
		path: '/detail_chxjsl',
		name: 'detail_chxjsl',
		component: () => import('@/pages/detail/detail_chxjsl'),
		meta: {

			auth: true
		},
	}, {
		path: '/detail_tlxx',
		name: 'detail_tlxx',
		component: () => import('@/pages/tlxx/detail_tlxx'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/process',
		name: 'process',
		component: () => import('@/pages/process/process'),
		meta: {
			auth: true
		}
	}, {
		path: '/previewImgBDC',
		name: 'previewImgBDC',
		component: () => import('@/pages/process/previewimg'),
		meta: {
			auth: true
		}
	}, {
		path: '/pdf-view',
		name: 'pdf-view',
		component: () => import('@/pages/pdfView/pdfView')
	}, {
		path: '/examine',
		name: 'examine',
		component: () => import('@/pages/examine/examine'),
		meta: {
			keepAlive: true,
			auth: true
		}
	}, {
		path: '/development',
		name: 'development',
		component: () => import('@/pages/development/development')
	}, {
		path: '/scan',
		name: 'scan',
		component: () => import('@/pages/scan/scan')
	}, {
		path: '/search',
		name: 'search',
		component: () => import('@/pages/search/search')
	}, {
		path: '/list_yslsjl',
		name: 'list_yslsjl',
		component: () => import('@/pages/list/list_yslsjl'),
		meta: {
			auth: true
		}
	},
	{
		path: '/list_djfy',
		name: 'list_djfy',
		component: () => import('@/pages/list/list_djfy'),
		meta: {
			auth: true
		}
	},
	{
		path: '/detailYuShou_dtcs',
		name: 'detailYuShou_dtcs',
		component: () => import('@/pages/detail/detailYuShou_dtcs'),
		meta: {
			keepAlive: true,
		}
	},

	//数据展示
	{
		path: '/data_view',
		name: 'data_view',
		component: () => import('@/pages/dataView/index'),
		meta: {
			auth: true
		}
	},

	//带业务编号的动态表单
	{
		path: '/detail_dtyq_ywbh',
		name: 'dtyq_ywbh',
		component: () => import('@/pages/dtyq/dtyq_ywbh'),
		meta: {
			auth: true
		}
	},
	//修改附件的业务
	{
		path: '/change_file',
		name: 'changeFile',
		component: () => import('@/pages/dtyq/changeFile'),
		meta: {
			auth: true
		}
	},
	//修改预售方案的页面
	{
		path: '/change_ys',
		name: 'change_ys',
		component: () => import('@/pages/dtyq/change_ys'),
		meta: {
			auth: true
		}
	},
	//不带业务编号的动态表单
	{
		path: '/dtyq_pz',
		name: 'dtyq_pz',
		component: () => import('@/pages/dtyq/dtyq_pz'),
		meta: {
			auth: true
		}
	},
	//更正数据业务
	{
		path: '/detail_gengzheng',
		name: 'detail_gengzheng',
		component: () => import('@/pages/dtyq/detail_gengzheng'),
		meta: {
			auth: true
		}
	},
	//存量房资金监管业务业务
	{
		path: '/detail_clf_zijin',
		name: 'detail_clf_zijin',
		component: () => import('@/pages/detail/detail_clf_zijin'),
		meta: {
			auth: true
		}
	},//存量房资金监管业务业务
	{
		path: '/detail_zjjgcz',
		name: 'detail_zjjg_cztz',
		component: () => import('@/pages/detail/detail_zjjg_cztz'),
		meta: {
			auth: true
		}
	},
	//期房资金监管退款
	{
		path: '/detail_qf_tk',
		name: 'detail_qf_tk',
		component: () => import('@/pages/detail/detail_qf_tk'),
		meta: {
			auth: true
		}
	},
	//资金监管半路上车
	{
		path: '/list_zjjg_blsc',
		name: 'list_zjjg_blsc',
		component: () => import('@/pages/list/list_zjjg_blsc'),
		meta: {
			auth: true
		}
	},
	{
		path: '/zjjg_create_blsc',
		name: 'zjjg_create_blsc',
		component: () => import('@/pages/zjjg/create_blsc'),
		meta: {
			auth: true
		}
	},
	//报表菜单
	{
		path: '/report_menu',
		name: 'report_menu',
		component: () => import('@/pages/report_menu/report_menu'),
		meta: {
			auth: true
		}
	},
	//存量房资金监管报表
	{
		path: '/report_menu_clf',
		name: 'report_menu_clf',
		component: () => import('@/pages/report_menu/report_menu_clf'),
		meta: {
			auth: true
		}
	},
	//存量房资金监管报表
	{
		path: '/report_menu_ky',
		name: 'report_menu_ky',
		component: () => import('@/pages/report_menu/report_menu_ky'),
		meta: {
			auth: true
		}
	},
	//存量房资金监管买卖合同
	{
		path: '/fund_supervision',
		name: 'fund_supervision',
		component: () => import('@/pages/fund_supervision/fund_supervision'),
		meta: {
			auth: true
		}
	},
	//交易明细
	{
		path: '/fund_supervision_detail',
		name: 'fund_supervision_detail',
		component: () => import('@/pages/fund_supervision/fund_supervision_detail'),
		meta: {
			auth: true
		}
	},
	//业务流程详情查询
	{
		path: '/business_process_search',
		name: 'business_process_search',
		component: () => import('@/pages/businessSearch/business_process.vue'),
		meta: {
			auth: true
		}
	},
	//窗口人员业务查询
	{
		path: '/window_service_search',
		name: 'window_service_search',
		component: () => import('@/pages/businessSearch/window_service.vue'),
		meta: {
			auth: true
		}
	},
	//业务办理统计
	{
		path: '/business_statistics',
		name: 'business_statistics',
		component: () => import('@/pages/businessSearch/business_statistics.vue'),
		meta: {
			auth: true
		}
	},
	//人脸识别demo
	{
		path: '/face_recognition',
		name: 'face_recognition',
		component: () => import('@/pages/face_recognition/face_recognition.vue'),
		meta: {
			auth: true
		}
	},
	//不动产单元号匹配
	{
		path: '/unit_matching',
		name: 'unit_matching',
		component: () => import('@/pages/unit_matching/index.vue'),
		meta: {
			auth: true
		}
	},
	//新增存量房抵押页面
	{
		path: '/detail_diya',
		name: 'detail_diya',
		component: () => import('@/pages/detail/detail_diya'),
		meta: {
			auth: true
		}
	},
	//2022-3-22 新增马鞍山房屋信息页面
	{
		path: '/list_fwxx',
		name: 'list_fwxx',
		component: () => import('@/pages/list/list_fwxx'),
		meta: {
			auth: true
		}
	},
	// 2022-4-13 新增宝鸡平台服务页面
	{
		path: '/service_platform',
		name: 'service_platform',
		component: () => import('@/pages/service_platform/baoji/index')
	},
	// 2022-4-20 新增登录日志查看界面
	{
		path: '/login_log',
		name: 'login_log',
		component: () => import('@/pages/log/login_log')
	},
	// 2022-06-01 新增平台操作日志查看界面
	{
		path: '/ptcz_log',
		name: 'ptcz_log',
		component: () => import('@/pages/log/ptcz_log')
	},
	// 2024-11-27 新增系统登录时间控制
	{
		path: '/control_login',
		name: 'control_login',
		component: () => import('@/pages/log/control_login')
	},
	// 2022-4-20 新增收缴证件查看界面
	{
		path: '/certificate_collection',
		name: 'certificate_collection',
		component: () => import('@/pages/log/certificate_collection')
	},
	// 2022-4-21 新增税费资金查看界面
	{
		path: '/tax_fund',
		name: 'tax_fund',
		component: () => import('@/pages/log/tax_fund')
	},
	// 2022-4-24 新增业务流程查看界面
	{
		path: '/operation_flow',
		name: 'operation_flow',
		component: () => import('@/pages/log/operation_flow')
	},
	// 2022-4-27 新增意见反馈列表界面
	{
		path: '/feedbackList',
		name: 'feedbackList',
		component: () => import('@/pages/feedback/list')
	},
	// 2022-4-27 新增意见反馈界面
	{
		path: '/feedback',
		name: 'feedback',
		component: () => import('@/pages/feedback/index')
	},
	// 2022-4-28 新增存量房买卖统计图表界面
	{
		path: '/business_statistics_clf',
		name: 'business_statistics_clf',
		component: () => import('@/pages/business_statistics/business_statistics_clf')
	},
	{
		path: '/business_clf_qcy',
		name: 'business_clf_qcy',
		component: () => import('@/pages/business_statistics/business_clf_qcy')
	},
	{
		path: '/business_Bi',
		name: 'business_Bi',
		component: () => import('@/pages/business_statistics/business_Bi')
	},
	//20220429 一万五评价
	{
		path: '/yw_reviews',
		name: 'yw_reviews',
		component: () => import('@/pages/yw_reviews/index')
	},
	//2022-5-7 公示公告发布页面（管理）
	{
		path: '/notice_manage',
		name: 'notice_manage',
		component: () => import('@/pages/service_platform/notice/notice_manage')
	},
	//2022-5-11 公示公告列表页面（管理）
	{
		path: '/noticeList_manage',
		name: 'noticeList_manage',
		component: () => import('@/pages/service_platform/notice/noticeList_manage')
	},
	//2022-5-11 公示公告详情页面（用户）
	{
		path: '/notice',
		name: 'notice',
		component: () => import('@/pages/service_platform/notice/notice')
	},
	//2022-5-11 公示公告列表页面（用户）
	{
		path: '/noticeList',
		name: 'noticeList',
		component: () => import('@/pages/service_platform/notice/noticeList')
	},
	//2022-5-11 业务统计页面
	{
		path: '/business_statistics_yw',
		name: 'business_statistics_yw',
		component: () => import('@/pages/business_statistics/business_statistics_yw')
	},
	//2022-5-11 绩效统计页面
	{
		path: '/business_statistics_jx',
		name: 'business_statistics_jx',
		component: () => import('@/pages/business_statistics/business_statistics_jx')
	},
	//2022-5-11 查档证明申请页面
	{
		path: '/file_search_apply',
		name: 'file_search_apply',
		component: () => import('@/pages/fileSearch/index')
	},
	//2022-5-11 查档证明列表页面
	{
		path: '/fileSearchList',
		name: 'fileSearchList',
		component: () => import('@/pages/fileSearch/list')
	},
		//2022-5-11 查档证明列表页面
	{
		path: '/fileSearchSearch',
		name: 'fileSearchSearch',
		component: () => import('@/pages/fileSearch/search')
	},
	//2022-5-18 房屋上市检测与预警页面
	{
		path: '/business_statistics_ssjc',
		name: 'business_statistics_ssjc',
		component: () => import('@/pages/business_statistics/business_statistics_ssjc')
	},
	//2022-5-18 房屋存量检测与预警页面
	{
		path: '/business_statistics_cljc',
		name: 'business_statistics_cljc',
		component: () => import('@/pages/business_statistics/business_statistics_cljc')
	},
	//2022-5-18 房屋供应变化趋势页面
	{
		path: '/business_statistics_gygx',
		name: 'business_statistics_gygx',
		component: () => import('@/pages/business_statistics/business_statistics_gygx')
	},
	//2022-5-24 表格下载列表页面（管理）
	{
		path: '/queryFileInfo',
		name: 'list_fileup',
		component: ( ) => import( '@/pages/list/list_fileup.vue' ),
	},
	//2022-5-24 表格下载列表页面（用户）
	{
		path: '/tableList',
		name: 'tableList',
		component: () => import('@/pages/service_platform/table/tableList')
	},
	//2022-6-23 房屋权属查询证明申请页面
	{
		path: '/ownershipSearch',
		name: 'ownershipSearch',
		component: () =>window.baseConfig.versionType.indexOf( '济源' ) != -1?import('@/pages/ownershipSearch/indexjy'): import('@/pages/ownershipSearch/index'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/jy_fw_list',
		name: 'jy_fw_list',
		component: () =>import('@/pages/ownershipSearch/jy_fw_list'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/ownershipSearchbj',
		name: 'ownershipSearchbj',
		component: () => import('@/pages/ownershipSearch/indexbj')
	},
	//2022-8-17 房屋权属查询证明批量申请页面
	{
		path: '/ownershipSearchBatch',
		name: 'ownershipSearchBatch',
		component: () => import('@/pages/ownershipSearch/batch')
	},
	//2022-8-30 房屋权属查询证明日志
	{
		path: '/ownershipSearchLog',
		name: 'ownershipSearchLog',
		component: () => import('@/pages/ownershipSearch/log')
	},
	//20231221一检查档
	{
		path: '/yjcd',
		name: 'yjcd',
		component: () => import('@/pages/ownershipSearch/yjcd')
	},
	//2022-9-15 快递信息详情
	{
		path: '/expressDetail',
		name: 'expressDetail',
		component: () => import('@/pages/express/detail')
	},
	//20221027 查看评价
	{
		path: '/yw_reviews_list',
		name: 'yw_reviews_list',
		component: () => import('@/pages/yw_reviews/list')
	},
	//20221027 抵押查询
	{
		path: '/list_dycx',
		name: 'list_dycx',
		component: () => import('@/pages/list/list_dycx')
	},
	//2022111 超期统计
	{
		path: '/overdate',
		name: 'overdate',
		component: () => import('@/pages/log/overdate')
	},
	{
		path: '/iframe_page',
		name: 'iframe_page',
		component: () => import('@/pages/thirdPage/iframe_page')
	},
	//20221118 汉中手机号维护
	{
		path: '/sjhwh',
		name: 'sjhwh',
		component: () => import('@/pages/hanzhong/sjhwh')
	},
	//20221216 宝鸡水电气过户
	{
		path: '/baoji_gh_list',
		name: 'baoji_gh_list',
		component: () => import('@/pages/baoji_gh/list')
	},
	{
		path: '/baoji_gh_detail',
		name: 'baoji_gh_detail',
		component: () => import('@/pages/baoji_gh/detail')
	},
	// 20221220 区块链查询
	{
		path: '/blockchain_search',
		name: 'blockchain_search',
		component: () => import('@/pages/blockchain/search')
	},
	//延安添加2021110公示公告
	{
		path: '/gongshigonggao',
		name: 'gongshigonggao',
		component: () => import('@/pages/service_platform/notice/gongshigonggao')
	},
	//给盐城添加 企业资质备案 
	{
		path: '/qyzzba',
		name: 'qyzzba',
		component: () => import('@/pages/service_platform/notice/qyzzba')
	},
	//给盐城添加  企业信用信息  
	{
		path: '/qyxyxx',
		name: 'qyxyxx',
		component: () => import('@/pages/service_platform/notice/qyxyxx')
	},
	//给盐城添加  房源买卖 
	{
		path: '/fymm',
		name: 'fymm',
		component: () => import('@/pages/service_platform/notice/fymm')
	},
	//给盐城添加   房源租赁
	{
		path: '/fyzl',
		name: 'fyzl',
		component: () => import('@/pages/service_platform/notice/fyzl')
	},
	//20230209   北海资金流向名录
	{
		path: '/fund_flow_directory',
		name: 'fund_flow_directory',
		component: () => import('@/pages/fund_flow_directory/index')
	},
	//20230214   北海户批量变更注销
	{
		path: '/list_h_beihai',
		name: 'list_h_beihai',
		component: () => import('@/pages/list/list_h_beihai')
	},
	//20230214   北海资金名录关联
	{
		path: '/list_fund_supervison',
		name: 'list_fund_supervison',
		component: () => import('@/pages/list/list_fund_supervison')
	},
	//20230221   北海资金名录关联
	{
		path: '/zjjg_directory_relation',
		name: 'zjjg_directory_relation',
		component: () => import('@/pages/zjjg/new_directory_relation')
	},
	/* //20240618   北海新版资金名录关联
	{
		path: '/newzjjg_directory_relation',
		name: 'newzjjg_directory_relation',
		component: () => import('@/pages/zjjg/new_directory_relation')
	}, */
	//20230222   盐城预售分析
	{
		path: '/business_statistics_ysfx',
		name: 'business_statistics_ysfx',
		component: () => import('@/pages/business_statistics/business_statistics_ysfx')
	},
	// 2022-4-27 宝鸡预约
	{
		path: '/appointment',
		name: 'appointment',
		component: () => import('@/pages/appointment/index')
	},
	// 2022-5-15 水电气过户业务查询
	{
		path: '/ghSearch',
		name: 'ghSearch',
		component: () => import('@/pages/ghSearch/index')
	},
	// 2022-5-15 主体管理
	{
		path: '/userManage/unit',
		name: 'userManage_unit',
		component: () => import('@/pages/userManage/unit'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/userManage/user',
		name: 'userManage_user',
		component: () => import('@/pages/userManage/user'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/reportforms',
		name: 'reportforms',
		component: () => import('@/pages/reportforms/reportforms')
	},
	//2022-6-12 铜陵登记费统计
	{
		path: '/business_statistics_djf',
		name: 'business_statistics_djf',
		component: () => import('@/pages/business_statistics/business_statistics_djf')
	},
	//2022-6-28 邢台交易备案
	{
		path: '/list_jyba',
		name: 'list_jyba',
		component: () => import('@/pages/list/list_jyba')
	},
	//2022-7-5 支付页面
	{
		path: '/payMode',
		name: 'payMode',
		component: () => import('@/pages/payMode/index')
	},
	//2023-10-13 宝鸡房屋权属证明查询验证界面
	{
		path: '/ownershipSearchVerify',
		name: 'ownershipSearchVerify',
		component: () => import('@/pages/ownershipSearch/verify')
	},
	{
		path: '/bitim/list',
		name: 'bitim_list',
		component: () => import('@/pages/bitIM/list'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/bitim/chat',
		name: 'bitim_chat',
		component: () => import('@/pages/bitIM/chat'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},	//北海现售备案
	{
		path: '/bhxsba_list',
		name: 'list_bhxsxz',
		component: ( ) => import( '@/pages/bhxsba/list_bhxsxz.vue' ),
	},
	{
		path: '/bhxsba_qflist',
		name: 'list_bhxsba',
		component: ( ) => import( '@/pages/bhxsba/list_bhxsba.vue' ),
	},
	{
		path: '/bhxsba_xq',
		name: 'detail_bhxsba',
		component: ( ) => import( '@/pages/bhxsba/detail_bhxsba.vue' ),
	},
	{
		path: '/upload_excel',
		name: 'upload_excel',
		component: ( ) => import( '@/pages/bhxsba/upload_excel.vue' ),
	},
	//多人多房抵押
	{
		path: '/list_drdfdy',
		name: 'list_drdfdy',
		component: ( ) => import( '@/pages/list/list_drdfdy.vue' ),
	},
	// 20240531 新增管理部门手动刷新ES数据界面
	{
		path: '/refresh_es',
		name: 'refresh_es',
		component: () => import('@/pages/log/refresh_es')
	},
	{
		path: '/wxzj_s_f',
		name: 'wxzj_s_f',
		component: () => import('@/pages/wxzj/wxzj_s_f.vue')
	},
	{
		path: '/create_dw',
		name: 'create_dw',
		component: () => import('@/pages/newdw/create_dw.vue')
	},
	{
		path: '/delete_dw',
		name: 'delete_dw',
		component: () => import('@/pages/newdw/delete_dw.vue')
	},
]
