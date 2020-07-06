<template>
	<v-container>
		<v-row class="mb-12">
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="searchxx" label="输入幢序号,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="queryByPage()">查询</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示 -->
				<v-data-table class="ctt" v-model="selected" :headers="headers" :items="items" item-key="zxh" no-data-text="未查询到任何数据"
				 :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}"
				 :page.sync="pageNo" :items-per-page.sync="itemsPerPage" @update:items-per-page="changeItemPerPage" @update:page="changePageNum"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goToZhxx(item)">
							详情
						</v-btn>
						<v-btn class="ml-2" color="blue lighten-4" small rounded @click="goQzx(item)">
							期转现新建
						</v-btn>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
						{{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
				<!-- 分页区 -->
			</v-col>
		</v-row>
		<v-bottom-navigation value="0" fixed color="blue lighten-1">
			<v-btn @click="queryByPage()">
				<span>幢列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>

			<v-btn @click="shenQing()">
				<span>申请</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn @click="fanKui()">
				<span>反馈</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		getZh1ByCjr,
		getZh1ByTj
	} from '../../../../../../apis/ctt-zh'
	import {
		zy_query_fy,
		zy_querybycjr,
		zyyw_querylist
	} from '../../../../../../apis/ctt-yw/zy.js'
	export default {
		data() {
			return {
				//界面分区标记
				activeBtn: -1,
				selected: [],
				searchxx: null,
				page: 1,
				//数据总条数
				itemsTotal: 0,
				//每页数据量
				itemsPerPage: 10,
				//当前页号
				pageNo: 1,
				headers: null,
				items: [],
				ywxh: null
			}
		},
		created() {
			this.ywxh = this.$route.query.ywxh;
			this.queryByPage()
		},
		methods: {
			changeItemPerPage(val) {
				this.itemsPerPage = val === -1 ? this.itemsTotal : val;
				this.pageNo = 1
				this.queryByPage()
			},
			changePageNum(val) {
				this.pageNo = val
				this.queryByPage()
			},
			/**
			 * 幢的分页查询
			 */
			queryByPage() {
				this.headers = [{
						text: '幢序号',
						value: 'zxh',
						align: 'center'
					},
					{
						text: '建筑物状态',
						value: 'qxfmc',
						align: 'center',
						filterable: false
					},
					// {text: '幢登记单元代码', value: 'zhdjdydm',align: 'center', filterable: false},
					// {text: '幢编码', value: 'zhbm',align: 'center', filterable: false},
					// {text: '宗地序号', value: 'zdxh',align: 'center', filterable: false},
					{
						text: '宗地坐落',
						value: 'zdzl',
						align: 'center',
						filterable: false
					},
					{
						text: '项目名称',
						value: 'xmmc',
						align: 'center',
						filterable: false
					},
					// {text: '路街巷', value: 'ljx',align: 'center', filterable: false},
					// {text: '小区/院号', value: 'xqyh',align: 'center', filterable: false},
					// {text: '楼号', value: 'lh',align: 'center', filterable: false},
					{
						text: '坐落',
						value: 'zl',
						align: 'center',
						filterable: false
					},
					{
						text: '总层数',
						value: 'zcs',
						align: 'center',
						filterable: false
					},
					{
						text: '建成年代',
						value: 'jcnd',
						align: 'center',
						filterable: false
					},
					{
						text: '操作',
						value: 'actions',
						align: 'center',
						sortable: false
					},
				]
				let pData = {
					pageno: this.pageNo,
					pagesize: this.itemsPerPage,
					"query": {
						"issfyx": "1",
						"zxh": this.searchxx
					}
				}
				getZh1ByCjr(pData).then(resp => {
					this.items = resp.rows;
					this.itemsTotal = resp.total;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
			//详情
			goToZhxx(item) {
				console.log("详情跳转前", item)
				this.$store.commit('CTTYw/base/setObj', item)
				this.$router.push('/ctt/ziyuan/qzx/xj/sq/zhDetail')
			},
			/**
			 * 对某幢进行期转现操作
			 */
			goQzx(item) {
				this.$bit.router.push('/ctt/ziyuan/qzx/xj/sq/qzx', {
					ywxh: this.ywxh,
					zxh: item.zxh,
				}, true)
			},
			//申请步骤查询
			shenQing() {
				this.headers = [{
						text: '业务编号',
						value: 'ywbh',
						align: 'center'
					},
					{
						text: '创建者',
						value: "cjrmc",
						align: 'center'
					},
					{
						text: '申请时间',
						value: "cjsj",
						align: 'center'
					},
					{
						text: '办结时间',
						value: "wcsj",
						align: 'center'
					},
					{
						text: '业务状态',
						value: "ztmc",
						align: 'center'
					},
					{
						text: '步骤名称',
						value: 'bzmc',
						align: 'center'
					},
					{
						text: '坐落',
						value: 'zl',
						align: 'center'
					},
					{
						text: '操作',
						value: 'actions',
						align: 'center',
						sortable: false
					}
				]
				let postData = {
					zt: 0
				}
				zyyw_querylist("6633", 'zd', this.pageNo, this.itemsPerPage, postData).then(resp => {
					this.items = resp.rows;
					this.itemsTotal = resp.total;
				})
				// zyyw_querylist(this.ywxh, 'zh', this.pageNo, this.itemsPerPage, postData).then(resp => {
				// 	this.tableItems = resp.rows;
				// 	this.itemsTotal = resp.total ? resp.total : 0
				// })
			}
		}
	}
</script>

<style>
</style>
