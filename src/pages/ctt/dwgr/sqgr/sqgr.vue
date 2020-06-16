<template>
	<v-container>
		<v-row>
			<v-col class="d-flex" v-for="item in getlistObj" :key="item.id" cols="12">
				<v-card width="80%" class="light-blue lighten-5">
					<v-card-title>{{item.grqch}}</v-card-title>
				</v-card>
				<v-card width="20%" class="light-blue lighten-4 d-flex align-center">
					<v-card-text class="d-flex justify-center" @click="goSqdwDetail(item)">详情</v-card-text>
				</v-card>
			</v-col>
		</v-row>
		<!-- 按钮区 -->
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/sqgr/xj">
			新建
		</v-btn>
	</v-container>
</template>

<script>
	import {
		zy_querybycjr
	} from '../../../../apis/ctt-dwgr.js'
	export default {
		data: () => ({
			listObj: [],
		}),
		created() {
			zy_querybycjr("gr").then(resp => {
				this.listObj = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
		},
		computed: {
			getlistObj: function() {
				return this.listObj.filter(function(item) {
					return item.issfyx == 1;
				})
			}
		},
		methods: {
			goSqdwDetail: function(obj) {
				this.$router.push("/ctt/sqgr/detail?grxh=" + obj.grxh)
			}
		}
	}
</script>

<style>
</style>
