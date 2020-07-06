<template>
	<v-container class="pa-0 mt-3">
		<v-row cols="12" class="pa-6 headerImg">
			<v-col><h3 class="text-center" style="color:#ffffff">安全、高效、便捷，只为给您最优质的服务</h3></v-col>
		</v-row>
		<v-row>
			<v-col cols="4" align="center" justify="center" v-for="(item,k) in initeTypeArray" :key="k">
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
						name: '申请单位',
						show: true,
						path: "/ctt/sqdw?ywxh=1110"
					},
					{
						name: '申请个人',
						show: false,
						path: "/ctt/sqgr?ywxh=1120"
					},
					{
						name: '响应单位',
						show: true,
						path: "/ctt/sqdw?ywxh=1130"
					},
					{
						name: '宗地',
						show: true,
						path: "/ctt/zd/list"
					},
					{
						name: '幢',
						show: true,
						path: "/ctt/zh/zhList"
					},
					{
						name: '层',
						show: true,
						path: "/ctt/c1/list"
					},
					{
						name: '户',
						show: true,
						path: "/ctt/hu/list"
					},
					{
						name: '行政区划',
						show: true,
						path: "/ctt/xzqh/list"
					},
					{
						name: '期房合同',
						show: true,
						path: "/ctt/ht/qf?ywbh=2020020300002"
					},
					{
						name: '现房合同',
						show: false,
						path: "/ctt/ht/xf"
					},
					{
						name: '合同预览',
						show: false,
						path: "/ctt/ht/preview"
					},
                    {
                        name: '网签自行交易合同',
                        show: false,
                        path: "/ctt/ht/clfzxjy"
                    },
                    {
                        name: '地籍区',
                        show: true,
                        path: "/ctt/djq/list"
                    },
					{
						name: '买卖期房',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6210"
					},
					{
						name: '买卖现房',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6310"
					},
					{
						name: '转移存量房',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6110"
					},
					{
						name: '预售许可新建',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6410"
					},
					{
						name: '现售许可新建',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6510"
					},
					{
						name: '买卖抵现房',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6360"
					},
					{
						name: '期转现',
						show: true,
						path: "/ctt/zh/qzx?ywxh=123&zxh=1000001025"
					},
					{
						name: '宗地新建',
						show: true,
						path: "/ctt/ziyuan/zd/list?ywxh=6633",
					},
					{
						name: '宗地注销',
						show: true,
						path: "/ctt/ziyuan/zd/list?ywxh=6638",
					},
					{
						name: '宗地变更',
						show: true,
						path: "/ctt/ziyuan/zd/list?ywxh=6643",
					},
					{
						name: '宗地合并',
						show: true,
						path: "/ctt/ziyuan/zd/list?ywxh=6648",
					},
					{
						name: '宗地拆分',
						show: true,
						path: "/ctt/ziyuan/zd/list?ywxh=6653",
					},
					{
						name: '户变更',
						show: true,
						path: "/ctt/ziyuan/h/list?ywxh=6718"
					},
					{
						name: '单位新建',
						show: true,
						path: "/ctt/ziyuan/dw?ywxh=1110"
					},
					{
						name: '期转现新建申请',
						show: true,
						path: "/ctt/ziyuan/qzx/xj/sq?ywxh=6733"
					},
					{
						name: '宗地新建申请',
						show: true,
						path: "/ctt/ziyuan/zdxj/sq?ywxh=7873",
					},
					{
						name: '宗地新建审核',
						show: true,
						path: "/ctt/ziyuan/zdxj/sh?ywxh=7878",
					},
					{
						name: '宗地注销申请',
						show: true,
						path: "/ctt/ziyuan/zd/zx/list/sq?ywxh=7883"
					},
					{
						name: '宗地注销审核',
						show: true,
						path: "/ctt/ziyuan/zd/zx/list/sh?ywxh=7888"
					},
					{
						name: '宗地合并申请',
						show: true,
						path: "/ctt/ziyuan/zdhb/sq?ywxh=7903",
					},
					{
						name: '宗地合并审核',
						show: true,
						path: "/ctt/ziyuan/zdhb/sh?ywxh=7908",
					},
					{
						name: '宗地变更申请',
						show: true,
						path: "/ctt/ziyuan/zd/change/list/sq?ywxh=7893",
					},
					{
						name: '宗地变更审核',
						show: true,
						path: "/ctt/ziyuan/zd/change/list/sh?ywxh=7898",
					},
					{
						name: '宗地拆分申请',
						show: true,
						path: "/ctt/ziyuan/zd/split/list/sq?ywxh=7913",
					},
					{
						name: '宗地拆分审核',
						show: true,
						path: "/ctt/ziyuan/zd/split/list/sh?ywxh=7918",
					},
				],
				cardColors: [
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', '#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14','#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14','#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', '#55ffff', '#005500'
				],
				iconNames: [
					'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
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
