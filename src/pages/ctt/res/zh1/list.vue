<template>
	<v-container fluid>
		<template>
			<div v-if="ywxh==7953">
				<v-alert color="blue" border="left" elevation="2" colored-border dense icon="mdi-message-text">
					<strong>提示：点击幢信息卡片，可选择幢进行合并。</strong>
				</v-alert>
			</div>
		</template>
		<div class="bit-title">
			<bit-title title="业务处理"></bit-title>
		</div>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
					<v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" x-large class="primary" @click="shanchu(item)">删除</v-btn>
					<v-btn v-if="item.hdwzh != '首活动'" x-large color="primary" @click="huitui(item)">回退</v-btn>
					<v-btn v-if="item.zt == 0" x-large color="primary" @click="tijiao(item)">提交</v-btn>
					<v-btn x-large color="primary" @click="detail(item)">详情</v-btn>
				</v-card-actions>
			</v-card>
		</div>
		<!-- 可操作的资源列表(注销、变更、拆分) -->
		<template v-if="ywxh==7933 || ywxh==7943 || ywxh==7963">
			<div class="bit-title">
				<bit-title title="幢列表"></bit-title>
			</div>
			<div>
				<!-- <v-checkbox v-model="selectedItems" label="勾选合并" value="item"></v-checkbox> -->
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
							</v-col>
							<!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="总层数" v-model="item.zcs" disabled></bit-input>
							</v-col> -->
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn v-if="ywxh==7933" x-large color="primary" @click="goCancel(item)">
							注销
						</v-btn>
						<v-btn v-if="ywxh==7943" x-large color="primary" @click="goChange(item)">
							变更
						</v-btn>
						<v-btn v-if="ywxh==7963" x-large color="primary" @click="goSplit(item)">
							拆分
						</v-btn>
					</v-card-actions>
				</v-card>
			</div>
		</template>
		<v-btn v-if="ywxh==7923" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
		<v-btn v-if="ywxh==7953" color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="goMerge()">
			合并
		</v-btn>
		
		      <v-list two-line v-if="ywxh==7953">
				  <div class="bit-title">
				  	<bit-title title="幢列表"></bit-title>
				  </div>
		        <v-list-item-group v-model="selected" multiple active-class="blue darken-3">
		          <template v-for="(item,index) in ziyuanItems">
		            <v-list-item :key="index">
						
		              <template >
							<v-card class="mb-6 blue lighten-5" >
								<v-card-text class="py-0">
									<v-row>
										<v-col cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
										</v-col>
										<v-col cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
										</v-col>
										<!-- <v-col cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="总层数" v-model="item.zcs" disabled></bit-input>
										</v-col> -->
										<v-col cols="12" sm="12" md="6" lg="4">
											<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
		              </template>
		            </v-list-item>
		  
		          </template>
		        </v-list-item-group>
		      </v-list>
	</v-container>
</template>

<script>
	import {
		zy_querybycjrdwmc_all,
		zyyw_querylistBydwmc,
	} from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			ywdl: null,
			ywxh: null, //业务序号
			selectedItems:[],
			selected:[]
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			//AppBar
			if (this.ywdl == 6658 && this.ywxh == 7923) {
				this.$setAppBar("幢新建-填写")
			} else if (this.ywdl == 6658 && this.ywxh == 7928) {
				this.$setAppBar("幢新建-审核")
			} else if (this.ywdl == 6668 && this.ywxh == 7943) {
				this.$setAppBar("幢变更-填写")
			} else if (this.ywdl == 6668 && this.ywxh == 7948) {
				this.$setAppBar("幢变更-审核")
			} else if (this.ywdl == 6678 && this.ywxh == 7963) {
				this.$setAppBar("幢拆分-填写")
			} else if (this.ywdl == 6678 && this.ywxh == 7968) {
				this.$setAppBar("幢拆分-审核")
			} else if (this.ywdl == 6673 && this.ywxh == 7953) {
				this.$setAppBar("幢合并-填写")
			} else if (this.ywdl == 6673 && this.ywxh == 7958) {
				this.$setAppBar("幢合并-审核")
			} else if (this.ywdl == 6663 && this.ywxh == 7933) {
				this.$setAppBar("幢注销-填写")
			} else if (this.ywdl == 6663 && this.ywxh == 7938) {
				this.$setAppBar("幢注销-审核")
			} else {
				this.$setAppBar("幢")
			}
			this.yewuFresh();
			if(this.ywxh == 7933 || this.ywxh == 7943 || this.ywxh == 7953 || this.ywxh == 7963){
				this.ziyuanFresh();
			}
		},
		computed: {},
		methods: {
			//业务待处理列表
			yewuFresh() {
				zyyw_querylistBydwmc(this.ywxh, 'zh1', 1, 999, {
					zt: 0,
					zylx: "zh1"
				}).then(resp => {
					this.yewuItems = resp.rows
				})
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					jzhwzht: this.jzhwzht,
					zl: this.zl,
					xmmc: this.xmmc,
					zxh: this.zxh,
				}
				zy_querybycjrdwmc_all('zh1', postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			//提交
			tijiao(item) {
				this.$ctt_workflow_submit(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh();
				})
			},
			//回退
			huitui(item) {
				this.$ctt_workflow_back(item.ywxh, item.ywbh).then(resp => {
					this.$message.success(this.$CT.OPER_SUCCESS)
					this.yewuFresh();
				})
			},
			//业务删除
			shanchu(item){
				this.$ctt_deleteYw("zh1", item.ywbh, ()=>{this.yewuFresh();this.ziyuanFresh()});
			},
			// 详情
			detail(_item) {
				if (_item) {
					if (this.ywdl == 6673) { //合并
						this.$bit.router.push('/ctt/res/zh1/merge', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6678) { //拆分
						this.$bit.router.push('/ctt/res/zh1/split', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else if (this.ywdl == 6668) { //变更
						this.$bit.router.push('/ctt/res/zh1/change', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					} else {
						this.$bit.router.push('/ctt/res/zh1/yw/detail', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					}
				} else {
					this.$bit.router.push('/ctt/res/zh1/yw/detail', {
						ywdl: this.ywdl,
						ywxh: this.ywxh,
					}, true)
				}
			},
			zyDetail(_item) {
				this.$bit.router.push('/ctt/res/zh1/detail', {
					type: 'zyxx', //区分资源列表中详细和注销与变更的
					ywxh: this.ywxh,
					zxh: _item.zxh,
				}, true)
			},
			//注销
			goCancel(_item) {
				console.log('打印待注销数据:', _item)
				this.$zy_querySfql("zh1", _item).then(resp => {
					this.$bit.router.push('/ctt/res/zh1/yw/detail', {
						type: 'zyzx', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						zxh: _item.zxh,
					}, true)
				});
			},
			//变更
			goChange(_item) {
				console.log('打印待变更数据:', _item)
				this.$zy_querySfql("zh1", _item).then(resp => {
					this.$bit.router.push('/ctt/res/zh1/change', {
						type: 'zybg', //区分资源列表中详细和注销与变更的
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true)
				});
			},
			//拆分
			goSplit(_item) {
				this.$zy_querySfql("zh1", _item).then(resp => {
					this.$bit.router.push("/ctt/res/zh1/split", {
						type: 'zycf',
						ywxh: this.ywxh,
						ywdl: this.ywdl,
						item: _item,
					}, true);
				});
			},
			/**
			 * 合并
			 */
			async goMerge() {
				for(let i = 0;i<this.selected.length;i++){
					this.selectedItems.push(this.ziyuanItems[this.selected[i]])
				}
				console.log(this.selected)
				console.log(this.selectedItems)
				
				if (!this.selectedItems.length) {
					this.$message.error(this.$CT.MERGE_MESSAGE);
					return false;
				} else if (this.selectedItems.length < 2) {
					this.$message.error(this.$CT.MERGE_LESS_MESSAGE)
					return false
				} else if (this.selectedItems.length > 5) {
					this.$message.error(this.$CT.MERGE_MORE_MESSAGE);
					this.selectedItems = []
					return false
				} else {
					for (let i = 0; i < this.selectedItems.length - 1; i++) {
						if (this.selectedItems[i].zdxh && this.selectedItems[i + 1].zdxh) {
							if (this.selectedItems[i].zdxh != this.selectedItems[i + 1].zdxh) {
								this.$message.error(this.$CT.MERGE_SAMEFATHER_MESSAGE)
								this.selectedItems = []
								return false
							}
							if (this.selectedItems[i].jzhwzht != this.selectedItems[i + 1].jzhwzht) {
								this.$message.error('待合并幢建筑物状态需一致,请确认')
								this.selectedItems = []
								return false
							}
						} else {
							this.$message.error(this.$CT.MERGE_HAVEFATHER_MESSAGE)
							this.selectedItems = []
							return false
						}
					}
				}
				
				// if (this.$ctt_checkMerge(this.selectedItems, "zh1", "zdxh")) {
					// for (let i = 0; i < this.selectedItems.length - 1; i++) {
					// 	if (this.selectedItems[i].jzhwzht != this.selectedItems[i + 1].jzhwzht) {
					// 		this.$message.error('待合并幢建筑物状态需一致,请确认')
					// 		this.selectedItems = []
					// 		return false
					// 	}
					// }
					let haveRight = false; //资源是否有权利
					await this.$zy_querySfql("zh1", this.selectedItems).catch(err => {
						haveRight = true;
					});
					if (haveRight) {
						return false;
					}
					this.$store.commit('CTTYw/zy/clearOrigins')
					this.$store.commit('CTTYw/zy/setOrigins', this.selectedItems)
					this.$bit.router.push('/ctt/res/zh1/merge', {
						type: 'zyhb',
						ywdl: this.ywdl,
						ywxh: this.ywxh
					}, true)
					// this.selectedItems = []
				// }
			},
			submit() {
				this.drawer = !this.drawer;
				this.queryByPage();
			},
			clear() {
				this.jzhwzht = null;
				this.zl = null;
				this.xmmc = null;
				this.zxh = null;
			},
		}
	}
</script>

<style>
</style>
