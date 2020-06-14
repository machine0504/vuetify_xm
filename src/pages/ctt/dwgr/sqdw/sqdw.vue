<template>
	<v-container>
		<v-row>
			<v-col class="d-flex" v-for="item in listObj" :key="item.id" cols="12">
				<v-card width="80%" class="light-blue lighten-4">
					<v-card-title>{{item.name}}</v-card-title>
				</v-card>
				<v-card width="20%" class="light-blue lighten-4 d-flex align-center">
					<v-card-text class="d-flex justify-center" @click="goSqdwDetail(item)">详情</v-card-text>
				</v-card>
			</v-col>
		</v-row>
	</v-container>
</template>

<script>
	import {
		sqdw_doRefresh
	} from '../../../../apis/ctt-dwgr.js'	
	export default {
		data: () => ({
			listObj: [{
				id: 11,
				name: "单位1少时诵诗书所少时诵诗书所",
				zt: false,
				zhuxiao: false
			}, {
				id: 22,
				name: "单位2",
				zt: false,
				zhuxiao: false
			}, {
				id: 33,
				name: "单位3",
				zt: false,
				zhuxiao: false
			}, {
				id: 44,
				name: "单位4",
				zt: false,
				zhuxiao: true
			}, {
				id: 55,
				name: "单位5",
				zt: false,
				zhuxiao: false
			}],
		}),
		created() {
			// sqdw_doRefresh({}).then(resp => {
			// 	this.listObj = resp;
			// }).catch((err) => {
			// 	this.$message.error(err);
			// });
		},
		methods:{
			goSqdwDetail:function(obj){
				console.log("goSqdwDetail",obj)
				this.$router.push("/ctt/sqdw/detail?dwxh="+obj.id)
			}
		}
	}
</script>

<style>
</style>
