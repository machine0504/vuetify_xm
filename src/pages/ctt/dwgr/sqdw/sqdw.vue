<template>
	<v-container>
		<v-row>
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="dwqch" label="输入单位名称,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="query()">查询</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table :headers="headers" :items="items" :search="search" :page.sync="page" :items-per-page="itemsPerPage"
				 item-key="dwxh" @page-count="pageCount = $event" no-data-text="未查询到任何数据" no-results-text="未匹配到任何信息"
				 hide-default-footer>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goSqdwDetail(item)">
							详情
						</v-btn>
					</template>
				</v-data-table>
				<!-- 分页区 -->
				<div class="text-center py-4">
					<v-pagination v-model="page" :length="pageCount"></v-pagination>
				</div>
			</v-col>
		</v-row>
		<!-- <v-row class="mb-12 pb-4">
			<v-col class="d-flex" v-for="item in items" :key="item.id" cols="12">
				<v-card width="80%" class="light-blue lighten-5">
					<v-card-title>{{item.dwqch}}</v-card-title>
				</v-card>
				<v-card width="20%" class="light-blue lighten-4 d-flex align-center">
					<v-card-text class="d-flex justify-center" v-on:click="goSqdwDetail(item)">详情</v-card-text>
				</v-card>
			</v-col>
		</v-row> -->
		<!-- 按钮区 -->
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/sqdw/xj">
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
			//查询区域
			dwqch: "",
			//data-table控制区
			search: "",
			page: 1,
			pageCount: 0,
			itemsPerPage: 5,
			headers: [{
					text: '单位序号',
					value: 'dwxh',
					align: 'center',
					filterable: false
				},
				{
					text: '单位名称',
					value: 'dwqch',
					align: 'center',
				},
				{
					text: '单位类别',
					value: 'dwlb',
					align: 'center',
					filterable: false
				},
				{
					text: '证件类别',
					value: 'zjlb',
					align: 'center',
					filterable: false
				},
				{
					text: '证件号码',
					value: 'zjhm',
					align: 'center',
					filterable: false
				},
				{
					text: '操作',
					value: 'actions',
					align: 'center',
					sortable: false,
				},
			],
			items: []
		}),
		created() {
			zy_querybycjr("dw").then(resp => {
				this.listObj = resp;
				this.items = resp;
			}).catch((err) => {
				this.$message.error(err);
			});
		},
		computed: {
			// getlistObj: function() {
			// 	return this.items.filter(function(item) {
			// 		return item.issfyx == 1;
			// 	})
			// }
		},
		methods: {
			query() {
				zy_querybycjr("dw", {
					dwqch: this.dwqch
				}).then(resp => {
					this.listObj = resp;
					this.items = resp;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			goSqdwDetail: function(obj) {
				console.log("goSqdwDetail", obj)
				this.$router.push("/ctt/sqdw/detail?dwxh=" + obj.dwxh)
			}
		}
	}
</script>

<style>
</style>
