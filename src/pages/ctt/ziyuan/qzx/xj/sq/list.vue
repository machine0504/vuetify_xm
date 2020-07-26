<template>
	<v-container fluid>
		<v-row class="mb-12">
			<v-col v-if="czBtn" cols="12 pb-0" class="d-flex">
				<v-text-field v-model="xmmc" label="输入项目名称,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="resetTable()">查询</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="tableItems" item-key="zxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,100]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<template v-if="czBtn">
							<v-btn class="ml-1" color="blue lighten-4" small rounded @click="zyDetail(item)">
								详细
							</v-btn>
							<v-btn v-if="item.jzhwzht == 2" class="ml-1" color="blue lighten-4" small rounded @click="goQzx(item)">
								期转现新建
							</v-btn>
						</template>
						<template v-if="!czBtn">
							<!-- <v-btn v-if="activeBtn == 0 && item.zt == 0 && item.hdwzh != '首活动'" class="ml-1" color="red lighten-4" small rounded
							 @click="huitui(item)">
								回退
							</v-btn> -->
							<v-btn v-if="activeBtn == 0 && item.zt == 0" class="" color="blue lighten-4" small rounded @click="tijiao(item)">
								提交
							</v-btn>
							<v-btn class="ml-1" color="blue lighten-4" small rounded @click="ywDetail(item)">
								详细
							</v-btn>
						</template>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
						{{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
			</v-col>
		</v-row>
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
			<v-btn @click="fresh()">
				<span>幢列表</span>
				<v-icon>mdi-locker-multiple</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_0()">
				<span>填写</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_1()">
				<span>反馈</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		zyyw_querylistBydwmc,
		zy_querybycjrdwmc
	} from '@/apis/ctt-yw/zy.js';
	export default {
		data: () => ({
			//底部导航
			activeBtn: -1,
			qhbtn: -1,
			//查询区域
			xmmc: null,
			//data-table控制区
			//数据总条数
			itemsTotal: 0,
			//每页数据量
			itemsPerPage: 10,
			//当前页号
			pageNo: 1,
			//每页展现的具体数据
			tableItems: [],

			showSelect: false,
			selectedItems: [],
			headers: null,
			//业务序号 ywxh
			fywxh: null,
			ywxh: null,
			//操作按钮显示
			czBtn: true, //发起业务，操作按钮的控制显示

		}),
		created() {
			this.$ctt_dbdhl_init(this,"qhbtn","activeBtn");
			this.fywxh = this.$route.query.fywxh;
			this.ywxh = this.$route.query.ywxh;
			this.queryByPage()
		},
		computed: {
			//对数据项进行数据字典转换等出来
		},
		methods: {
			//改变每页多少条
			changeItemPerPage(val) {
				this.itemsPerPage = val === -1 ? this.itemsTotal : val
				this.pageNo = 1
				this.queryByPage()
			},
			//跳转到页数
			changePageNum(val) {
				this.pageNo = val
				this.queryByPage()
			},
			//宗地资源
			fresh() {
				this.activeBtn = -1
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			// 进行中重置且刷新
			resetFresh_0() {
				this.activeBtn = 0
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			// 已完成重置且刷新
			resetFresh_1() {
				this.activeBtn = 1
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			//查询条件
			resetTable() {
				this.pageNo = 1
				this.itemsPerPage = 10
				this.queryByPage()
			},
			//切换headers
			changeHeader() {
				if (this.activeBtn == -1) {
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
						{
							text: '项目名称',
							value: 'xmmc',
							align: 'center',
							filterable: false
						},
						{
							text: '楼号',
							value: 'lh',
							align: 'center',
							filterable: false
						},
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
							text: '操作',
							value: 'actions',
							align: 'center',
							sortable: false
						},
					]
				} else if (this.activeBtn == 0) {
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
							text: '操作',
							value: 'actions',
							align: 'center',
							sortable: false
						}
					]
				} else if (this.activeBtn == 1) {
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
							text: '操作',
							value: 'actions',
							align: 'center',
							sortable: false
						}
					]
				} else {
					this.$message.error("activeBtn" + this.activeBtn)
				}
			},
			// 分页查询
			queryByPage() {
				console.log("分页时activeBtn具体值", this.activeBtn)
				this.changeHeader()
				this.tableItems = []
				if (this.activeBtn == -1) {
					this.czBtn = true
					let postData = {
						// jzhwzht: "2",
						xmmc: this.xmmc
					}
					//幢列表查询，期幢、现幢都进行查询
					zy_querybycjrdwmc('zh1', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				} else {
					/**
					 * 业务查询列表
					 */
					this.czBtn = false
					let ywxh = null;
					let postData = {}
					//填写步骤，查询进行中zt=0，可以提交
					if (this.activeBtn == 0) {
						ywxh = this.ywxh;
						postData.zt = this.activeBtn
					} else {
						ywxh = this.fywxh;
					}
					//反馈，查询所有，但是不能操作
					zyyw_querylistBydwmc(ywxh, 'zh1', this.pageNo, this.itemsPerPage, postData).then(resp => {
						this.tableItems = resp.rows
						this.itemsTotal = resp.total ? resp.total : 0
					})
				}

			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.resetFresh_0()
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.resetFresh_0()
				})
			},
			//资源列表详情
			zyDetail(_item) {
				this.$store.commit('CTTYw/base/setObj', _item)
				this.$router.push('/ctt/ziyuan/qzx/xj/sq/zhDetail')
			},
			//以业务为主，查看相关资源
			ywDetail(ywItem) {
				this.$ctt_dbdhl_forBack(this,"qhbtn","activeBtn");
				this.$bit.router.push('/ctt/ziyuan/qzx/xj/qzxDetail', {
					ywbh: ywItem.ywbh,
					ifEdit: this.activeBtn == 0 ? true : false,//申请界面，填写步骤可以编辑
				}, true)
			},
			/**
			 * 对某幢进行期转现操作
			 */
			goQzx(item) {
				this.$zy_querySfql("zh1",item).then(resp => {
					this.$ctt_dbdhl_forBack(this,"qhbtn","activeBtn");
					this.$bit.router.push('/ctt/ziyuan/qzx/xj/qzxDetail', {
						ywxh: this.ywxh,
						ifEdit: true ,//首次期转现，可以编辑
						zxh: item.zxh,
					}, true)
				});
			},
		}
	}
</script>

<style>
	.btnzIndex {
		z-index: 5 !important
	}
</style>
