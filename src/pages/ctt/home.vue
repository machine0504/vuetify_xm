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
					// {
					// 	name: '幢变更-填写',
					// 	show: true,
					// 	path: "/ctt/res/zh1/list?ywdl=6668&ywxh=7943"
					// },
					// {
					// 	name: '幢变更-审核',
					// 	show: true,
					// 	path: "/ctt/res/zh1/list?ywdl=6668&ywxh=7948"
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
