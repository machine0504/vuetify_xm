//路由
export default [
	// {
	// 	path: '/zhifuTest',
	// 	name: 'zhifuTest',
	// 	component: () => import('@/pages/test/zhifuTest')
	// },
	// {
	// 	path: '/louPanBiaoTest',
	// 	name: 'louPanBiaoTest',
	// 	component: () => import('@/pages/test/louPanBiaoTest')
	// },
	// {
	// 	path: '/test',
	// 	name: 'test',
	// 	component: () => import('@/pages/test/test')
	// },
	{
		path: '/louPanBiao',
		name: 'louPanBiao',
		component: () => import('@/pages/loupanbiao/louPanBiao')
	},
	{
		path: '/louPanBiao1',
		name: 'louPanBiao1',
		component: () => import('@/pages/loupanbiao/louPanBiaoCopy')
	},
	{
		path: '/pay',
		name: 'pay',
		component: () => import('@/pages/pay/pay')
	},
	{
		path: '/moneybank',
		name: 'moneybank',
		component: () => import('@/pages/pay/moneyBank')
	},
	{
		path: '/goPay',
		name: 'goPay',
		component: () => import('@/pages/pay/goPay')
	},
	{
		path: '/goPay_lyg',
		name: 'goPay_lyg',
		component: () => import('@/pages/pay/goPay_lyg')
	},
	{
		path: '/goPayOffline',
		name: 'goPayOffline',
		component: () => import('@/pages/pay/goPayOffline')
	},
	// {
	// 	path: '/bjsInite',
	// 	name: 'bjsInite',
	// 	component: () => import('@/pages/thirdLogin/bjsInite')
	// },
	{
		path: '/bjsLogin',
		name: 'bjsLogin',
		component: () => import('@/pages/login/bjsLogin')
	},
	{
		path: '/scanAdvance',
		name: 'scanAdvance',
		component: () => import('@/pages/TLOffline/scanAdvance')
	},
	{
		path: '/jiaoKuan',
		name: 'jiaoKuan',
		component: () => import('@/pages/pay/jiaoKuan')
	},
	{
		path: '/list_collection_pay',
		name: 'list_collection_pay',
		component: () => import('@/pages/pay/list_collection_pay')
	},
	{
		path: '/paySuccess',
		name: 'paySuccess',
		component: () => import('@/pages/pay/paySuccess')
	},
	{
		path: '/detailPay',
		name: 'detailPay',
		component: () => import('@/pages/pay/detailPay')
	},
	{
		path: '/applyYuShou',
		name: 'applyYuShou',
		component: () => import('@/pages/apply/applyYuShou'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	
	{
		path: '/applyys_jsjd',
		name: 'applyys_jsjd',
		component: () => import('@/pages/apply/applyys_jsjd'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/applyys_zjghs',
		name: 'applyys_zjghs',
		component: () => import('@/pages/apply/applyys_zjghs'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/applyXianShou',
		name: 'applyXianShou',
		component: () => import('@/pages/apply/applyXianShou'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detailYuShou',
		name: 'detailYuShou',
		component: () => import('@/pages/detail/detailYuShou'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detail_scdj',
		name: 'detail_scdj',
		component: () => import('@/pages/detail/detail_scdj'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detail_ysjgba',
		name: 'detail_ysjgba',
		component: () => import('@/pages/detail/detail_ysjgba'),
	},
	{
		path: '/detailXian_Shou',
		name: 'detailXian_Shou',
		component: () => import('@/pages/detail/detailXian_Shou'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detailYuShou_bg',
		name: 'detailYuShou_bg',
		component: () => import('@/pages/detail/detailYuShou_bg'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detailXiaoShou',
		name: 'detail_xiaoshou',
		component: () => import('@/pages/dtyq/detail_xiaoshou'),
		meta: {
			
			auth: true
		}
	},
	{
		path: '/iframe_test',
		name: 'test',
		component: () => import('@/pages/dtyq/test'),
		meta: {
			
			auth: true
		}
	},
	{
		path: '/detailYuShou_ycysxk',
		name: 'detailYuShou_ycysxk',
		component: () => import('@/pages/detail/detailYuShou_ycysxk'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detailys_jsjd',
		name: 'detailys_jsjd',
		component: () => import('@/pages/detail/detailys_jsjd'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detailys_zjghs',
		name: 'detailys_zjghs',
		component: () => import('@/pages/detail/detailys_zjghs'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/detailXianShou',
		name: 'detailXianShou',
		component: () => import('@/pages/detail/detailXianShou'),
		meta: {
			keepAlive: true,
			auth: true
		}
	},

	{
		path: '/goThreePage',
		name: 'goThreePage',
		component: () => import('@/pages/pay/goThreePage')
	},
	{
		path: '/housesDetail',
		name: 'housesDetail',
		component: () => import('../pages/user/tranfer/housesDetail3'),
		// meta: {
		// 	keepAlive: true,
		// 	auth: true
		// }
	},
	{
		path: '/maintain_btsw',
		name: 'maintain_btsw',
		component: () => import('../pages/maintain/maintain_btsw')
	},
	// {
	// 	path: '/pdfView2', 
	// 	name: 'pdfView2',
	// 	component: () => import('../pages/pdfView/pdfView2')
	// },
	{
		path: '/shareZf',
		name: 'shareZf',
		component: () => import('@/pages/share/shareZf'),
		meta: {
			auth: true
		}
	}, {
		path: '/list_tlxx',
		name: 'list_tlxx',
		component: ( ) => import( '@/pages/tlxx/list_tlxx' ),
		meta: {
			auth: true
		}
	}, {
		path: '/registerReport',
		name: 'registerReport',
		component: ( ) => import( '@/pages/report/registerReport' ),
	}, {
		path: '/vsitReport',
		name: 'vsitReport',
		component: ( ) => import( '@/pages/report/vsitReport' ),
	}, {
		path: '/workReport',
		name: 'workReport', 
		component: ( ) => import( '@/pages/report/workReport' ),
	}, {
		path: '/ycxxDevice',
		name: 'ycxxDevice', 
		component: ( ) => import( '@/pages/ext-device/ycxxDevice' ),
	},{
		path: '/goPosPay',
		name: 'goPosPay',
		component: ( ) => import( '@/pages/pay/goPosPay' ),
	}
	,
	{
		path: '/list_jghs',
		name: 'list_jghs',
		component: ( ) => import( '@/pages/list/list_jghs.vue' ),
	},
	{
		path: '/list_jgzhs',
		name: 'list_jgzhs',
		component: ( ) => import( '@/pages/list/list_jgzhs.vue' ),
	},
	{
		path: '/queryCqHouse',
		name: 'queryCqHouse',
		component: ( ) => import( '@/pages/dtyq/queryCqHouse.vue' ),
	},
	{
		path: '/list_jdck',
		name: 'list_jdck',
		component: ( ) => import( '@/pages/list/list_jdck.vue' ),
	},
	{
		path: '/ywbl',
		name: 'ywbl',
		component: ( ) => import( '@/pages/list/ywbl.vue' ),
	},
	{
		path: '/list_gengzheng',
		name: 'list_gengzheng',
		component: ( ) => import( '@/pages/list/list_gengzheng.vue' ),
	},
	{
		path: '/list_banjie',
		name: 'list_banjie',
		component: ( ) => import( '@/pages/list/list_banjie.vue' ),
	},
	{
		path: '/list_zongdi',
		name: 'list_zongdi',
		component: ( ) => import( '@/pages/list/list_zongdi.vue' ),
	},
	{
		path: '/yewuliucheng',
		name: 'yewuliucheng',
		component: ( ) => import( '@/pages/yewuliucheng/yewuliucheng.vue' ),
		meta: {
			keepAlive: true,
			auth: true
		}
	},
	{
		path: '/queryListInfo',
		name: 'queryListInfo',
		component: ( ) => import( '@/pages/yewuliucheng/queryListInfo.vue' ),
	},
	
	{
		path: '/list_clf_fb_delete',
		name: 'list_clf_fb_delete',
		component: ( ) => import( '@/pages/list/list_clf_fb_delete.vue' ),
	},
	{
		path: '/list_fyfh',
		name: 'list_fyfh',
		component: ( ) => import( '@/pages/cq_clf/list_fyfh.vue' ),
	},
	{
		path: '/clf_cz',
		name: 'clf_cz',
		component: ( ) => import( '@/pages/cq_clf/list_clf_cz.vue' ),
	},{
		path: '/test_zjjg',
		name: 'test_zjjg',
		component: ( ) => import( '@/pages/cq_clf/test.vue' ),
	},
	{
		path: '/fwcz_clf_cz',
		name: 'fwcz_clf_cz',
		component: ( ) => import( '@/pages/cq_clf/fwcz_clf_cz.vue' ),
	},
	{
		path: '/list_clf_zjjg',
		name: 'list_clf_zjjg',
		component: ( ) => import( '@/pages/cq_clf/list_clf_zjjg.vue' ),
		
	},
	{
		path: '/list_clf_zjwq',
		name: 'list_clf_zjwq',
		component: ( ) => import( '@/pages/cq_clf/list_clf_zjwq.vue' ),
	},
	{
		path: '/list_clf_zjwt',
		name: 'list_clf_zjwt',
		component: ( ) => import( '@/pages/cq_clf/list_clf_zjwt.vue' ),
	
	},
	{
		path: '/jjht_lb',
		name: 'list_jjht',
		component: ( ) => import( '@/pages/cq_clf/list_jjht.vue' ),
	
	},
	{
		path: '/clf_dz_yw',
		name: 'clf_dz_yw',
		component: ( ) => import( '@/pages/cq_clf/clf_dz_yw.vue' ),
	
	},
	{
		path: '/tl_datatest',
		name: 'list_tldatatest',
		component: ( ) => import( '@/pages/list/list_tldatatest.vue' ),
	
	},
	{
		path: '/detail_tldtatest',
		name: 'detail_tldtatest',
		component: ( ) => import( '@/pages/detail/detail_tldtatest.vue' ),
	
	},
	{
		path: '/qf_dz',
		name: 'list_qf_dz',
		component: ( ) => import( '@/pages/list/list_qf_dz.vue' ),
	
	},
	{
		path: '/spf_cz',
		name: 'list_spf_cz',
		component: ( ) => import( '@/pages/list/list_spf_cz.vue' ),
	
	},
	{
		path: '/bhspf_cz',
		name: 'list_bhspf_cz',
		component: ( ) => import( '@/pages/list/list_bhspf_cz.vue' ),
	
	},
	{
		path: '/qf_sl',
		name: 'list_qfba_sl',
		component: ( ) => import( '@/pages/list/list_qfba_sl.vue' ),
	
	},
	{
		path: '/spf_ba',
		name: 'list_spf_ba',
		component: ( ) => import( '@/pages/list/list_spf_ba.vue' ),
	
	},
	{
		path: '/clf_dz_yw_xq',
		name: 'clf_dz_yw_xq',
		component: ( ) => import( '@/pages/cq_clf/clf_dz_yw_xq.vue' ),
	
	},
	{
		path: '/fywt_list_deleted',
		name: 'fywt_list_deleted',
		component: ( ) => import( '@/pages/cq_clf/fywt_list_deleted.vue' ),
	
	},
	{
		path: '/zx_yw_lb',
		name: 'zx_yw_lb',
		component: ( ) => import( '@/pages/cq_clf/zx_yw_lb.vue' ),
	
	},
	{
		path: '/clf_jjht_apply',
		name: 'clf_jjht_apply',
		component: ( ) => import( '@/pages/cq_clf/clf_jjht_apply.vue' ),
	
	},
	{
		path: '/zjjg_js',
		name: 'list_zjjg_js',
		component: ( ) => import( '@/pages/cq_clf/list_zjjg_js.vue' ),
	
	},
	{
		path: '/clf_jjht',
		name: 'clf_jjht',
		component: ( ) => import( '@/pages/cq_clf/clf_jjht.vue' ),
	
	},
	{
		path: '/clf_zjjg_lx',
		name: 'clf_zjjg_lx',
		component: ( ) => import( '@/pages/cq_clf/clf_zjjg_lx.vue' ),
	
	},
	{
		path: '/list_clf_fyhy',
		name: 'list_clf_fyhy',
		component: ( ) => import( '@/pages/cq_clf/list_clf_fyhy.vue' ),
	
	},
	{
		path: '/list_clf_qbzjjg',
		name: 'list_clf_qbzjjg',
		component: ( ) => import( '@/pages/cq_clf/list_clf_qbzjjg.vue' ),
	
	},
	{
		path: '/list_search_house',
		name: 'list_search_house',
		component: ( ) => import( '@/pages/cq_clf/list_search_house.vue' ),
	
	},
	{
		path: '/list_zjjg_tj',
		name: 'list_zjjg_tj',
		component: ( ) => import( '@/pages/cq_clf/list_zjjg_tj.vue' ),
	
	},
	{
		path: '/xt_zjrb',
		name: 'xt_zjrb',
		component: ( ) => import( '@/pages/query_statistics/xt_zjrb_mx.vue' ),
	
	},
	{
		path: '/bh_sjtj',
		name: 'bh_sjtj',
		component: ( ) => import( '@/pages/query_statistics/bh_sjtj.vue' ),
	
	},
	{
		path: '/xt_sjtj',
		name: 'xt_sjtj',
		component: ( ) => import( '@/pages/query_statistics/xt_sjtj.vue' ),
	
	},
	{
		path: '/bh_zhcxtj',
		name: 'bh_zhcxtj',
		component: ( ) => import( '@/pages/query_statistics/comprehensive_query_statistics.vue' ),
	
	},
	{
		path: '/list_zjjg_cx',
		name: 'list_zjjg_cx',
		component: ( ) => import( '@/pages/cq_clf/list_zjjg_cx.vue' ),
	
	},
	{
		path: '/list_dz',
		name: 'clf_dz',
		component: ( ) => import( '@/pages/cq_clf/clf_dz.vue' ),
	
	},
	{
		path: '/kt_cx',
		name: 'kt_cx',
		component: ( ) => import( '@/pages/cq_clf/kt_cx.vue' ),
	
	},
	{
		path: '/list_spf_shqk',
		name: 'list_spf_shqk',
		component: ( ) => import( '@/pages/spf_bb/list_spf_shqk.vue' ),
	
	},
	{
		path: '/spf_bb',
		name: 'list_spf_bb',
		component: ( ) => import( '@/pages/spf_bb/list_spf_bb.vue' ),
	
	},
	{
		path: '/list_clf_zjfb',
		name: 'list_clf_zjfb',
		component: ( ) => import( '@/pages/cq_clf/list_clf_zjfb.vue' ),
	
	},
    //添加一个期房买卖合同注销退款业务的发起路由
	{
		path: '/list_qfzjjg_tk',
		name: 'list_qfzjjg_tk',
		component: ( ) => import( '@/pages/list/list_qfzjjg_tk.vue' ),
	
	},
	{
		path: '/list_fyxx',
		name: 'list_fyxx',
		component: ( ) => import( '@/pages/list/list_fyxx.vue' ),
	},
	
	{
		path: '/list_zijin_query',
		name: 'list_zijin_query',
		component: ( ) => import( '@/pages/list/list_zijin_query.vue' ),
	},
	{
		path: '/list_dt_gengzheng',
		name: 'list_dt_gengzheng',
		component: ( ) => import( '@/pages/dtyq/list_dt_gengzheng.vue' ),
	},
	{
		path: '/fywt_sq',
		name: 'fywt_sq',
		component: ( ) => import( '@/pages/cq_clf/fywt_sq.vue' ),
	},
	{
		path: '/fwwt_xq',
		name: 'fwwt_xq',
		component: ( ) => import( '@/pages/cq_clf/fwwt_xq.vue' ),
	},
	{
		path: '/fwfb_xq',
		name: 'fwfb_xq',
		component: ( ) => import( '@/pages/cq_clf/fwfb_xq.vue' ),
	},
	{
		path: '/fwfh_xq',
		name: 'fwfh_xq',
		component: ( ) => import( '@/pages/cq_clf/fwfh_xq.vue' ),
	},
	{
		path: '/fwmm_xq',
		name: 'fwmm_xq',
		component: ( ) => import( '@/pages/cq_clf/fwmm_xq.vue' ),
	},
	{
		path: '/fwmm_clf_bg',
		name: 'fwmm_clf_bg',
		component: ( ) => import( '@/pages/cq_clf/fwmm_clf_bg.vue' ),
	},
	{
		path: '/third_login_cq_pc',
		name: 'third-login-cq-pc',
		component: ( ) => import( '@/pages/thirdLogin/third-login-cq-pc.vue' ),
	},
	{
		path: '/apply_tddj',
		name: 'apply_tddj',
		component: ( ) => import( '@/pages/tddj/apply_tddj.vue' ),
	},
	{
		path: '/detaile_tddj',
		name: 'detaile_tddj',
		component: ( ) => import( '@/pages/tddj/detaile_tddj.vue' ),
	},
	{
		path: '/ycsksb',
		name: 'ycsksb',
		component: ( ) => import( '@/pages/pay/ycsksb.vue' ),
	},
	{
		path: '/hz_zjjg_lb',
		name: 'hz_zjjg_lb',
		component: ( ) => import( '@/pages/list/hz_zjjg_lb.vue' ),
	},
	{
		path: '/query_jjjg',
		name: 'query_jjjg',
		component: ( ) => import( '@/pages/jjjg/query_jjjg.vue' ),
	},

	
] 
