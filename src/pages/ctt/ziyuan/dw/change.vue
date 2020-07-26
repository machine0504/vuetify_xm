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
				<bit-title title="单位信息"></bit-title>
			</div>
			<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
				<v-expansion-panels :disabled="ifExpan_q" v-model="panel">
					<v-expansion-panel v-for="(dwItem,i) in oldItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
						<v-expansion-panel-content>
							<!-- <v-card class=""> -->
								<v-row class="pa-0 ma-0">
									<!-- 单位信息 -->
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="父级单位名称" v-model="dwItem.fjdwqch" maxlength="50" :counter="50" disabled auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="单位类别" v-model="dwItem.dwlb" disabled item-text="dickey" item-value="dickey"
										  :items="$selectList.dwlb" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="单位全称" v-model="dwItem.dwqch" disabled
										 maxlength="50" :counter="50" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="证件类别" v-model="dwItem.zjlb" disabled  item-text="dickey" item-value="dickey"
										  :items="$selectList.orgzjlb" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="证件号码" v-model="dwItem.zjhm" disabled
										 :counter="50" ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select v-model="dwItem.sshy" item-text="dickey" disabled item-value="dickey" :items="$selectList.sshy" label="所属行业"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="发证机关" v-model="dwItem.fzjg" disabled maxlength="50" :counter="50" auto-grow></bit-input>
									</v-col>

									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.zzzjhm" maxlength="50" :counter="50" label="资质证件号码" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<date-picker label="资质生效日期" placeholder="未获取到值" v-model="dwItem.zzsx1rq" disabled />
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<date-picker label="资质失效日期" placeholder="未获取到值" v-model="dwItem.zzsx2rq" disabled />
									</v-col>

									<!-- 联系信息 -->
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].gddhhm" maxlength="15" disabled :counter="15" label="固定电话" ></bit-input>
									</v-col>
									<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].yddhhm" maxlength="11" disabled :counter="11" label="移动电话" ></bit-input>
									</v-col> -->
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].qqh" maxlength="20" disabled :counter="20" label="QQ号" ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].wxh" maxlength="50" disabled :counter="50" label="微信号" ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].yx" maxlength="50" disabled :counter="50" label="邮箱" ></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select v-model="dwItem.lx[0].lxs" item-text="dickey" disabled item-value="dicvalue" :items="$ctt_computed_lxs(dwItem.lx[0])"
										 label="省" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select v-model="dwItem.lx[0].lxshi" item-text="dickey" disabled item-value="dicvalue" :items="$ctt_computed_lxshi(dwItem.lx[0])"
										 label="市" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select v-model="dwItem.lx[0].lxqx" item-text="dickey" disabled item-value="dicvalue" :items="$ctt_computed_lxqx(dwItem.lx[0])"
										 label="区县" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].lxjdb" maxlength="50" disabled :counter="50" label="街道办" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].lxxxdz" maxlength="100" disabled :counter="100" label="详细地址" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input v-model="dwItem.lx[0].yzbm" maxlength="6" disabled :counter="6" label="邮政编码" ></bit-input>
									</v-col>
								</v-row>
							<!-- </v-card> -->
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
			</v-container>
			<!-- 变更后 -->
			<v-form ref="form" v-model="valid">
				<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
					<v-expansion-panels :disabled="ifExpan_h" v-model="panel">
						<v-expansion-panel v-for="(dwItem,i) in newItems" :key="i" active-class="">
							<v-expansion-panel-header>序号{{i+1}}
							</v-expansion-panel-header>
							<v-expansion-panel-content>
									<v-row class="pa-0 ma-0">
										<!-- 单位信息 -->
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="父级单位名称" v-model="dwItem.fjdwqch" maxlength="50" :counter="50"  disabled outlined dense auto-grow></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="单位类别" v-model="dwItem.dwlb"  item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" :items="$ctt_computed_dwlb(ywxh)" :disabled="is_success" :clearable="!is_success"
											 outlined dense></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="单位全称" v-model="dwItem.dwqch"  :rules="validateRules.NOEmpty"
											 maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success" outlined dense auto-grow></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select label="证件类别" v-model="dwItem.zjlb"  item-text="dickey" item-value="dickey"
											 :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" :disabled="is_success" :clearable="!is_success"
											 outlined dense></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="证件号码" v-model="dwItem.zjhm" :rules="validateRules.NOEmpty" maxlength="50"
											 :counter="50" :disabled="is_success" :clearable="!is_success" outlined dense auto-grow></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select v-model="dwItem.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
											 :disabled="is_success" :clearable="!is_success" outlined dense :rules="validateRules.NOEmpty"></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input label="发证机关" v-model="dwItem.fzjg" maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success" outlined dense auto-grow :rules="validateRules.NOEmpty"></bit-input>
										</v-col>

										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" auto-grow  outlined dense :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.zzzjhm" maxlength="50" :counter="50" label="资质证件号码" auto-grow  outlined dense :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<date-picker label="资质生效日期" placeholder="未获取到值" v-model="dwItem.zzsx1rq" :rules="validateRules.dateIsBefore(dwItem.zzsx2rq)" :disabled="is_success" />
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<date-picker label="资质失效日期" placeholder="未获取到值" v-model="dwItem.zzsx2rq" :rules="validateRules.dateIsAfter(dwItem.zzsx1rq)" :disabled="is_success" />
										</v-col>

										<!-- 联系信息 -->
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].gddhhm" maxlength="15" :counter="15" label="固定电话" :rules="validateRules.fixedPhoneRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
										</v-col>
										<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].yddhhm" maxlength="11" :counter="11" label="移动电话" :rules="validateRules.mobileRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
										</v-col> -->
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].qqh" maxlength="20" :counter="20" label="QQ号" :rules="validateRules.intRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].wxh" maxlength="50" :counter="50" label="微信号" :rules="validateRules.NOEmpty" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].yx" maxlength="50" :counter="50" label="邮箱" :rules="validateRules.emailRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select v-model="dwItem.lx[0].lxs" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(dwItem.lx[0])" label="省" :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty" outlined dense></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select v-model="dwItem.lx[0].lxshi" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(dwItem.lx[0])" label="市"
											 :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty" outlined dense></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-select v-model="dwItem.lx[0].lxqx" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(dwItem.lx[0])" label="区县"
											 :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty" outlined dense></bit-select>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].lxjdb" maxlength="50" :counter="50" label="街道办" :rules="validateRules.NOEmpty"  :disabled="is_success" :clearable="!is_success" outlined dense auto-grow></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].lxxxdz" maxlength="100" :counter="100" label="详细地址" :rules="validateRules.NOEmpty"  :disabled="is_success" :clearable="!is_success" outlined dense auto-grow></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
											<bit-input v-model="dwItem.lx[0].yzbm" maxlength="6" :counter="6" label="邮政编码" :rules="validateRules.intRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
										</v-col>
									</v-row>
							</v-expansion-panel-content>
						</v-expansion-panel>
					</v-expansion-panels>
					<v-card v-if="is_show_btn" class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2 d-flex justify-space-around" cols="12">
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
		IDRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules,
        dateIsBefore,
        dateIsAfter,
	} from '@/common/validate-rules'
	import  DatePicker from '@/components/date/DatePicker.vue'
	import {zy_queryywdetail,zyChange,zy_query} from '@/apis/ctt-yw/zy.js'
	export default {
		components: {DatePicker},
		data: () => ({
			ifExpan_q:true,
			ifExpan_h:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,

			oldItems: [],//变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				fixedPhoneRules,
				intRules,
				emailRules,
                dateIsBefore,
                dateIsAfter,
			},
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl

			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zybg'){
					//vuex获取待变更信息
					if(this.paramObj.item&&this.paramObj.item.dwxh){
					    console.log('待变更详细item',this.paramObj.item)
						let postData = {}
						postData.dwxh = this.paramObj.item.dwxh
						postData.issfyx = "1"
						zy_query('dw',postData).then(resp => {
							console.log('待变更详细请求后台返回的参数',resp)
							if(resp && resp.rows && resp.rows.length>0){
								let lsList = resp.rows
								for (let i=0;i < lsList.length;i++){
									let obj = lsList[i]
									if(!obj.lx || obj.lx.length<1){
										obj.lx=[{}]
									}
									this.oldItems.push(obj)
									let newObj  = JSON.parse(JSON.stringify(obj))
									newObj.dwxh = null
									this.newItems.push(newObj)
								}
							}
						})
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
				zy_queryywdetail('dw',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.dws && resp.dws.length>0){
						let dws = resp.dws[0]
						if(dws.olddw){
							if(!dws.olddw[0].lx || dws.olddw[0].lx.length<1){
								dws.olddw[0].lx=[{}]
							}
							this.oldItems=dws.olddw
						}
						if(dws.dw){
							if(!dws.dw[0].lx || dws.dw[0].lx.length<1){
								dws.dw[0].lx=[{}]
							}
							this.newItems=dws.dw
						}
					}
					this.checkIfEdit()
					this.checkIfExpan()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7663){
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
					//检验邮政编码长度
					for (let i=0;i<this.newItems.length;i++) {
						let obj = this.newItems[i]
						let lxlist = obj.lx
						console.log('联系lxlist',lxlist);
						for(let j=0;j<lxlist.length;j++){
							if(lxlist[j].yzbm.length<6){
								this.$message.error('变更后序号'+(i+1)+'的邮政编码必须为6位，请确认!')
								return false
							}
						}
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh: this.ywbh_yw,
						"dws":[{
							"olddw": this.oldItems,
							"dw": this.newItems,
						}]
					}
					zyChange('dw', pData).then(resp => {
						console.log('变更成功返回数据：',resp)
						this.ywbh_yw = resp.ywbh
						/* if(resp && resp.dws && resp.dws.length>0){
							alert();
							this.ywbh_yw = resp.ywbh
							let dws = resp.dws[0]
							if(dws.dw){
								this.newItems=dws.dw
							}
						} */
						this.checkIfExpan()
						this.$message.success("操作成功");
					}).catch((err) => {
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
