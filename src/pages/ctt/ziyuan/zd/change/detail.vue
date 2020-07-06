<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="ywbh_yw">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 户信息 -->
		<template>
			<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<!-- <v-card class="pt-2"> -->
						<v-form ref="form" v-model="valid">
							<!-- <v-card-text class="py-2 px-0 pb-0" elevation="5"> -->
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
								<v-expansion-panel-content>
								<v-row class="pa-0 ma-0">
									<v-col v-if="bussinfo.zdxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地序号" v-model="bussinfo.zdxh" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="地籍子区名称" v-model="bussinfo.djzqxh" :items="djzqxhItems" :disabled="is_success" item-text="djzqmc" item-value="djzqxh"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="bussinfo.zddjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地登记单元代码" v-model="bussinfo.zddjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-if="bussinfo.zddm" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地代码" v-model="bussinfo.zddm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地特征码1" v-model="bussinfo.zdtzm1" :items="$selectList.zdtzm1" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地特征码2" v-model="bussinfo.zdtzm" :items="$selectList.zdtzm" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="路街巷" v-model="bussinfo.ljx" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="小区/院号" v-model="bussinfo.xqyh" :rules="validateRules.NOEmpty" 
										maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="东至" v-model="bussinfo.dz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="西至" v-model="bussinfo.xz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="南至" v-model="bussinfo.nz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="北至" v-model="bussinfo.bz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="坐落" v-model="bussinfo.zl" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地面积" v-model="bussinfo.zdmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地用途" v-model="bussinfo.tdyt" :items="$selectList.zdyt" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="土地等级" v-model="bussinfo.tddj" :items="$selectList.tddj" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑总面积" v-model="bussinfo.jzzmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="容积率" v-model="bussinfo.rjl" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑密度" v-model="bussinfo.jzmd" :rules="validateRules.floatRules"
										maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑限高" v-model="bussinfo.jzxg" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="要素代码" v-model="bussinfo.ysdm" :rules="validateRules.NOEmpty"
										maxlength="10" :counter="10" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="图幅号" v-model="bussinfo.tfh" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地图元序号" v-model="bussinfo.zdtyxh" :rules="validateRules.intRules"
										maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="宗地图元编码" v-model="bussinfo.zdtybm" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="说明" v-model="bussinfo.shm" :rules="validateRules.NOEmpty" auto-grow
										maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
								</v-row>
								</v-expansion-panel-content>
								</v-expansion-panel>
								</v-expansion-panels>
								<v-card v-if="showBtn" class="pt-2">
								<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="save()">保存</v-btn>
										<v-btn width="40%" color="blue darken-1" v-show="is_btn_zx" dark @click="cancel()">注销</v-btn>
										<!-- <v-btn width="40%" color="blue darken-1" v-show="is_btn_bg" dark @click="save()">变更</v-btn> -->
									</v-col>
								</v-row>
								</v-container>
								</v-card-text>
								</v-card>
						</v-form>
				</div>
			</div>
		</template>
		<!-- <v-btn color="blue darken-3" fab fixed dark right bottom @click="tijiao()">
			提交
		</v-btn> -->
	</div>
</template>
<script>
import {
	zy_add,
	zy_query,
	zyCancel,
	zy_query_ywbh
} from '../../../../../apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		floatRules,
		float2Rules,
		intRules
	} from '../../../../../common/validate-rules';
export default {
	data() {
		return {
			ifExpan:true,
			panel: 0,
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			showBtn: false,
			is_show_btn: false,
			// is_btn_xj: false,
			is_btn_zx: false,
			// is_btn_bg: false,
			// djzqxhItems:[],
			//手动增加地籍子区,要删除的代码   item-text="djzqmc" item-value="djzqxh"
			djzqxhItems:[{
		djzqmc:'地级子区测试1',
		djzqxh:'1111'
	},
	{
		djzqmc:'地级子区测试2',
		djzqxh:'2222'
	}],
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				intRules
			},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//相当于原来的业务大类
			paramObj: null,
			yw_obj:{},
			bussinfoItems: []
		}
	},
	created() {
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		// 初始化地籍子区数据
		// this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
		// .then(res => {
		// 	console.log('初始化',res)
		// 	if(res && res.rows && res.rows.length>0){
		// 		let itemList = res.rows
		// 		for (let i in itemList){
		// 			itemList[i].djzqxh+=''
		// 		}
		// 		this.djzqxhItems = itemList
		// 	}
		// })
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zdxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	methods: {
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zdxh){
				postData.zdxh = this.paramObj.zdxh
				postData.issfyx = "1"
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				postData.issfyx = "1"
			}
			zy_query_ywbh('zd',postData).then(resp => {
				console.log('页面初始化数据',resp)
				//获取数据并校验数据
				this.yw_obj = resp
				if(this.paramObj.ywbh){
					this.ywbh_yw = this.paramObj.ywbh
				}
				if(resp && resp.rows && resp.rows.length>0){
					let lsList = resp.rows
					for (let i=0;i < lsList.length;i++){
						let obj = lsList[i]
						obj.djzqxh+=''
						let tzm = obj.zdtzm
						if(tzm && tzm.length==2){
							obj.zdtzm1 = tzm.substring(0,1)
							obj.zdtzm = tzm.substring(1)
						}else{
							obj.zdtzm1 = ''
						}
						this.bussinfoItems.push(obj)
						if(this.bussinfoItems.length>1){
							this.ifExpan = false
						}
					}
				}else{
					// this.$message.error("查询成功,但是返回宗地数据为空")
				}
				this.checkIfEdit()
			})
		},
		//校验是否编辑
		checkIfEdit(){
			if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 6633 || this.ywxh == 7893 || this.ywxh == 6648 || this.ywxh == 6653){
					this.is_success = false
					this.is_show_btn=true
				}
				// else if(this.ywxh == 6638){
				// 	this.is_btn_zx=true
				// }
			}else if(this.ywxh == 6638 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
			}else if(this.ywxh == 7893 && this.paramObj.type && this.paramObj.type == 'zybg'){//变更first
				this.is_success = false
				this.is_show_btn = true
			}else if(this.ywxh == 6633 && this.paramObj.type && this.paramObj.type == 'zdxj'){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_success = false
				this.is_show_btn = true
			}else{
				this.is_success = true
				this.is_show_btn = false
				this.is_btn_zx = false
			}
			//有一个true,就展开
			if(this.is_show_btn || this.is_btn_zx){
				this.showBtn=true
			}
		},
		//保存
		save() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				let objList = []
				for(let i=0;i<this.bussinfoItems.length;i++){
					let obj = this.bussinfoItems[i]
					if(obj.zdtzm1 && obj.zdtzm){
						obj.zdtzm = obj.zdtzm1+obj.zdtzm
					}
					objList.push(obj)
				}
				console.log(this.ywxh)
			   const postData = {
				   // ywxh: this.ywxh,
				   ywxh:6643,
				   ywbh: this.ywbh_yw,
				   zd: objList
			   }
			   zy_add('zd',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.zd && resp.zd.length>0){
							this.bussinfoItems=[]
							let lsList = resp.zd
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								obj.djzqxh+=''
								let tzm = obj.zdtzm
								if(tzm && tzm.length==2){
									obj.zdtzm1 = tzm.substring(0,1)
									obj.zdtzm = tzm.substring(1)
								}else{
									obj.zdtzm1 = ''
								}
								this.bussinfoItems.push(obj)
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
							}
						}else{
							// this.$message.error("操作成功,但是返回宗地数据为空")
						}
					}else{
						// this.$message.error("操作成功,但是返回数据为空")
					}
					this.$message.success("操作成功")
			   }).catch((err) => {
				   this.$message.error(err)
			   })
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.ywbh_yw,
			   zd: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('zd',postData).then(resp => {
				this.ywbh_yw = resp.ywbh
				this.$message.success("操作成功")
			}).catch((err) => {
				this.$message.error(err)
			})
		},
		//提交
		tijiao() {
			// this.$ctt_workflow_submit(this.ywxh, this.ywbh_yw).then(resp => {
			this.$ctt_workflow_submit(7873, this.ywbh_yw).then(resp => {
				this.$message.success(this.$CT.OPER_SUCCESS)
				// this.resetFresh_0()
			})
		},
	}
};
</script>
<style>
    
</style>
