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
			<v-container fluid v-if="activeBtn == 0" class="pa-0 mb-12 pb-4">
				<v-expansion-panels :disabled="ifExpan_q" v-model="panel">
					<v-expansion-panel v-for="(zdItem,i) in oldItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
						<v-expansion-panel-content>
								<v-row class="pa-0 ma-0">
									<!-- 宗地信息 -->
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地序号" v-model="zdItem.zdxh"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										 <bit-select label="地籍子区名称" v-model="zdItem.djzqxh" item-text="djzqmc"
										  item-value="djzqxh" :items="djzqxhItems" disabled></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地登记单元代码" v-model="zdItem.zddjdydm" auto-grow  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地代码" v-model="zdItem.zddm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地特征码1" v-model="zdItem.zdtzm1" item-text="dickey"
										 item-value="dicvalue" :items="$selectList.zdtzm1"  disabled></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地特征码2" v-model="zdItem.zdtzm" item-text="dickey"
										 item-value="dicvalue" :items="$selectList.zdtzm"  disabled></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="路街巷" v-model="zdItem.ljx" maxlength="100" :counter="100"
										disabled  auto-grow ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="小区/院号" v-model="zdItem.xqyh"
										maxlength="20" :counter="20" disabled auto-grow ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="东至" v-model="zdItem.dz"
										maxlength="100" :counter="100" disabled auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="西至" v-model="zdItem.xz"
										maxlength="100" :counter="100" disabled auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="南至" v-model="zdItem.nz"
										maxlength="100" :counter="100" disabled auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="北至" v-model="zdItem.bz"
										maxlength="100" :counter="100" disabled auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="坐落" v-model="zdItem.zl"  hint="必填" persistent-hint
										maxlength="100" :counter="100" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="面积单位" v-model="zdItem.mjdw" item-text="dickey"
										 item-value="dicvalue" :items="$selectList.mjdw"  disabled></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地面积" v-model="zdItem.zdmj"
										maxlength="15" :counter="15"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地用途" v-model="zdItem.tdyt" item-text="dickey"
										 item-value="dicvalue" :items="$selectList.zdyt"  disabled></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="土地等级" v-model="zdItem.tddj" item-text="dickey"
										 item-value="dicvalue" :items="$selectList.tddj"  disabled></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑总面积" v-model="zdItem.jzzmj"
										maxlength="15" :counter="15"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="容积率" v-model="zdItem.rjl"
										maxlength="5" :counter="5"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑密度" v-model="zdItem.jzmd"
										maxlength="5" :counter="5"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑限高" v-model="zdItem.jzxg"
										maxlength="5" :counter="5"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="要素代码" v-model="zdItem.ysdm"
										maxlength="10" :counter="10"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="图幅号" v-model="zdItem.tfh"
										maxlength="100" :counter="100"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地图元序号" v-model="zdItem.zdtyxh"
										maxlength="20" :counter="20"  disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地图元编码" v-model="zdItem.zdtybm"
										maxlength="100" :counter="100" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="说明" v-model="zdItem.shm"
										maxlength="500" :counter="500" auto-grow disabled></bit-input>
									</v-col>
								</v-row>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
			</v-container>
			<!-- 变更后 -->
			<v-form ref="form" v-model="valid">
				<v-container fluid v-if="activeBtn == 1" class="pa-0 mb-12 pb-4">
					<v-expansion-panels :disabled="ifExpan_h" v-model="panel">
						<v-expansion-panel v-for="(zdItem,i) in newItems" :key="i" active-class="">
							<v-expansion-panel-header>序号{{i+1}}
							</v-expansion-panel-header>
							<v-expansion-panel-content>
									<v-row class="pa-0 ma-0">
										<!-- 宗地信息 -->
										<v-col v-if="zdItem.zdxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="宗地序号" v-model="zdItem.zdxh" disabled></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="地籍子区名称" v-model="zdItem.djzqxh" :items="djzqxhItems" :disabled="is_success" item-text="djzqmc" item-value="djzqxh"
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
					<v-card v-if="is_show_btn" class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" dark @click="change()">变更</v-btn>
									</v-col>
								</v-row>
							</v-container>
						</v-card-text>
					</v-card>
				</v-container>
			</v-form>
			<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
				<v-btn @click="resetFresh_0()">
					<span>变更前</span>
					<v-icon>mdi-text-box</v-icon>
				</v-btn>

				<v-btn @click="resetFresh_1()">
					<span>变更后</span>
					<v-icon>mdi-text-box-multiple</v-icon>
				</v-btn>
			</v-bottom-navigation>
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
	import {zy_queryywdetail,zyChange,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			ifExpan_q:true,
			ifExpan_h:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,

			oldItems: [], //变更前
			newItems: [], //变更后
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
			//初始化地籍子区数据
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
				if(this.paramObj.type == 'zybg'){
					//获取待变更宗地信息
					if(this.paramObj.item&&this.paramObj.item.zdxh){
						let lsList = []
						lsList.push(this.paramObj.item)
						this.oldItems=this.fixZdtzm(lsList)
						//默认将原宗地信息复制到变更后的幢
						let newObj  = JSON.parse(JSON.stringify(this.oldItems[0]))
						newObj.zdxh = null
						this.newItems.push(newObj)
					}else{
						this.$message.error("列表界面至变更详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至变更详情界面type参数为空,请核实")
			}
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
					return false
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
							this.newItems=this.fixZdtzm(zds.zd)
						}
					}
					this.checkIfEdit()
					this.checkIfExpan()
				})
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
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7893){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zybg'){//变更
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.is_success = true
					this.is_show_btn=false
				}
			},
			//判断是否可以点击panel下拉展开
			checkIfExpan(){
				if(this.oldItems.length>1){
					this.ifExpan_q = false
				}
				if(this.newItems.length>1){
					this.ifExpan_h = false
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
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
						ywbh: this.ywbh_yw,
						"zds":[{
							"oldzd": this.oldItems,
							"zd": objList,
						}]
					}
					zyChange('zd', pData).then(resp => {
						console.log(resp)
						if(resp && resp.zds && resp.zds.length>0){
							this.ywbh_yw = resp.ywbh
							let zds = resp.zds[0]
							if(zds.zd){
								this.newItems=this.fixZdtzm(zds.zd)
							}
						}
						this.checkIfExpan()
						this.$message.success("操作成功");
					}).catch((err) => {
						for(let i=0;i<objList.length;i++){
							let tzm = objList[i].zdtzm
							if(tzm && tzm.length>1){
								this.newItems[i].zdtzm = tzm.substring(tzm.length - 1)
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
