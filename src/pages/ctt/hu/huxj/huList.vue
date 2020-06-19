<template>
	<v-container>
		<v-row>
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="hxh" label="输入户序号,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="query()">查询</v-btn>
			</v-col>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table :headers="headers" :items="items" :search="search" :page.sync="page" :items-per-page="itemsPerPage"
				 item-key="dwxh" @page-count="pageCount = $event" no-data-text="未查询到任何数据" no-results-text="未匹配到任何信息" hide-default-footer>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goDetail(item)">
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
		<!-- 按钮区 -->
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/huxj">
			新建
		</v-btn>
	</v-container>
</template>

<script>
	import {
		zy_querybycjr
	} from '../../../../apis/ctt-hu.js'
	export default {
		data: () => ({
			//查询区域
			hxh: "",
			//data-table控制区
			search: "",
			page: 1,
			pageCount: 0,
			itemsPerPage: 5,
			// headers: [{
			// 		text: '个人序号',
			// 		value: 'grxh',
			// 		align: 'center',
			// 		filterable: false
			// 	},
			// 	{
			// 		text: '姓名',
			// 		value: 'grqch',
			// 		align: 'center',

			// 	},
			// 	{
			// 		text: '证件类别',
			// 		value: 'zjlb',
			// 		align: 'center',
			// 		filterable: false
			// 	},
			// 	{
			// 		text: '证件号码',
			// 		value: 'zjhm',
			// 		align: 'center',
			// 		filterable: false
			// 	},
			// 	{
			// 		text: '操作',
			// 		value: 'actions',
			// 		align: 'center',
			// 	},
			// ],
			headers: [
				// {
				//     text: '序号',
				//     align: 'start',
				//     sortable: false,
				//     value: 'xh',
				// },
				{
					text: '户序号',
					value: 'hxh',
					align: 'center',
				},
				// {
				// 	text: '幢序号',
				// 	value: 'zxh',
				// 	align: 'center',
				// },
				{
					text: '期现房',
					value: 'qxfmc',
					align: 'center',
				},
				// {
				// 	text: '户登记单元代码',
				// 	value: 'hdjdydm',
				// 	align: 'center',
				// },
				// {
				// 	text: '户编码',
				// 	value: 'fbm',
				// 	align: 'center',
				// },
				// {
				// 	text: '户号',
				// 	value: 'hh',
				// 	align: 'center',
				// },
				// {
				// 	text: '起始层',
				// 	value: 'qsc',
				// 	align: 'center',
				// },
				// {
				// 	text: '单元',
				// 	value: 'dy',
				// 	align: 'center',
				// },
				// {
				// 	text: '室号/部位',
				// 	value: 'fh',
				// 	align: 'center',
				// },
				{
					text: '坐落',
					value: 'zl',
					align: 'center',
				},
				{
					text: '建筑结构',
					value: 'jzjg',
					align: 'center',
				},
				{
					text: '规划用途',
					value: 'ghyt',
					align: 'center',
				},
				{
					text: '建筑面积',
					value: 'jzmj',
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
			zy_querybycjr("h").then(resp => {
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
				zy_querybycjr("h", {
					hxh: this.hxh
				}).then(resp => {
					this.items = resp;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			goDetail: function(obj) {
				console.log("goDetail", obj)
				const postDat = {
					ywbh: obj.ywbh,
					hxh: obj.hxh
				};
				this.$router.push({ name: 'ctt-hudetail', params: postDat});
			}
		}
	}
</script>

<style>
	.fab2 {
			bottom: calc(72px + 72px) !important;
		}
</style>
