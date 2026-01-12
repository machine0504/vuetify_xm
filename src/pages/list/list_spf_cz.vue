<template>
	<div class='yewu-box'>
		<div class="search-area" ref="searchRef">
			<div class='search' ref='search'>
				<div class="r">
					<bit-input class="search-input" placeholder="项目名称" v-model='query.xmmc' auto-grow></bit-input>
					<bit-date class="search-input" label="到账时间" auto-grow v-model="query.jysj" :today="false"></bit-date>
					<v-btn @click="searchDataFn" class="mb-1 ml-2 mt-1" color="primary">
						<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</div>
		<div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				:headers="headers"
				:items="listData"
				hide-default-footer
				fixed-header
				disable-pagination
				:height="resultRefH-1"
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				disable-filtering
				disable-sort
			>
				<template v-slot:item.cjsj="{ item }">
					<span>{{$bit.bitDateFormat(item.cjsj)}}</span>
				</template>
				<template v-slot:item.btns="{item}">
					<div style="text-align:right">
						<v-btn v-if="ywxh!=821155&&ywxh!=820767&&versionType.indexOf('济源')<0" @click='apply(item)' class="ml-1 l0" color="primary">
							发起冲正
						</v-btn>
						<v-btn v-if="versionType.indexOf('北海')<0&&versionType.indexOf('济源')<0" @click='showdialog(item)' class="ml-1 l0" color="primary">
							发起调账
						</v-btn>

						<v-btn v-if="ywxh == 820770" @click='showdialog(item)' class="ml-1 l0" color="primary">
							发起调账
						</v-btn>
                       
						<v-btn v-if="ywxh!=821155&&(versionType.indexOf('北海')>=0||versionType.indexOf('济源')>=0)" @click='applytz(item)' class="ml-1 l0" color="primary">
							发起调账
						</v-btn>

						<v-btn v-if="ywxh!=821155&&(versionType.indexOf('北海')>=0||versionType.indexOf('济源')>=0)"  @click='applybhcz(item)' class="ml-1 l0" color="primary">
							发起退款
						</v-btn>

						<!-- 发起拆分按钮：仅sm为不明款时可用 -->
						<v-btn v-if="ywxh==821155&&versionType.indexOf('北海')>=0" :disabled="item.yjnr=='主账户不明款流水拆分子流水'" @click='openSplitDialog(item)' class="ml-1 l0" color="primary">
							发起拆分
						</v-btn>
					</div>
				</template>
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
			</v-data-table>
		</div>

		<!-- 调账弹窗 -->
		<v-dialog v-model="jianguan" max-width="99%">
			<v-form ref="form_zjjg" lazy-validation>
				<v-card>
					<v-card-title class="headline">
						请先填写调账信息
					</v-card-title>
					<v-card-text>
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select
									label="资金类别"
									v-model="zzlb"
									:items="zzlbinfo"
									itemText="text"
									itemValue="value"
									:noDefault='true'
									:rules="formRules.NOEmpty"
								></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input
									auto-grow
									uppercase
									label="合同号"
									v-model="hth"
									:rules="formRules.NOEmpty"
								></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions>
						<v-spacer></v-spacer>
						<v-btn class='huituianniu' color="#f54743" rounded @click="jianguan=false;hth=''">
							取消
						</v-btn>
						<v-btn class='tijiaoanniu' color="#f54743" rounded @click="applyTZ">
							确定
						</v-btn>
					</v-card-actions>
				</v-card>
			</v-form>
		</v-dialog>

		<!-- 优化后的不明款拆分弹窗（字段上下排版） -->
		<v-dialog v-model="splitDialog" max-width="700px">
			<v-form ref="splitFormRef" lazy-validation>
				<v-card>
					<v-card-title class="headline">
						不明款拆分（原金额：{{splitOriginAmount}} 元）
					</v-card-title>
					<v-card-text class="pb-0">
						<!-- 拆分明细列表（v-card格式+字段上下排版） -->
						<div class="split-list">
							<!-- 动态拆分行（每个行一个v-card，字段上下排版） -->
							<v-card 
								class="split-item-card mb-3" 
								elevation="1"
								v-for="(item, index) in splitDetails" 
								:key="index"
							>
								<v-card-text class="pa-3 m-0">
									<!-- 序号 + 操作区（顶部） -->
									<div class="d-flex justify-space-between align-center mb-2">
										<div class="font-weight-medium">拆分项 {{index + 1}}</div>
										<v-btn 
											class='huituianniu'
											color="error" 
											size="small"
											:disabled="splitDetails.length <= 1"
											@click="removeSplitItem(index)"
										>
											<span class="ml-1">减少拆分</span>
										</v-btn>
                                   
									</div>
									
									<!-- 金额输入框（上） -->
									<div class="mb-3">
										<bit-input
											auto-grow
											label="拆分金额(元)"
											v-model.number="item.cfje"
											type="number"
											min="0.01"
											step="0.01"
											:rules="[
												v => !!v || '金额不能为空',
												v => v > 0 || '金额必须大于0',
												v => checkTotalAmount() || `总金额需等于原金额(${splitOriginAmount}元)`
											]"
											style="width: 100%;"
										></bit-input>
									</div>
									
									<!-- 说明输入框（下） -->
									<div>
										<bit-input
											auto-grow
											label="拆分说明"
											v-model="item.sm"
											:rules="[v => !!v || '说明不能为空']"
											placeholder="请填写资金类别、项目、合同号等信息"
											style="width: 100%;"
										></bit-input>
									</div>
								</v-card-text>
							</v-card>
						</div>

						<!-- 金额校验提示 -->
						<div v-if="!checkTotalAmount()" class="mt-2 text-red-500 text-sm">
							⚠️ 当前总拆分金额（{{getTotalSplitAmount()}}元）与原金额（{{splitOriginAmount}}元）不一致
						</div>

						<!-- 添加/减少拆分按钮组 -->
						<div class="mt-4 d-flex align-center">
							<v-btn 
								class="add-split-btn" 
								color="primary" 
								icon="mdi-plus-circle" 
								@click="addSplitItem"
							>
								<span class="ml-1">添加拆分行</span>
							</v-btn>
						</div>
					</v-card-text>

					<v-card-actions>
						<v-spacer></v-spacer>
						<v-btn class='huituianniu' color="#f54743" rounded @click="closeSplitDialog">
							取消
						</v-btn>
						<v-btn class='tijiaoanniu' color="#f54743" rounded @click="submitSplit" :disabled="!checkTotalAmount()">
							提交拆分
						</v-btn>
					</v-card-actions>
				</v-card>
			</v-form>
		</v-dialog>
	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'list_spf_cz',
	components: {},
	data() {
		return {
			versionType: window.baseConfig.versionType,
			formRules,
			ywbh: "",
			zt: 0,
			listData: [],
			resultRefH: 0,
			headers: [
				{ text: '监管银行', align: 'center', value: 'jgyh' },
				{ text: '监管账户 ', align: 'center', value: 'zzh' },
				{ text: '银行流水号', align: 'center', value: 'yhjylsh' },
				{ text: '交易时间', align: 'center', value: 'jysj' },
				{ text: '本次到账金额', align: 'center', value: 'bcdzje' },
				{ text: '项目名称', align: 'center', value: 'xmmc' },
				{ text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
			],

			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			pageInfo: {
				currPageNo: 1,
				pageSize: 20,
			},
			listLoad: false,
			isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			lsShow: false,
			showLIstMore: false,
			data: {},
			hth: '',
			jianguan: false,
			zzlbinfo: [{ text: '自有款', value: 0 }, { text: '公积金', value: 1 }, { text: '商业贷款', value: 2 }],
			zzlb: null,
			ywxh: '',
			query: {},

			// 拆分相关变量
			splitDialog: false, 
			splitOriginAmount: 0, 
			splitOriginFlowNo: '', 
			splitDetails: [{ cfje: '', sm: '' }]
		}
	},
	async created() {
		this.searchFndata()
	},
	async mounted() {
		this.$refs.resultRef.style.height = `calc(100% - ${60}px)`
		this.resultRefH = this.$refs.resultRef.offsetHeight
		this.ywxh = this.$route.query.ywxh
	},
	methods: {
		searchFndata() {
			this.searchFn()
		},
		searchDataFn() {
			this.$loading.show()
			this.searchFn()
		},
		pullLoadingFn() { },
		async searchFn() {
			this.listData = []
			try {
				const res = await this.$http.post('/spfzjjg/loadZzhBmkls', { ...this.query })
				this.listData = res
			} catch (err) {
				this.$message.error('查询失败：' + err.message)
			} finally {
				this.$loading.hide()
			}
		},
		apply(item) {
			this.$confirm(`是否发起冲正?`, [
				{ text: '取消' },
				{
					text: '确定', onPress: () => {
						this.$loading.show()
						this.$http.post('/spfzjjg/doZzhTksq', { yhjylsh: item.yhjylsh }).then(res => {
							this.$message.success('冲正完成')
							this.searchFn()
						}).catch(err => {
							this.$message.error('冲正失败：' + err.message)
						}).finally(() => {
							this.$loading.hide()
						})
					}
				}
			])
		},
		showdialog(item) {
			this.jianguan = true
			this.info = item
		},
		applyTZ() {
			if (!this.$refs.form_zjjg.validate()) {
				this.$message.error('请先填写调账信息')
				return false
			}
			this.$loading.show()
			this.$http.post('/spfzjjg/saveSpfTzjg', {
				yhjylsh: this.info.yhjylsh,
				zrfhtbah: this.hth,
				zzlb: this.zzlb
			}).then(res => {
				this.$message.success('调整完成')
				this.jianguan = false
				this.hth = ''
				this.zzlb = null
				this.searchFn()
			}).catch(err => {
				this.$message.error('调账失败：' + err.message)
			}).finally(() => {
				this.$loading.hide()
			})
		},
		applytz(item) {
			let data = {
				ywxh: 820780,
				hd: {
					cjrdwmc: this.grInfo.dwinfo.dwqch,
					cjrdwxh: this.grInfo.dwinfo.dwxh,
					cjrmc: this.grInfo.grqch,
					cjrxh: this.grInfo.grxh,
					ywxlxh: 820775
				},
				jylsh: item.yhjylsh,
				tzxx: [],
			}
			this.$loading.show()
			this.$http.post('/spfzjjg/saveYszjjgBmkTzSq', { ...data }).then(res => {
				this.$bit.router.push('/detail_zjjgcz', { ywbh: res, ywxh: 820780 });
			}).catch(err => {
				this.$message.error('调账发起失败：' + err.message)
			}).finally(() => {
				this.$loading.hide()
			})
		},
		applybhcz(item) {
			let data = {
				ywxh: 820810,
				hd: {
					cjrdwmc: this.grInfo.dwinfo.dwqch,
					cjrdwxh: this.grInfo.dwinfo.dwxh,
					cjrmc: this.grInfo.grqch,
					cjrxh: this.grInfo.grxh,
					ywxlxh: 820805
				},
				jylsh: item.yhjylsh,
			}
			this.$loading.show()
			this.$http.post('/spfzjjg/saveYszjjgBmkTzSq', { ...data }).then(res => {
				this.$bit.router.push('/detail_zjjgcz', { ywbh: res, ywxh: 820810 });
			}).catch(err => {
				this.$message.error('退款发起失败：' + err.message)
			}).finally(() => {
				this.$loading.hide()
			})
		},

		// ========== 拆分功能 ==========
		openSplitDialog(item) {
			this.splitOriginAmount = item.bcdzje 
			this.splitOriginFlowNo = item.yhjylsh 
			this.splitDetails = [{ cfje: '', sm: '' }]
			this.splitDialog = true
		},
		closeSplitDialog() {
			this.splitDialog = false
			if (this.$refs.splitFormRef) {
				this.$refs.splitFormRef.reset()
			}
			this.splitDetails = [{ cfje: '', sm: '' }]
		},
		addSplitItem() {
			this.splitDetails.push({ cfje: '', sm: '' })
		},
		removeSplitItem(index) {
			if (this.splitDetails.length <= 1) {
				this.$message.warning('至少保留1条拆分记录')
				return
			}
			this.splitDetails.splice(index, 1)
		},
		getTotalSplitAmount() {
			return this.splitDetails.reduce((total, item) => {
				return total + (Number(item.cfje) || 0)
			}, 0).toFixed(2)
		},
		checkTotalAmount() {
			const total = this.getTotalSplitAmount()
			return Number(total) === Number(this.splitOriginAmount)
		},
		async submitSplit() {
			const isValid = await this.$refs.splitFormRef.validate()
			if (!isValid) {
				this.$message.error('请完善金额和说明信息')
				return
			}

			if (!this.checkTotalAmount()) {
				this.$message.error(`总金额需等于原金额(${this.splitOriginAmount}元)`)
				return
			}

			const splitParams = {
				jylsh: this.splitOriginFlowNo,
				cfxx: this.splitDetails.map(item => ({
					cfje: item.cfje,
					sm: item.sm,
				}))
			}
			try {
				this.$loading.show()
				const res = await this.$http.post('/spfzjjg/splitZzhBmkls', splitParams)
				
				this.$message.success('拆分提交成功')
				this.closeSplitDialog()
				this.searchFn()
			} catch (err) {
				this.$message.error('拆分提交失败：' + (err.message || '系统异常'))
			} finally {
				this.$loading.hide()
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.yewu-box {
	display: flex;
	flex-direction: column;
	height: 100%;
	box-sizing: border-box;
}

.search {
	background: white;
	width: 100%;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	flex-direction: column;

	.r {
		width: 80%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		padding: 0 8px;
		margin-bottom: 10px;

		.search-input {
			flex: 2;
			margin-right: 20px;
		}
	}
}

.tijiaoanniu {
	background: #1d87d1 !important;
	border-color: #1d87d1 !important;
	color: #fff;
	border-radius: 3px;
}

.huituianniu {
	background: #f54743 !important;
	border-color: #f54743 !important;
	color: #fff;
	border-radius: 3px;
}

// 拆分弹窗样式
.split-list {
	max-height: 400px;
	overflow-y: auto;
	padding-right: 4px;
}

// 拆分项卡片样式
.split-item-card {
	.bit-input {
		margin-bottom: 0 !important;
	}
}

// 添加拆分行按钮样式
.add-split-btn {
	margin-left: 16px !important; // 左边距
	background: #2196f3 !important; // 背景色
	color: #fff !important;
	border-radius: 4px !important;
	padding: 8px 16px !important;
    width: 100px;
	&:hover {
		background: #1976d2 !important;
	}
}
// 添加拆分行按钮样式
.j-split-btn {
	margin-left: 16px !important; // 左边距
	background: #2196f3 !important; // 背景色
	color: #fff !important;
	border-radius: 4px !important;
	padding: 8px 16px !important;
    width: 100px;
	&:hover {
		background: #1976d2 !important;
	}
}

// 滚动条优化
.split-list::-webkit-scrollbar {
	width: 6px;
}
.split-list::-webkit-scrollbar-thumb {
	background: #e0e0e0;
	border-radius: 3px;
}

// 提示文字样式
.text-red-500 {
	font-size: 12px;
	line-height: 1.4;
	margin-bottom: 8px;
	display: block;
	padding-left: 16px;
}
</style>