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
		<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2" v-show="activeBtn == 0">
						<!-- 拆分前 -->
						<v-container  class="pa-0 mb-12 pb-4">
							<v-row class="pa-0 ma-0">
								<!-- 单位信息 -->
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="父级单位名称" v-model="dw.fjdwqch" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="单位类别" v-model="dw.dwlb" item-text="dickey" item-value="dickey" :items="$ctt_computed_dwlb(ywxh)" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="单位全称" v-model="dw.dwqch" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="证件类别" v-model="dw.zjlb" item-text="dickey" item-value="dickey" :items="$selectList.orgzjlb" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="证件号码" v-model="dw.zjhm" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select v-model="dw.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="发证机关" v-model="dw.fzjg" disabled auto-grow></bit-input>
								</v-col>
								
								<v-col class="py-0" cols="12" sm="6" >
									<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" >
									<bit-input v-model="dw.zzzjhm" maxlength="50" :counter="50" label="资质证件号码" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" >
									<date-picker label="资质生效日期" placeholder="未获取到值" v-model="dw.zzsx1rq" disabled />			
								</v-col>
								<v-col class="py-0" cols="12" sm="6" >
									<date-picker label="资质失效日期" placeholder="未获取到值" v-model="dw.zzsx2rq" disabled />				
								</v-col>
								
								<!-- 联系信息 -->
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].gddhhm" label="固定电话" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].yddhhm" label="移动电话" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].qqh" label="QQ号" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].wxh" label="微信号" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].yx" label="邮箱" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select v-model="dw.lx[0].lxs" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(dw.lx[0])" label="省" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select v-model="dw.lx[0].lxshi" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(dw.lx[0])" label="市" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select v-model="dw.lx[0].lxqx" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(dw.lx[0])" label="区县" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].lxjdb" label="街道办" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].lxxxdz" label="详细地址" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input v-model="dw.lx[0].yzbm" label="邮政编码" disabled></bit-input>
								</v-col>
							</v-row>
						</v-container>
						</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(dwItem,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
											<!-- <v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn> -->
										</v-expansion-panel-header>
										<v-expansion-panel-content>
											<v-row class="pa-0 ma-0">
												<!-- 单位信息 -->
												<v-col class="py-0" cols="12" sm="6">
													<bit-input label="父级单位名称" v-model="dwItem.fjdwqch" maxlength="50" :counter="50"  :disabled="is_success" 
														:clearable="!is_success" outlined dense auto-grow></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-select label="单位类别" v-model="dwItem.dwlb"  item-text="dickey" item-value="dickey"
													 :rules="validateRules.NOEmpty" :items="$ctt_computed_dwlb(ywxh)" :disabled="is_success" :clearable="!is_success"
													 outlined dense></bit-select>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input label="单位全称" v-model="dwItem.dwqch"  :rules="validateRules.NOEmpty"
													 maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success" outlined dense auto-grow></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-select label="证件类别" v-model="dwItem.zjlb"  item-text="dickey" item-value="dickey"
													 :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" :disabled="is_success" :clearable="!is_success"
													 outlined dense></bit-select>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input label="证件号码" v-model="dwItem.zjhm" :rules="validateRules.NOEmpty"
													 :counter="50" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-select v-model="dwItem.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
													 :disabled="is_success" :clearable="!is_success" outlined dense :rules="validateRules.NOEmpty"></bit-select>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input label="发证机关" v-model="dwItem.fzjg" maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success" outlined dense auto-grow :rules="validateRules.NOEmpty"></bit-input>
												</v-col>
												
												<v-col class="py-0" cols="12" sm="6" lg="4">
													<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称"  outlined dense :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6" lg="4">
													<bit-input v-model="dw.zzzjhm" maxlength="50" :counter="50" label="资质证件号码"  outlined dense :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty"></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6" lg="4">
													<date-picker label="资质生效日期" placeholder="未获取到值" v-model="dw.zzsx1rq" :rules="validateRules.NOEmpty" :disabled="is_success" />
												</v-col>
												<v-col class="py-0" cols="12" sm="6" lg="4">
													<date-picker label="资质失效日期" placeholder="未获取到值" v-model="dw.zzsx2rq" :rules="validateRules.NOEmpty" :disabled="is_success" />
												</v-col>
												
												<!-- 联系信息 -->
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].gddhhm" maxlength="15" :counter="15" label="固定电话" :rules="validateRules.fixedPhoneRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].yddhhm" maxlength="11" :counter="11" label="移动电话" :rules="validateRules.mobileRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].qqh" maxlength="20" :counter="20" label="QQ号" :rules="validateRules.intRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].wxh" maxlength="50" :counter="50" label="微信号" :rules="validateRules.NOEmpty" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].yx" maxlength="50" :counter="50" label="邮箱" :rules="validateRules.emailRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-select v-model="dwItem.lx[0].lxs" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(dwItem.lx[0])" label="省" :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty" outlined dense></bit-select>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-select v-model="dwItem.lx[0].lxshi" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(dwItem.lx[0])" label="市"
													 :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty" outlined dense></bit-select>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-select v-model="dwItem.lx[0].lxqx" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(dwItem.lx[0])" label="区县"
													 :disabled="is_success" :clearable="!is_success" :rules="validateRules.NOEmpty" outlined dense></bit-select>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].lxjdb" maxlength="50" :counter="50" label="街道办" :rules="validateRules.NOEmpty"  :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].lxxxdz" maxlength="100" :counter="100" label="详细地址" :rules="validateRules.NOEmpty"  :disabled="is_success" :clearable="!is_success" outlined dense auto-grow></bit-input>
												</v-col>
												<v-col class="py-0" cols="12" sm="6">
													<bit-input v-model="dwItem.lx[0].yzbm" maxlength="6" :counter="6" label="邮政编码" :rules="validateRules.intRules" :disabled="is_success" :clearable="!is_success" outlined dense></bit-input>
												</v-col>
											</v-row>
										</v-expansion-panel-content>
									</v-expansion-panel>
								</v-expansion-panels>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
									添加
								</v-btn>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
									保存
								</v-btn>
								<v-btn v-show="ywbh_yw && !is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="save()">
									保存
								</v-btn>
							</v-container>
						</v-form>
						<v-bottom-navigation v-show="!ywbh_yw" v-model="activeBtn" fixed color="blue lighten-1">
							<v-btn>
								<span>拆分前</span>
								<v-icon>mdi-text-box</v-icon>
							</v-btn>
					
							<v-btn>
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
		IDRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules
	} from '@/common/validate-rules';
	import  DatePicker from '@/components/date/DatePicker.vue'
	import {
		sqdw_split,
	} from '@/apis/ctt-dwgr.js'
	import {
		zy_add,
		dwSplit,
		zy_query
	} from '@/apis/ctt-yw/zy.js'
	export default {
		components: {DatePicker},
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			paramObj:null,
			ywbh_yw:null,
			ywobj:null,
			is_show_btn:true,
			//是否正在编辑
			isEditing_1: false, //拆分前区域
			isEditing_2: true, //拆分后区域
			//是否变更成功
			is_success: false,
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				fixedPhoneRules,
				intRules,
				emailRules
			},
			//dw: null, //拆分前单位
			dw: {
				lx:[{
					lxs: "",
					lxshi: "",
					lxqx: "",
				}]
			},
			newItems: [], //拆分后单位集合
			valid: true, //form表单校验结果
			ywxh: null
		}),
		created() {
			this.paramObj = this.$bit.router.get(this);
			console.log(this.paramObj)
			this.ywxh = this.paramObj.ywxh;
			//首次拆分
			if(this.paramObj.item){
				let postData = {
					dwxh: this.paramObj.item.dwxh
				}
				zy_query('dw', postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						console.log(resp)
						this.dw = resp.rows[0];
						this.dw.lx[0] = this.dw.lx[0] ? this.dw.lx[0] : {};
						//默认将原单位信息复制两份到拆分后的单位
						let newDw1 = JSON.parse(JSON.stringify(this.dw));
						newDw1.dwxh = null;
						this.newItems.push(newDw1);
						let newDw2 = JSON.parse(JSON.stringify(this.dw));
						newDw2.dwxh = null;
						this.newItems.push(newDw2);
					}else{
						// this.$message.error("查询成功,但是返回宗地数据为空")
					}
				})
				
			}else{
				let postData = {}
				postData.ywbh = this.paramObj.ywbh
				zy_query('dw',postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						console.log(resp)
						this.ywobj = resp
						this.activeBtn =1
						this.newItems = resp.rows
						this.dw = this.newItems[0]
						if(resp.ywbh){
							this.ywbh_yw = resp.ywbh
						}
					}
					this.checkIfEdit()
				})
			}
			
			
			
		},
		computed: {
		},
		watch: {

		},
		methods: {
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.ywobj && this.ywobj.ztmc && this.ywobj.ztmc =='进行中' && this.ywobj.hdwzh && this.ywobj.hdwzh =='首活动'){//业务列表至详细
					this.is_success = false
					this.is_show_btn = true
				}else{
					this.is_success = true
					this.is_show_btn = false
				}
				if(this.paramObj.ywxh == 6538){
					this.is_success = true
					this.is_show_btn = false
				}
				
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newDw1 = JSON.parse(JSON.stringify(this.dw));
					newDw1.dwxh = null;
					this.newItems.push(newDw1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			/**
			 * 拆分
			 */
			splitSave() {
				console.log("发送数据", this.newItems);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					
					/* for (let i=0;i<this.newItems.length;i++) {
						if(this.dw.zjhm == this.newItems[i].zjhm){
							this.$message.error('拆分后序号'+(i+1)+'的单位信息证件号码与拆分前的单位证件号码相同,需变更!')
							return false
						}
					} */
					dwSplit(this.dw, this.newItems).then(resp => {
						console.log(resp)
						this.ywbh_yw=resp.ywbh
						this.is_show_btn = false
						this.$message.success(this.$CT.OPER_SUCCESS);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
			/**
			 * 拆分
			 */
			save() {
				console.log("发送数据", this.newItems);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					
					/* for (let i=0;i<this.newItems.length;i++) {
						if(this.dw.zjhm == this.newItems[i].zjhm){
							this.$message.error('拆分后序号'+(i+1)+'的单位信息证件号码与拆分前的单位证件号码相同,需变更!')
							return false
						}
					} */
					
					const postData = {
						ywxh: 6538,
						ywbh: this.ywbh_yw,
						dw: this.newItems
					}
					zy_add('dw', postData).then(resp => {
						console.log(resp)
						
						// this.is_success = true;
									
						this.$message.success("保存成功");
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
