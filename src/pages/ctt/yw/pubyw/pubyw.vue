<template>
	<v-container fluid>
		<v-row class="mb-12">
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" v-model="selectedItems" :headers="headers" :items="dealtableItems" item-key="dwxh"
				 no-data-text="未查询到任何数据" :show-select="showSelect" :server-items-length="itemsTotal" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,30,50,100]}"
				 @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="pageNo" :items-per-page.sync="itemsPerPage"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<v-btn v-if="activeBtn == 0" class="ml-1" color="blue lighten-2" small rounded @click.stop="shenpi(item)">
							{{item.bzmc}}
						</v-btn>
						<v-btn class="ml-1" color="blue lighten-4" small rounded @click="detail(item)">
							详细
						</v-btn>
						<!-- <v-btn class="ml-1" color="blue lighten-4" small rounded @click="goYwrz(item)">
							日志
						</v-btn> -->
						<v-btn class="ml-1" color="blue lighten-4" small rounded @click="goYwjd(item)">
							进度
						</v-btn>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
						{{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
				<!-- 录入意见 -->
				<v-dialog v-model="dialog" max-width="90%">
					<v-card>
						<v-card-title class="headline">{{click_item.bzmc}}</v-card-title>
						<v-card-text>
							<v-form ref="form" v-model="valid">
								<v-textarea v-model="yjnr" placeholder="请输入意见内容" :rules="validateRules.NOEmpty" maxlength="50" :counter="50"
								 rows="3" clearable outlined></v-textarea>
							</v-form>
						</v-card-text>
						<v-card-actions>
							<v-spacer></v-spacer>
							<v-btn v-if="click_item.zt == 0 && click_item.hdwzh && click_item.hdwzh != '首活动'" color="red lighten-4" rounded
							 @click="huitui(click_item)">
								回退
							</v-btn>
							<v-btn v-if="click_item.zt == 0 && activeBtn == 0" color="blue lighten-4" rounded @click="tijiao(click_item)">
								提交
							</v-btn>
						</v-card-actions>
					</v-card>
				</v-dialog>
			</v-col>
		</v-row>
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
			<v-btn @click="resetFresh_0()">
				<span>待处理</span>
				<v-icon>mdi-clipboard-arrow-right</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_1()">
				<span>已处理</span>
				<v-icon>mdi-clipboard-check</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import {
		yw_querylist,
		yw_goDetail,
		yw_goProcess,
		yw_headers
	} from '@/apis/ctt-yw-pubyw.js'

	export default {
		data: () => ({
			//底部导航
			qhbtn: 0,
			activeBtn: 0,
			dialog: false,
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
			click_item: {}, //选中某行进行处理
			yjnr: "", //意见内容
			valid: false,
			validateRules: {
				...validateRules
			}
		}),
		created() {
			this.$ctt_dbdhl_init(this, "qhbtn", "activeBtn");
			this.ywxh = this.$route.query.ywxh;
			this.llywmc = this.$route.query.llywmc ? this.$route.query.llywmc : "";
			this.queryByPage();
		},
		computed: {
			//对数据项进行数据字典转换等出来
			dealtableItems() {
				for (let item of this.tableItems) {
					if (item.zt == 1) {
						item.ztmc = "已完成";
					} else {
						item.ztmc = "进行中";
					}
				}
				return this.tableItems;
			},

		},
		methods: {
			//改变每页多少条
			changeItemPerPage(val) {
				this.itemsPerPage = val === -1 ? this.itemsTotal : val;
				this.pageNo = 1
				this.queryByPage()
			},
			//跳转到页数
			changePageNum(val) {
				this.pageNo = val
				this.queryByPage()
			},
			// 进行中重置且刷新
			resetFresh_0() {
				this.activeBtn = 0;
				this.pageNo = 1
				this.itemsPerPage = 10;
				this.queryByPage()
			},
			// 已完成重置且刷新
			resetFresh_1() {
				this.activeBtn = 1;
				this.pageNo = 1
				this.itemsPerPage = 10;
				this.queryByPage()
			},
			//标题处理
			changeHeader(_llywmc) {
				// console.log("理论业务名称",_llywmc)
				//公共头部
				this.headers = yw_headers["first"];
				if (this.activeBtn == 1) { //动态加入办结时间
					this.headers = this.headers.concat(yw_headers["bjsj"]);
				}
				//依据不同业务组装不同显示标题及对应字段
				if (_llywmc.indexOf("预售许可新建") > -1) {
					this.headers = this.headers.concat(yw_headers["预售许可新建"]);
				} else if (_llywmc.indexOf("预售许可注销") > -1) {
					this.headers = this.headers.concat(yw_headers["预售许可注销"]);
				} else if (_llywmc.indexOf("现售许可注销") > -1) {
					this.headers = this.headers.concat(yw_headers["现售许可注销"]);
				} else if (_llywmc.indexOf("现售许可注销") > -1) {
					this.headers = this.headers.concat(yw_headers["现售许可注销"]);
				} else {
					this.headers = this.headers.concat(yw_headers["88"]);
				}
				//公共结尾
				this.headers = this.headers.concat(yw_headers[99]);
			},
			// 分页查询
			queryByPage() {
				console.log("分页时activeBtn具体值", this.activeBtn)

				this.changeHeader(this.llywmc)
				let postData = {
					zt: this.activeBtn
				};
				/**
				 * 业务查询列表
				 */
				yw_querylist(this.ywxh, this.pageNo, this.itemsPerPage, postData).then(resp => {
					this.tableItems = resp.rows;
					this.itemsTotal = resp.total ? resp.total : 0;
				});
			},
			//提交
			tijiao(item) {
				this.$refs.form.validate();
				if(this.valid){
					this.$ctt_workflow_submit(item.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
						this.resetFresh_0();
					});
				}else{
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			//回退
			huitui(item) {
				this.$refs.form.validate();
				if(this.valid){
					this.$ctt_workflow_back(item.ywxh, item.ywbh, this.yjnr).then(resp => {
						this.$message.success(this.$CT.OPER_SUCCESS);
						this.dialog = false;
						this.resetFresh_0();
					});
				}else{
					this.$message.error(this.$CT.ERR_NULL_SPYJ);
				}
			},
			// 详情
			detail(item) {
				this.$ctt_dbdhl_forBack(this, "qhbtn", "activeBtn");
				yw_goDetail(this, this.ywxh, item);
			},

			//业务日志
			goYwrz(item) {
				console.log("准备打开业务日志")
				this.$ctt_dbdhl_forBack(this, "qhbtn", "activeBtn");
				this.$ywrz(item.ywbh);
			},

			//业务进度
			goYwjd(item) {
				this.$ctt_dbdhl_forBack(this, "qhbtn", "activeBtn");
				yw_goProcess(this, this.ywxh, item);
			},

			//打开审批对话框，数据预处理
			shenpi(item) {
				this.click_item = item;
				this.dialog = true;
			}
		}
	}
</script>

<style>

</style>
