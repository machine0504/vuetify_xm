<template>
	<div class="page-my-houses pa-3" v-if="!isLoad">
		<!-- 按钮 -->
		<div class="btn-div">
			<v-btn dark color="cyan" to="entry">
				<v-icon dark size="20">mdi-pencil</v-icon>
				<span>手动录入</span>
			</v-btn>
		</div>

		<!-- 房屋列表 -->
		<div class="houses-list-div">
			<v-row>
				<v-col cols="12" sm="12" md="6" lg="4" v-for="(house, index) in housesData" :key="'index1_'+index">
					<v-card>
						<v-card-title class="pa-2">房屋1</v-card-title>
						<v-card-text class="pa-2">
							<bit-input disabled auto-grow label="房屋坐落" :value="house.h[0].zl"></bit-input>
							<bit-input disabled auto-grow label="权利人" :value="returnQlrFn(house.qlr)"></bit-input>
							<bit-input disabled auto-grow label="建筑面积" :value="house.h[0].jzmj+''" suffix="㎡"></bit-input>
						</v-card-text>
						<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;"><v-btn large color="primary" @click="goSellerFn1(house)">出售此房</v-btn></v-card-actions>
					</v-card>
				</v-col>
				<v-col cols="12" sm="12" md="6" lg="4" v-for="(house, index) in housesData" :key="'index2_'+index">
					<v-card>
						<v-card-title class="pa-2">房屋2</v-card-title>
						<v-card-text class="pa-2">
							<bit-input disabled auto-grow label="房屋坐落" :value="house.h[0].zl"></bit-input>
							<bit-input disabled auto-grow label="权利人" :value="returnQlrFn(house.qlr)"></bit-input>
							<bit-input disabled auto-grow label="建筑面积" :value="house.h[0].jzmj+''" suffix="㎡"></bit-input>
						</v-card-text>
						<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;"><v-btn large color="primary" @click="goSellerFn2(house)">出售此房</v-btn></v-card-actions>
					</v-card>
				</v-col>
			</v-row>
		</div>
	</div>
</template>
<script>
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {
			isLoad: true,
			housesData: []
		};
	},
	async mounted() {
		await this.$loading.show();
		await this.getHouseInfoFn();
		await this.$loading.hide();
	},
	methods: {
		//获取房屋信息
		async getHouseInfoFn() {
			await this.$api.searchHouse({}).then(async res=>{
				this.housesData = res.fwxx;
				this.isLoad = false;
				await this.$loading.hide();
			})
		},
		//返回权利人
		returnQlrFn(qlr){
			let qlrStr = '';
			qlr.forEach((val,index)=>{
				qlrStr += (index>0?', ':'') + val.grqch
			});
			return qlrStr;
		},
		//出售房屋 //抵押2031 //不抵押2011 皖(2018)铜陵市不动产权第0038160号
		goSellerFn1(house){
			this.$bit.router.push('/seller',{djywzmzsh:encodeURIComponent(house.qlr[0].djywzmzsh),ywxh:2031})
		},
		goSellerFn2(house){
			this.$bit.router.push('/seller',{djywzmzsh:encodeURIComponent(house.qlr[0].djywzmzsh),ywxh:2011})
		}
	}
};
</script>
<style scoped lang="scss">
.btn-div {
	margin-bottom: 5px;
	display: flex;
	justify-content: flex-end;
	align-items: center;
}
.dialog-entry-container {
	background-color: rgba(0, 0, 0, 0.33);
	width: 100%;
	height: 100%;
	padding: 76px 12px;
	border-radius: 4px;
	overflow: hidden;
	.dialog-entry-div {
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
</style>
