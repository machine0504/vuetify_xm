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
						show: false,
						path: "/ctt/ht/qf"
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
						name: '楼盘表',
						show: false,
						path: "/ctt/public/lpb"
					},
					{
						name: '存量房买卖',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6110"
					},
					{
						name: '存量房买卖(含抵押)-未实现',
						show: false,
						path: "/ctt/"
					},
                    {
                        name: '地籍区',
                        show: true,
                        path: "/ctt/djq/list"
                    },
					{
						name: '商品期房买卖',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6210"
					},
					{
						name: '商品现房买卖',
						show: true,
						path: "/ctt/yw/pubyw?ywxh=6310"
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
				],
				cardColors: [
					'#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14', '#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14','#ecb620', '#20c3ec', '#4520ec', '#d42aeb', '#eb2a9b', '#eb2a34', '#f06e23', '#36dd14',
				],
				iconNames: [
					'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-city','mdi-home-city','mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
					'mdi-castle', 'mdi-bank', 'mdi-factory', 'mdi-office-building', 'mdi-store', 'mdi-warehouse', 'mdi-water-well','mdi-wardrobe-outline',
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
