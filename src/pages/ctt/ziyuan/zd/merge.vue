<template>
	<!-- 业务基本信息 -->
	<v-container fluid>
		<template v-if="ywbh_yw !=null ">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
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
		<template >
			<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
		<!-- 合并前 -->
		<v-container fluid v-if="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels :disabled="ifExpan" v-model="panel">
				<v-expansion-panel v-for="(zdItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<v-row>
							<!-- 宗地信息 -->
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="宗地序号" v-model="zdItem.zdxh"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								 <bit-select label="地籍子区名称" v-model="zdItem.djzqxh" item-text="djzqmc"
								  item-value="djzqxh" :items="djzqxhItems" disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="宗地登记单元代码" v-model="zdItem.zddjdydm" auto-grow  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="宗地代码" v-model="zdItem.zddm" auto-grow disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-select label="宗地特征码1" v-model="zdItem.zdtzm1" item-text="dickey"
								 item-value="dicvalue" :items="$selectList.zdtzm1"  disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-select label="宗地特征码2" v-model="zdItem.zdtzm" item-text="dickey"
								 item-value="dicvalue" :items="$selectList.zdtzm"  disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="路街巷" v-model="zdItem.ljx" maxlength="100" :counter="100"
								disabled  auto-grow ></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="小区/院号" v-model="zdItem.xqyh"
								maxlength="20" :counter="20" disabled  auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="东至" v-model="zdItem.dz"
								maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="西至" v-model="zdItem.xz"
								maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="南至" v-model="zdItem.nz"
								maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="北至" v-model="zdItem.bz"
								maxlength="100" :counter="100" disabled auto-grow></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="坐落" v-model="zdItem.zl"  hint="必填" persistent-hint
								maxlength="100" :counter="100" auto-grow disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-select label="面积单位" v-model="zdItem.mjdw" item-text="dickey"
								 item-value="dicvalue" :items="$selectList.mjdw"  disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="宗地面积" v-model="zdItem.zdmj"
								maxlength="15" :counter="15"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-select label="宗地用途" v-model="zdItem.tdyt" item-text="dickey"
								 item-value="dicvalue" :items="$selectList.zdyt"  disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-select label="土地等级" v-model="zdItem.tddj" item-text="dickey"
								 item-value="dicvalue" :items="$selectList.tddj"  disabled></bit-select>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="建筑总面积" v-model="zdItem.jzzmj"
								maxlength="15" :counter="15"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="容积率" v-model="zdItem.rjl"
								maxlength="5" :counter="5"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="建筑密度" v-model="zdItem.jzmd"
								maxlength="5" :counter="5"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="建筑限高" v-model="zdItem.jzxg"
								maxlength="5" :counter="5"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="要素代码" v-model="zdItem.ysdm"
								maxlength="10" :counter="10"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="图幅号" v-model="zdItem.tfh"
								maxlength="100" :counter="100"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="宗地图元序号" v-model="zdItem.zdtyxh"
								maxlength="20" :counter="20"  disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="宗地图元编码" v-model="zdItem.zdtybm"
								maxlength="100" :counter="100" disabled></bit-input>
							</v-col>
							<v-col class="py-0" cols="12" sm="6" lg="4">
								<bit-input label="说明" v-model="zdItem.shm"
								maxlength="500" :counter="500" auto-grow disabled></bit-input>
							</v-col>
						</v-row>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container fluid v-if="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="bussinfo" class=" pa-3">
					<v-row class="pa-0 ma-0">
						<!-- 宗地信息 -->
						<v-col v-if="bussinfo.zdxh" class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="宗地序号" v-model="bussinfo.zdxh"  disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="地籍子区名称" disabled v-model="bussinfo.djzqxh" item-text="djzqmc"
							 item-value="djzqxh" :rules="validateRules.NOEmpty" :items="djzqxhItems" ></bit-select>
						</v-col>
						<v-col v-if="bussinfo.zddjdydm" class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="宗地登记单元代码" v-model="bussinfo.zddjdydm" auto-grow  disabled></bit-input>
						</v-col>
						<v-col v-if="bussinfo.zddm" class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="宗地代码" v-model="bussinfo.zddm" disabled auto-grow></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="宗地特征码1" :disabled="is_success" :clearable="!is_success" v-model="bussinfo.zdtzm1" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm1" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="宗地特征码2" :disabled="is_success" :clearable="!is_success" v-model="bussinfo.zdtzm" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="路街巷" v-model="bussinfo.ljx" maxlength="100" :counter="100" :rules="validateRules.NOEmpty"
							:disabled="is_success" :clearable="!is_success" auto-grow ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="小区/院号" v-model="bussinfo.xqyh" maxlength="20" :counter="20" auto-grow
							:disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="东至" v-model="bussinfo.dz" :rules="validateRules.NOEmpty" auto-grow
							maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="西至" v-model="bussinfo.xz" :rules="validateRules.NOEmpty" auto-grow
							maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="南至" v-model="bussinfo.nz" :rules="validateRules.NOEmpty" auto-grow
							maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="北至" v-model="bussinfo.bz" :rules="validateRules.NOEmpty" auto-grow
							maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="坐落" v-model="bussinfo.zl"  :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"
							maxlength="100" :counter="100" auto-grow ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="面积单位" :disabled="is_success" :clearable="!is_success" v-model="bussinfo.mjdw" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.mjdw" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="宗地面积" v-model="bussinfo.zdmj" :rules="validateRules.float2Rules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="宗地用途" :disabled="is_success" :clearable="!is_success" v-model="bussinfo.tdyt" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdyt" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="土地等级" :disabled="is_success" :clearable="!is_success" v-model="bussinfo.tddj" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.tddj" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="建筑总面积" v-model="bussinfo.jzzmj" :rules="validateRules.float2Rules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="容积率" v-model="bussinfo.rjl" :rules="validateRules.float2Rules"
							maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="建筑密度" v-model="bussinfo.jzmd" :rules="validateRules.floatRules"
							maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="建筑限高" v-model="bussinfo.jzxg" :rules="validateRules.float2Rules"
							maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="要素代码" v-model="bussinfo.ysdm" :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"
							maxlength="10" :counter="10" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="图幅号" v-model="bussinfo.tfh" :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"
							maxlength="100" :counter="100" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="宗地图元序号" v-model="bussinfo.zdtyxh" :disabled="is_success" :clearable="!is_success" :rules="validateRules.intMaxLength(20)"
							maxlength="20" :counter="20" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="宗地图元编码" v-model="bussinfo.zdtybm" :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"
							maxlength="100" :counter="100" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="说明" v-model="bussinfo.shm" :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"
							maxlength="500" :counter="500" auto-grow ></bit-input>
						</v-col>
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="mergeSave()">合并</v-btn>
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
			<v-btn @click="resetFresh_0()">
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn @click="resetFresh_1()">
				<span>合并后</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
		</v-bottom-navigation>
		</template>
	</v-container>

</template>

<script>
	import {
			NOEmpty,
			floatRules,
			float2Rules,
			intRules,
            intMaxLength
		} from '@/common/validate-rules';
	import { zy_queryywdetail,zyMerge,zy_querybycjrdwmc_all } from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			ifExpan:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_btn_hb: false,
			bussinfo: null, //合并后
			oldItems: [], //合并前
			valid: true, //form表单校验结果
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			djzqxhItems:[],
			//校验规则
			validateRules: {
			    NOEmpty,
				floatRules,
				float2Rules,
				intRules,
                intMaxLength
			}
		}),
		computed: {
		},
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化地籍子区数据
			zy_querybycjrdwmc_all('djzq').then(res => {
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
				if(this.paramObj.type == 'zyhb'){
					//vuex获取待合并宗地信息
					let lsList = this.$store.state.CTTYw.zy.origins
					this.oldItems=this.fixZdtzm(lsList)
					//默认将第一个待合并户信息复制到合并后的户
					this.bussinfo = JSON.parse(JSON.stringify(this.oldItems[0]))
					this.bussinfo.ywbh = null;
					this.bussinfo.zdxh = null;
					this.bussinfo.zddjdydm = null;
					this.bussinfo.zddm = null;
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至合并详情界面type参数为空,请核实")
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
						if(zds.oldzd){
							this.oldItems=this.fixZdtzm(zds.oldzd)
						}
						if(zds.zd){
							let objList=this.fixZdtzm(zds.zd)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7903){
						this.is_success = false
						this.is_btn_hb = true
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_success = false
					this.is_btn_hb = true
				}else{
					this.is_success = true
					this.is_btn_hb = false
				}
				if(this.oldItems.length>1){
					this.ifExpan = false
				}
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
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.bussinfo.zdtzm1 && this.bussinfo.zdtzm){
						this.bussinfo.zdtzm = this.bussinfo.zdtzm1+this.bussinfo.zdtzm
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"zds":[{
							"oldzd": this.oldItems,
							"zd": [this.bussinfo]
						}]
					}
					zyMerge('zd', pData).then(resp => {
						console.log(resp)
						this.ywbh_yw=resp.ywbh
						if(resp.zds[0].zd){
							let objList=this.fixZdtzm(resp.zds[0].zd)
							if(objList&&objList.length>0){
								this.bussinfo=objList[0]
							}
						}
						this.$message.success("合并成功");
					}).catch((err) => {
						let tzm = this.bussinfo.zdtzm
						if(tzm && tzm.length>1){
							this.bussinfo.zdtzm = tzm.substring(tzm.length - 1)
						}
						this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		},
	}
</script>
<style>
</style>
