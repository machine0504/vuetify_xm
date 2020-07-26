<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="ywbh_yw">
			<div class="bit-title">
				<bit-title title="业务基本信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<template>
			<div class="bit-title">
				<bit-title title="宗地信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pa-3" v-if="activeBtn == 0">
						<!-- 拆分前 -->
						<v-container fluid class="pa-0 mb-12 pb-4">
							<v-row class="pa-0 ma-0">
								<!-- 宗地信息 -->
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="宗地序号" v-model="bussinfo.zdxh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									 <bit-select label="地籍子区名称" v-model="bussinfo.djzqxh" :items="djzqxhItems" disabled item-text="djzqmc" item-value="djzqxh"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="宗地登记单元代码" v-model="bussinfo.zddjdydm" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="宗地代码" v-model="bussinfo.zddm" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="宗地特征码1" v-model="bussinfo.zdtzm1" :items="$selectList.zdtzm1" disabled item-text="dickey" item-value="dicvalue"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="宗地特征码2" v-model="bussinfo.zdtzm" :items="$selectList.zdtzm" disabled item-text="dickey" item-value="dicvalue"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="路街巷" v-model="bussinfo.ljx" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="小区/院号" v-model="bussinfo.xqyh" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="东至" v-model="bussinfo.dz" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="西至" v-model="bussinfo.xz" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="南至" v-model="bussinfo.nz" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="北至" v-model="bussinfo.bz" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="坐落" v-model="bussinfo.zl" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" disabled item-text="dickey" item-value="dicvalue"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="宗地面积" v-model="bussinfo.zdmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="宗地用途" v-model="bussinfo.tdyt" :items="$selectList.zdyt" disabled item-text="dickey" item-value="dicvalue"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="土地等级" v-model="bussinfo.tddj" :items="$selectList.tddj" disabled item-text="dickey" item-value="dicvalue"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑总面积" v-model="bussinfo.jzzmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="容积率" v-model="bussinfo.rjl" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑密度" v-model="bussinfo.jzmd" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑限高" v-model="bussinfo.jzxg" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="要素代码" v-model="bussinfo.ysdm" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="图幅号" v-model="bussinfo.tfh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="宗地图元序号" v-model="bussinfo.zdtyxh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="宗地图元编码" v-model="bussinfo.zdtybm" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="bussinfo.shm" auto-grow disabled></bit-input>
								</v-col>
							</v-row>
						</v-container>
					</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container fluid v-if="activeBtn == 1" class="pa-0 mb-12 pb-4">
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(zdItem,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
										<v-btn  v-show="is_show_btn" absolute right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
												<v-row>
													<!-- 宗地信息 -->
													<v-col v-if="zdItem.zdxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="宗地序号" v-model="zdItem.zdxh" disabled></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="地籍子区名称" v-model="zdItem.djzqxh" :items="djzqxhItems" disabled item-text="djzqmc" item-value="djzqxh"
														:rules="validateRules.NOEmpty"></bit-select>
													</v-col>
													<v-col v-if="zdItem.zddjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="宗地登记单元代码" v-model="zdItem.zddjdydm" auto-grow disabled></bit-input>
													</v-col>
													<v-col v-if="zdItem.zddm" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="宗地代码" v-model="zdItem.zddm" auto-grow disabled></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="宗地特征码1" v-model="zdItem.zdtzm1" :items="$selectList.zdtzm1" :disabled="is_success" item-text="dickey" item-value="dicvalue"
														:rules="validateRules.NOEmpty"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="宗地特征码2" v-model="zdItem.zdtzm" :items="$selectList.zdtzm" :disabled="is_success" item-text="dickey" item-value="dicvalue"
														:rules="validateRules.NOEmpty"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="路街巷" v-model="zdItem.ljx" :rules="validateRules.NOEmpty"
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="小区/院号" v-model="zdItem.xqyh" :rules="validateRules.NOEmpty" auto-grow
														maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="东至" v-model="zdItem.dz" :rules="validateRules.NOEmpty" auto-grow
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="西至" v-model="zdItem.xz" :rules="validateRules.NOEmpty" auto-grow
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="南至" v-model="zdItem.nz" :rules="validateRules.NOEmpty" auto-grow
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="北至" v-model="zdItem.bz" :rules="validateRules.NOEmpty" auto-grow
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="坐落" v-model="zdItem.zl" :rules="validateRules.NOEmpty"
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="面积单位" v-model="zdItem.mjdw" :items="$selectList.mjdw" :disabled="is_success" item-text="dickey" item-value="dicvalue"
														:rules="validateRules.NOEmpty"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="宗地面积" v-model="zdItem.zdmj" :rules="validateRules.float2Rules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="宗地用途" v-model="zdItem.tdyt" :items="$selectList.zdyt" :disabled="is_success" item-text="dickey" item-value="dicvalue"
														:rules="validateRules.NOEmpty"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="土地等级" v-model="zdItem.tddj" :items="$selectList.tddj" :disabled="is_success" item-text="dickey" item-value="dicvalue"
														:rules="validateRules.NOEmpty"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="建筑总面积" v-model="zdItem.jzzmj" :rules="validateRules.float2Rules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="容积率" v-model="zdItem.rjl" :rules="validateRules.float2Rules"
														maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="建筑密度" v-model="zdItem.jzmd" :rules="validateRules.floatRules"
														maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="建筑限高" v-model="zdItem.jzxg" :rules="validateRules.float2Rules"
														maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="要素代码" v-model="zdItem.ysdm" :rules="validateRules.NOEmpty"
														maxlength="10" :counter="10" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="图幅号" v-model="zdItem.tfh" :rules="validateRules.NOEmpty"
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="宗地图元序号" v-model="zdItem.zdtyxh" :rules="validateRules.intMaxLength(20)"
														maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="宗地图元编码" v-model="zdItem.zdtybm" :rules="validateRules.NOEmpty"
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="说明" v-model="zdItem.shm" :rules="validateRules.NOEmpty" auto-grow
														maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
												</v-row>
										</v-expansion-panel-content>
									</v-expansion-panel>
								</v-expansion-panels>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
									添加
								</v-btn>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
									拆分
								</v-btn>
							</v-container>
						</v-form>
						<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
							<v-btn @click="resetFresh_0()">
								<span>拆分前</span>
								<v-icon>mdi-text-box</v-icon>
							</v-btn>

							<v-btn @click="resetFresh_1()">
								<span>拆分后</span>
								<v-icon>mdi-text-box-multiple</v-icon>
							</v-btn>
						</v-bottom-navigation>
				</div>
			</div>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float2Rules,
		intRules,
        intMaxLength
	} from '@/common/validate-rules'
	import {zy_queryywdetail,zySplit,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,

			bussinfo: {}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果
			djzqxhItems: [],
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				intRules,
                intMaxLength
			},
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			// 初始化地籍子区数据
			zy_querybycjrdwmc_all('djzq').then(res => {
				console.log('初始化',res)
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].djzqxh+=''
					}
					this.djzqxhItems = itemList
				}
			})

			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//获取待拆分宗地信息
					if(this.paramObj.item.zdxh){
						let obj = this.paramObj.item
						let tzm = obj.zdtzm
						obj.djzqxh +=''
						if(tzm&&tzm.length==2){
							obj.zdtzm1 = tzm.substring(0,1)
							obj.zdtzm = tzm.substring(1)
						}else{
							obj.zdtzm1 = ''
						}
						this.bussinfo = obj
						//默认将原幢信息复制两份到拆分后的幢
						let newzd1 = JSON.parse(JSON.stringify(this.bussinfo));
						newzd1.ywbh = null;
						newzd1.zdxh = null;
						newzd1.zddjdydm = null;
						newzd1.zddm = null;
						this.newItems.push(newzd1);
						let newzd2 = JSON.parse(JSON.stringify(this.bussinfo));
						newzd2.ywbh = null;
						newzd2.zdxh = null;
						newzd2.zddjdydm = null;
						newzd2.zddm = null;
						this.newItems.push(newzd2);
					}else{
						this.$message.error("列表界面至拆分详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至拆分详情界面type参数为空,请核实")
			}
		},
		watch: {

		},
		methods: {
			resetFresh_0() {
				this.activeBtn = 0
			},
			resetFresh_1() {
				this.activeBtn = 1
			},
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('zd',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.zds && resp.zds.length>0){
						let zds = resp.zds[0]
						if(zds.oldzd && zds.oldzd.length>0){
							let objList=this.fixZdtzm(zds.oldzd)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
						if(zds.zd){
							this.newItems=this.fixZdtzm(zds.zd)
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7913){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zycf'){//拆分first
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.is_success = true
					this.is_show_btn=false
				}
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newzd1 = JSON.parse(JSON.stringify(this.bussinfo));
					newzd1.ywbh = null;
					newzd1.zdxh = null;
					newzd1.zddjdydm = null;
					newzd1.zddm = null;
					this.newItems.push(newzd1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			//处理后台返回的数据中的宗地特征码字段
			fixZdtzm(lsList){
				for (let i=0;i < lsList.length;i++){
					// let obj = lsList[i]
					lsList[i].djzqxh+=''
					let tzm = lsList[i].zdtzm
					if(tzm && tzm.length==2){
						lsList[i].zdtzm1 = tzm.substring(0,1)
						lsList[i].zdtzm = tzm.substring(1)
					}else{
						lsList[i].zdtzm1 = ''
					}
				}
				return lsList
			},
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的宗地不应少于2个，请确认")
						return false
					}
					let objList = []
					for(let i=0;i<this.newItems.length;i++){
						let obj = this.newItems[i]
						if(obj.zdtzm1 && obj.zdtzm){
							obj.zdtzm = obj.zdtzm1+obj.zdtzm
						}
						objList.push(obj)
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"zds":[{
							"oldzd": [this.bussinfo],
							"zd": objList
						}]
					}
					zySplit('zd', pData).then(resp => {
						console.log(resp)
						this.ywbh_yw=resp.ywbh
						this.newItems = this.fixZdtzm(resp.zds[0].zd)
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].zdtzm
							if(tzm && tzm.length>1){
								this.newItems[i].zdtzm = tzm.substring(tzm.length - 1)
								console.log('宗地特征码2:',this.newItems[i].zdtzm)
							}
						}
						this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>
<style>
</style>
