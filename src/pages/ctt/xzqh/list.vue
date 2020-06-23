<template>
	<v-container>
		<v-row class="mb-12">
			<v-row>
				<v-col cols="9 pb-0" class="d-flex">
					<v-text-field v-model="xzqhxh" label="输入序号,精确查询" class="mx-4" clearable="" outlined dense>
					</v-text-field>
					<v-btn class="mr-4 blue darken-3" dark @click="query()">查询</v-btn>
				</v-col>
				<!-- <v-col cols="3 pb-0" class="d-flex">
					<v-btn class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
				</v-col> -->
			</v-row>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table :headers="headers" :items="items" :search="search" :page.sync="page" :items-per-page="itemsPerPage" show-select v-model="selected"
				 item-key="xzqhxh" @page-count="pageCount = $event" no-data-text="未查询到任何数据" no-results-text="未匹配到任何信息" hide-default-footer>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goDetail(item)">
							详情
						</v-btn>
						<!-- <v-btn class="ml-2" color="blue lighten-4" small rounded @click="goChaifen(item)">
							拆分
						</v-btn> -->
						<!-- <v-checkbox class="ml-2" @click="show(item)"></v-checkbox> -->
						<!-- <v-btn v-show="merge" class="ml-2" color="blue lighten-4" small rounded >
							选择
						</v-btn> -->
						
					</template>
				</v-data-table>
				<!-- 分页区 -->
				<div class="text-center py-4">
					<v-pagination v-model="page" :length="pageCount"></v-pagination>
				</div>
			</v-col>
		</v-row>
		<!-- 按钮区 -->
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/xzqh/add">
			新建
		</v-btn>
		<!-- <v-btn color="blue darken-3" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn> -->
	</v-container>
</template>

<script>
	import {
		zy_query,
		zy_querybycjr
	} from '../../../apis/ctt-xzqh.js'
	export default {
		data: () => ({
			// merge: false,
			selected: [],
			//查询区域
			xzqhxh: "",
			//data-table控制区
			search: "",
			page: 1,
			pageCount: 0,
			itemsPerPage: 5,
			headers: [
				{
					text: '行政区划序号',
					value: 'xzqhxh',
					align: 'center',
				},
				{
					text: '省名称',
					value: 'sh1mc',
					align: 'center',
				},
				{
					text: '市名称',
					value: 'sh2mc',
					align: 'center',
				},
				{
					text: '区县名称',
					value: 'qxmc',
					align: 'center',
				},
				{
					text: '街道/乡镇名称',
					value: 'jdxzmc',
					align: 'center',
				},
				{
					text: '街坊/村名称',
					value: 'jfcmc',
					align: 'center',
				},
				{
					text: '操作',
					value: 'actions',
					align: 'center',
					sortable: false
				},
			],
			items: []
		}),
		created() {
			zy_querybycjr("xzqh").then(resp => {
				this.items = resp;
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
			query() {
				zy_query("xzqh", {
					"query": {
							xzqhxh: this.xzqhxh
					    }
				}).then(resp => {
					this.items = resp;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			goDetail: function(obj) {
				// this.$store.commit('CTTYw/zy/clearTarget')
				// this.$store.commit('CTTYw/zy/setTarget',obj)
				// this.$router.push('/ctt/xzqh/detail')
				 this.$router.push("/ctt/xzqh/detail?xzqhxh=" + obj.xzqhxh);
			},
			/**
			 * 拆分
			 */
			goChaifen(item) {
				this.$store.commit('CTTYw/zy/clearTarget')
				this.$store.commit('CTTYw/zy/setTarget',item)
				this.$router.push('/ctt/xzqh/split')
			},
			/**
			 * 合并
			 */
			goMerge(){
				if(!this.selected.length || this.selected.length < 2 ){
				    this.$message.error('待合并行政区划不能少于2个,请确认!')
					return false
				}else if(this.selected.length >= 5){
					this.$message.error("目前待合并行政区划最多为5个,请确认!");
					return false
				}else {
					// for (let i=0;i<this.selected.length-1;i++) {
					// 	if(this.selected[i].  !=this.selected[i+1].  ){
					// 		this.$message.error('待合并行政区划必须。。。,请确认!')
					// 		return false
					// 	}
					// }
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins',this.selected)
					this.$router.push('/ctt/xzqh/merge')
				}
			}
		}
	}
</script>

<style>
</style>
