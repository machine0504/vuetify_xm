<template>
	<v-container class="pa-0 mt-3">
		<v-row>
			<v-col cols="3" align="center" justify="center" v-for="(item,k) in initeTypeArray" :key="k">
					<v-card width="50" height="50" :color="cardColors[k]" style="margin-bottom:2px;">
						<router-link :to="item.path">
							<v-icon color="#ffffff" size="50">{{iconNames[k]}}</v-icon>
						</router-link>
					</v-card>
				<span>{{item.name}}</span>
			</v-col>
		</v-row>
	</v-container>
</template>

<script>
	export default {
		name: "home",
		data() {
			return {
				typeArray: [
					{
						name: '幢变更-填写',
						show: true,
						path: "/ctt/res/zh1/list?ywdl=6668&ywxh=7943"
					},
					{
						name: '幢变更-审核',
						show: true,
						path: "/ctt/res/zh1/list?ywdl=6668&ywxh=7948"
					},
					// {
					// 	name: '申请单位',
					// 	show: false,
					// 	path: "/ctt/sqdw?ywxh=1110"
					// },
					// {
					// 	name: '申请个人',
					// 	show: false,
					// 	path: "/ctt/sqgr?ywxh=1120"
					// },
					// {
					// 	name: '响应单位',
					// 	show: false,
					// 	path: "/ctt/sqdw?ywxh=1130"
					// },
					// {
					// 	name: '宗地',
					// 	show: false,
					// 	path: "/ctt/zd/list"
					// },
					// {
					// 	name: '幢',
					// 	show: false,
					// 	path: "/ctt/zh/zhList"
					// },
					// {
					// 	name: '层',
					// 	show: false,
					// 	path: "/ctt/c1/list"
					// },
					// {
					// 	name: '户',
					// 	show: false,
					// 	path: "/ctt/hu/list"
					// },
					// {
					// 	name: '行政区划',
					// 	show: false,
					// 	path: "/ctt/xzqh/list"
					// },
					// {
					// 	name: '期房合同-测试',
					// 	show: false,
					// 	path: "/ctt/ht/qf?ywbh=2020020300002"
					// },
					// {
					// 	name: '现房合同-测试',
					// 	show: false,
					// 	path: "/ctt/ht/xf"
					// },
					// {
					// 	name: '合同预览',
					// 	show: false,
					// 	path: "/ctt/ht/preview"
					// },
     //                {
     //                    name: '网签自行交易合同',
     //                    show: false,
     //                    path: "/ctt/ht/clfzxjy"
     //                },
     //                {
     //                    name: '地籍区',
     //                    show: false,
     //                    path: "/ctt/djq/list"
     //                },
					// //宗地
					// {
					// 	name: '宗地新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/xjsq?ywdl=6633&ywxh=7873",
					// },
					// {
					// 	name: '宗地新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/xjsh?ywdl=6633&ywxh=7878",
					// },
					// {
					// 	name: '宗地注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/zxsq?ywdl=6638&ywxh=7883",
					// },
					// {
					// 	name: '宗地注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/zxsh?ywdl=6638&ywxh=7888",
					// },
					// {
					// 	name: '宗地变更申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/bgsq?ywdl=6643&ywxh=7893",
					// },
					// {
					// 	name: '宗地变更审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/bgsh?ywdl=6643&ywxh=7898",
					// },
					// {
					// 	name: '宗地合并申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/hbsq?ywdl=6648&ywxh=7903",
					// },
					// {
					// 	name: '宗地合并审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/hbsh?ywdl=6648&ywxh=7908",
					// },
					// {
					// 	name: '宗地拆分申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/cfsq?ywdl=6653&ywxh=7913",
					// },
					// {
					// 	name: '宗地拆分审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zd/cfsh?ywdl=6653&ywxh=7918",
					// },
					// {
					// 	name: '期转现新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/qzx/xj/sq?ywxh=8073&fywxh=6733"
					// },
					// {
					// 	name: '期转现新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/qzx/xj/sh?ywxh=8078&fywxh=6733"
					// },
					// {
					// 	name: '期转现注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/qzx/zx/sq?ywxh=8083&fywxh=6738&qzx_ywxh=6733"
					// },
					// {
					// 	name: '期转现注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/qzx/zx/sh?ywxh=8088&fywxh=6738&qzx_ywxh=6733"
					// },
					// {
					// 	name: '幢新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/xjsq?ywdl=6658&ywxh=7923",
					// },
					// {
					// 	name: '幢新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/xjsh?ywdl=6658&ywxh=7928",
					// },
					// {
					// 	name: '幢注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/zxsq?ywdl=6663&ywxh=7933",
					// },
					// {
					// 	name: '幢注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/zxsh?ywdl=6663&ywxh=7938",
					// },
					// {
					// 	name: '幢变更申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/bgsq?ywdl=6668&ywxh=7943",
					// },
					// {
					// 	name: '幢变更审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/bgsh?ywdl=6668&ywxh=7948",
					// },
					// {
					// 	name: '幢合并申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/hbsq?ywdl=6673&ywxh=7953",
					// },
					// {
					// 	name: '幢合并审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/hbsh?ywdl=6673&ywxh=7958",
					// },
					// {
					// 	name: '幢拆分申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/cfsq?ywdl=6678&ywxh=7963",
					// },
					// {
					// 	name: '幢拆分审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/zh1/cfsh?ywdl=6678&ywxh=7968",
					// },
					// // 层
					// {
					// 	name: '层新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/xjsq?ywdl=6683&ywxh=7973",
					// },
					// {
					// 	name: '层新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/xjsh?ywdl=6683&ywxh=7978",
					// },
					// {
					// 	name: '层注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/zxsq?ywdl=6688&ywxh=7983",
					// },
					// {
					// 	name: '层注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/zxsh?ywdl=6688&ywxh=7988",
					// },
					// {
					// 	name: '层变更申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/bgsq?ywdl=6693&ywxh=7993",
					// },
					// {
					// 	name: '层变更审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/bgsh?ywdl=6693&ywxh=7998",
					// },
					// {
					// 	name: '层合并申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/hbsq?ywdl=6698&ywxh=8003",
					// },
					// {
					// 	name: '层合并审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/hbsh?ywdl=6698&ywxh=8008",
					// },
					// {
					// 	name: '层拆分申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/cfsq?ywdl=6703&ywxh=8013",
					// },
					// {
					// 	name: '层拆分审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/c1/cfsh?ywdl=6703&ywxh=8018",
					// },
					// //户
					// {
					// 	name: '户新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/xjsq?ywdl=6708&ywxh=8023",
					// },
					// {
					// 	name: '户新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/xjsh?ywdl=6708&ywxh=8028",
					// },
					// {
					// 	name: '户注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/zxsq?ywdl=6713&ywxh=8033",
					// },
					// {
					// 	name: '户注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/zxsh?ywdl=6713&ywxh=8038",
					// },
					// {
					// 	name: '户变更申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/bgsq?ywdl=6718&ywxh=8043",
					// },
					// {
					// 	name: '户变更审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/bgsh?ywdl=6718&ywxh=8048",
					// },
					// {
					// 	name: '户拆分申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/cfsq?ywdl=6728&ywxh=8063",
					// },
					// {
					// 	name: '户拆分审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/cfsh?ywdl=6728&ywxh=8068",
					// },
					// {
					// 	name: '户合并申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/hbsq?ywdl=6723&ywxh=8053",
					// },
					// {
					// 	name: '户合并审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/h/hbsh?ywdl=6723&ywxh=8058",
					// },
					// //单位
					// {
					// 	name: '单位新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/xjsq?ywdl=6518&ywxh=7643",
					// },
					// {
					// 	name: '单位新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/xjsh?ywdl=6518&ywxh=7648",
					// },
					// {
					// 	name: '单位注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/zxsq?ywdl=6523&ywxh=7653",
					// },
					// {
					// 	name: '单位注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/zxsh?ywdl=6523&ywxh=7658",
					// },
					// {
					// 	name: '单位变更申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/bgsq?ywdl=6528&ywxh=7663",
					// },
					// {
					// 	name: '单位变更审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/bgsh?ywdl=6528&ywxh=7668",
					// },
					// {
					// 	name: '单位合并申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/hbsq?ywdl=6533&ywxh=7673",
					// },
					// {
					// 	name: '单位合并审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/hbsh?ywdl=6533&ywxh=7678",
					// },
					// {
					// 	name: '单位拆分申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/cfsq?ywdl=6538&ywxh=7683",
					// },
					// {
					// 	name: '单位拆分审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/dw/cfsh?ywdl=6538&ywxh=7688",
					// },
					// // 个人
					// {
					// 	name: '个人新建申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/gr/xjsq?ywdl=6543&ywxh=7693",
					// },
					// {
					// 	name: '个人新建审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/gr/xjsh?ywdl=6543&ywxh=7698",
					// },
					// {
					// 	name: '个人注销申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/gr/zxsq?ywdl=6548&ywxh=7703",
					// },
					// {
					// 	name: '个人注销审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/gr/zxsh?ywdl=6548&ywxh=7708",
					// },
					// {
					// 	name: '个人变更申请',
					// 	show: true,
					// 	path: "/ctt/ziyuan/gr/bgsq?ywdl=6553&ywxh=7713",
					// },
					// {
					// 	name: '个人变更审核',
					// 	show: true,
					// 	path: "/ctt/ziyuan/gr/bgsh?ywdl=6553&ywxh=7718",
					// },
				],
				cardColors: [
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', 
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14',
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14',
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', '#55ffff', '#005500',
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', '#55ffff', '#005500',
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', '#55ffff', '#005500'
				],
				iconNames: [
					'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
				],
				initeTypeArray: [],
			}
		},

		created() {
			for (let i = 0; this.typeArray.length > i; i++) {
				if (this.typeArray[i].show == true) {
					this.initeTypeArray.push(this.typeArray[i]);
				}
			}
		}
	}
</script>

<style scoped>
.headerImg {
	background-image: url(../../assets/home_header_bg.jpg);
	background-repeat: no-repeat; /*   背景略平铺1_1 */
	background-size: 100% 100%; /*   背景略平铺1_2 */
	-moz-background-size: 100% 100%; /*   背景略平铺1_3 */
}
</style>
