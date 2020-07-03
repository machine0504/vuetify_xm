<template>
	<v-container fluid>
		<!-- 期幢 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="6">
					<div class="bit-title">
						<bit-title title="期幢"></bit-title>
					</div>
					<v-card v-if="zhxx" class="pa-3">
						<v-row>
							<!-- 楼栋信息 -->
							<v-col class="py-0" cols="12" sm="6">
								<bit-input label="幢序号" v-model="zhxx.zxh" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6">
								<bit-select label="建筑物状态" v-model="zhxx.jzhwzht" item-text="text" item-value="value" :items="qxfItems" disabled></bit-select>
							</v-col>
						</v-row>
					</v-card>
				</v-col>
				<v-col class="py-0 mt-2" cols="12" sm="6">
					<v-form ref="form" v-model="valid_zh">
						<div class="bit-title">
							<bit-title title="现幢"></bit-title>
						</div>
						<v-card v-if="zhxx" class="pa-3">
							<v-row>
								<!-- 楼栋信息 -->
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢序号" v-model="zhxx_xf.zxh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="建筑物状态" v-model="zhxx_xf.jzhwzht" item-text="text" item-value="value" :items="qxfItems"
									 disabled></bit-select>
								</v-col>
							</v-row>
						</v-card>
					</v-form>
				</v-col>
			</v-row>
		</v-container>
		<!-- 期幢-户列表 -->

		<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="期户"></bit-title>
					</div>
					<v-expansion-panels>
						<v-expansion-panel v-show="!huItem._is_chaifen && !huItem._is_hebing" v-for="(huItem,i) in oldHuList" :key="i"
						 active-class="">
							<v-row>
								<v-col v-show="!huItem._is_chaifen" class="pa-0 " cols="2" sm="2">
									<v-checkbox class="d-block ml-8" v-model="huItem._check">
									</v-checkbox>
								</v-col>
								<v-col class="pa-0 " cols="10" sm="10">
									<v-expansion-panel-header>户序号{{huItem.hxh}}
										<v-btn v-show="!huItem._check" float max-width="50" right class="ml-12 blue lighten-1 float-right" rounded
										 dark @click.stop="bianGeng(i,huItem)">变更</v-btn>
									</v-expansion-panel-header>
								</v-col>

							</v-row>
							<v-expansion-panel-content>
								<v-card class="light-blue lighten-5">
									<v-row>
										<!-- 户信息 -->
										<v-col class="py-0" cols="12" sm="6">
											<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6">
											<bit-input label="户登记单元代码" v-model="huItem.hdjdydm" auto-grow disabled></bit-input>
										</v-col>
									</v-row>
								</v-card>
							</v-expansion-panel-content>
						</v-expansion-panel>
					</v-expansion-panels>
					<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue lighten-1" fab fixed dark right bottom @click="hebing()">
						合并
					</v-btn>
				</v-col>
			</v-row>
		</v-container>

		<!-- 现幢-户列表 -->
		<v-container v-show="activeBtn == 2" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="现户"></bit-title>
					</div>
					<v-form ref="form2" v-model="valid_hu">
						<v-expansion-panels>
							<v-expansion-panel v-for="(huItem,i) in newHuList" :key="i" active-class="">
								<v-expansion-panel-header>
									<!-- {{huItem._oldArray?'合并来的，' + huItem._oldArray.map(item => item.hxh):huItem.biaoti}} -->
									{{huItem.biaoti}}
									<v-btn float max-width="50" right class="ml-12 blue lighten-1 float-right" rounded dark @click.stop="huanyuan(i,huItem)">还原</v-btn>
									<v-btn float max-width="50" right class="ml-2 blue lighten-1 float-right" rounded dark @click.stop="chaifen(i,huItem)">拆分</v-btn>
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-card class="light-blue lighten-5">
										<v-row>
											<!-- 户信息 -->
											<v-col class="py-0" cols="12" sm="12">
												<bit-input label="户序号" v-model="huItem.hxh" disabled></bit-input>
											</v-col>
											<v-col class="py-0" cols="12" sm="12">
												<bit-input label="户登记单元代码" v-model="huItem.hdjdydm" auto-grow disabled></bit-input>
											</v-col>
										</v-row>
									</v-card>
								</v-expansion-panel-content>
							</v-expansion-panel>
						</v-expansion-panels>
						<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="qzx()">
							保存
						</v-btn>
					</v-form>

				</v-col>
			</v-row>
		</v-container>

		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>幢</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			<v-btn>
				<span>期户</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
			<v-btn>
				<span>现户</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float3Rules,
		float6Rules,
		intRules
	} from '../../../common/validate-rules'
	import {
		getZh1ByTj,
		zh1Split
	} from '../../../apis/ctt-zh'
	import {
		zy_query,
		zy_querybycjr
	} from '../../../apis/ctt-hu.js'
	export default {
		data: () => ({
			//底部导航
			activeBtn: 1,
			//是否正在编辑
			isEditing_1: false, //期幢、期房的区域
			//是否操作成功
			is_success: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float3Rules,
				float6Rules,
				intRules
			},
			zhxx: null, //期幢
			zhxx_xf: null, //现幢
			oldHuList: [], //期幢下户的集合
			newHuList: [],
			valid_zh: false, //form表单校验结果
			valid_hu: false, //form2表单校验结果
			rows: 1, //textarea默认一行
			menu1: false, //日期组件
			qxfItems: [{
					text: '期房',
					value: 2,
				},
				{
					text: '现房',
					value: 3,
				}
			],
			zdxhItems: [],
			//新户是否操作完毕老户
			operedHxhList: []
		}),
		created() {
			//获取宗地
			console.log("created")
			this.$http.post("/businesszy/zd/query", {
					"query": {
						"issfyx": "1"
					}
				})
				.then(res => {
					this.zdxhItems = res
				});
			// 通过接口获取
			let pData = {
				"query": {}
			}
			this.$route.query.zxh = 345;
			pData.query.zxh = this.$route.query.zxh
			pData.query.issfyx = "1"
			getZh1ByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				this.zhxx = resp[0];
				console.log(this.zhxx)
				this.zhxx.jzhwzht = this.zhxx.jzhwzht + "";
				//默认将原幢信息复制两份到拆分后的幢
				this.zhxx_xf = JSON.parse(JSON.stringify(this.zhxx));
				//现房的信息修改
				this.zhxx_xf.jzhwzht = "3";
				this.zhxx_xf.zxh = null;
			});
			zy_querybycjr("h", this.pageNo, 9999, {
				zxh: this.$route.query.zxh
			}).then(resp => {
				this.oldHuList = resp.rows;
			})
		},
		watch: {

		},
		methods: {
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newZh1 = JSON.parse(JSON.stringify(this.zhxx));
					newZh1.ywbh = null;
					newZh1.zxh = null;
					newZh1.zhdjdydm = null;
					newZh1.zhbm = null;
					newZh1.zl = null;
					this.newItems.push(newZh1);
				}
			},
			/**变更
			 * @param {Object} i
			 */
			bianGeng(i, huItem) {
				console.log("变更")
				huItem._is_chaifen = true;
				let newHu1 = JSON.parse(JSON.stringify(huItem));
				newHu1.biaoti = "户序号" + newHu1.old_hxh + "-拆分"
				newHu1.old_hxh = newHu1.hxh;
				newHu1.hxh = null;
				newHu1._oldObj = huItem;
				this.newHuList.push(newHu1);
			},
			//拆分
			chaifen(i, huItem) {
				console.log("拆分")
				huItem._is_chaifen = true;
				let newHu1 = JSON.parse(JSON.stringify(huItem));
				newHu1.biaoti = "户序号" + newHu1.hxh + "-变更"
				newHu1.old_hxh = newHu1.hxh;
				newHu1.hxh = null;
				newHu1._oldObj = huItem;
				this.newHuList.push(newHu1);
			},
			//勾选
			gouXuan(i) {
				console.log("勾选", this.oldHuList[i])
				this.oldHuList[i]._check = !this.oldHuList[i]._check;
			},
			//合并
			hebing() {
				let newHu1 = null;
				for (let old of this.oldHuList) {
					if (old._check && old._is_hebing != true) {
						// old._is_hebing = true; //标记为合并
						if (!newHu1) {
							newHu1 = JSON.parse(JSON.stringify(old)); //以第一个选中的为对象进行复制
							newHu1.hxh = null;
							newHu1._oldArray = [];
						}
						newHu1._oldArray.push(old);
					}
				}
				if (!newHu1 || newHu1._oldArray.length == 1) {
					this.$message.error("请至少选中两个进行合并！");
					return false;
				}
				//标记位合并，使之隐藏
				for (let old of newHu1._oldArray) {
					old._is_hebing = true; //标记为合并
				}
				newHu1.biaoti = "户序号" + (newHu1._oldArray.map(item => item.hxh)) + "-合并";
				this.newHuList.push(newHu1);
			},
			//还原
			huanyuan(i, obj) {
				if (obj._oldObj) { //变更，拆分而来的
					obj._oldObj._is_chaifen = false;
				} else { //合并来的
					for (let old_hebing of obj._oldArray) {
						old_hebing._is_hebing = false;
						old_hebing._check = false;
					}
				}

				this.newHuList.splice(i, 1);
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			/**
			 * 保存
			 */
			qzx() {
				if (this.newHuList.length == 0) {
					this.$message.error("请操作期户列表，完成期转现！");
					return false;
				}
				//校验-户是否变更完毕
				this.operedHxhList = [];
				for (let hu of this.newHuList) {
					if (hu.old_hxh) { //变更或拆分来的
						if (this.operedHxhList.indexOf(hu.old_hxh) > -1) {
							console.log("已经包含");
						} else {
							this.operedHxhList.push(hu.old_hxh);
						}
					}else{
						for(let oldHu of hu._oldArray){
							if (this.operedHxhList.indexOf(oldHu.hxh) > -1) {
								console.log("已经包含");
							} else {
								this.operedHxhList.push(oldHu.hxh);
							}
						}
					}

				}
				if (this.operedHxhList.length !== this.oldHuList.length) {
					this.$message.error("还有户没有完成期转现！");
					return false;
				}
				console.log("初步校验通过",this.newHuList)
			}
		},
	}
</script>
<style>
</style>
