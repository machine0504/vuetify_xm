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
		<!-- 个人信息 -->
		<template>
			<div class="bit-title"><bit-title title="个人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
								<v-expansion-panel-content>
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<v-autocomplete label="所属单位名称" v-model="bussinfo.dwxh" :items="items" :loading="isLoading" :search-input.sync="search"
										 no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value" :disabled="is_success" :clearable="!is_success" flat cache-items
										></v-autocomplete>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="个人类别" v-model="bussinfo.grlb" :items="$selectList.grlb" :disabled="is_success" item-text="dickey" item-value="dickey"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="个人全称" v-model="bussinfo.grqch" :rules="validateRules.nameRules"
										maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="证件类别" v-model="bussinfo.zjlb" :items="$selectList.personzjlb" :disabled="is_success" item-text="dickey" item-value="dickey"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<!-- <bit-input v-if="bussinfo.zjlb === '居民身份证'" label="证件号码" v-model="bussinfo.zjhm" 
										:rules="validateRules.IDRules"  :validate-on-blur="toUper()"
										maxlength="18" :counter="18" :disabled="is_success" :clearable="!is_success"></bit-input> -->
										<bit-input label="证件号码" v-model="bussinfo.zjhm" :rules="validateRules.NOEmpty"
										maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="户籍-省" v-model="bussinfo.lxs" :items="$ctt_computed_lxs(bussinfo)" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="户籍-市" v-model="bussinfo.lxshi" :items="$ctt_computed_lxshi(bussinfo)" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="民族" v-model="bussinfo.mz" :items="$selectList.mz" :disabled="is_success" item-text="dickey" item-value="dickey"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="所属行业" v-model="bussinfo.sshy" :items="$selectList.sshy" :disabled="is_success" item-text="dickey" item-value="dickey"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="发证机关" v-model="bussinfo.fzjg" :rules="validateRules.NOEmpty"
										maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<!-- 联系信息 -->
									<v-row v-for="(lxObj,j) in bussinfo.lx" :key="j" class="pa-0 ma-0">
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.gddhhm" :disabled="is_success" maxlength="15" :counter="15" label="固定电话" 
											:rules="validateRules.fixedPhoneRules" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.yddhhm" :disabled="is_success" maxlength="11" :counter="11" label="移动电话" 
											:rules="validateRules.mobileRules" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.qqh" :disabled="is_success" maxlength="20" :counter="20" label="QQ号" 
											:rules="validateRules.intRules" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.wxh" :disabled="is_success" maxlength="50" :counter="50" label="微信号" 
											:rules="validateRules.NOEmpty" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.yx" :disabled="is_success" maxlength="50" :counter="50" label="邮箱" 
											:rules="validateRules.emailRules" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.yzbm" :disabled="is_success" maxlength="6" :counter="6" label="邮政编码" 
											:rules="validateRules.intRules" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select v-model="lxObj.lxs" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(lxObj)" label="联系地址-省"
											:rules="validateRules.NOEmpty" :clearable="!is_success"></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select v-model="lxObj.lxshi" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(lxObj)" label="联系地址-市"
											:rules="validateRules.NOEmpty" :clearable="!is_success"></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-select v-model="lxObj.lxqx" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(lxObj)" label="联系地址-区县"
											:rules="validateRules.NOEmpty" :clearable="!is_success"></bit-select>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.lxjdb" :disabled="is_success" maxlength="50" :counter="50" label="联系地址-街道办" 
											:rules="validateRules.NOEmpty" :clearable="!is_success"></bit-input>
										</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<bit-input v-model="lxObj.lxxxdz" :disabled="is_success" maxlength="100" :counter="100" label="联系地址-详细地址" 
											:rules="validateRules.NOEmpty" :clearable="!is_success" hint="请输入小区+楼号+房号" auto-grow></bit-input>
										</v-col>
										
									</v-row>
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
									</v-col>
								</v-row>
								</v-container>
								</v-card-text>
								</v-card>
						</v-form>
				</div>
			</div>
		</template>
	</div>
</template>
<script>
import {
	zy_add,
	zy_query,
	zyCancel,
	zy_query_ywbh
} from '@/apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		nameRules,
		IDRules,
		fixedPhoneRules,
		intRules,
		mobileRules,
		emailRules,
		checkIdNumberValid
	} from '@/common/validate-rules';
	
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
			is_btn_zx: false,
			//校验规则
			validateRules: {
				NOEmpty,
				nameRules,
				IDRules,
				fixedPhoneRules,
				intRules,
				mobileRules,
				emailRules
			},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//步骤序号
			paramObj: null,
			yw_obj:{},
			//自动补全
			items: [],
			isLoading: false,
			search: null,
			timer: "",
			bussinfoItems: [{
				lxs: "",
				lxshi: "",
				lx:[{
					lxs: "",
					lxshi: "",
					lxqx: "",
				}]
			}],
			//有问题
			temp: {
				lxs: null,
				lxshi: null
			}
		}
	},
	created() {
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.ywxh = this.paramObj.ywxh
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.grxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
	},
	watch: {
		//自动补全检测值
		search(val) {
			console.log("search触发", val, this.items);
			//当前变化值去掉空格有值
			if (val && val.trim()) {
				for (let i in this.items) {
					// console.log("选择了上次加载的某个数据项，则不进行加载");
					if (this.items[i].item_text == val) {
						return true;
					}
				}
				//触发动态加载数据
				this.selectUnit(val);
			}
		},
	},
	methods: {
		//动态补全获取父级单位信息
		selectUnit(v) {
			// console.log(v);
			if (this.timer) {
				clearTimeout(this.timer);
			}
			this.timer = setTimeout(() => {
				this.$http.post("/organization/query", {
						dwqch: v
					}).then(res => {
						// console.log('打印请求返回值',res);
						this.items = [];
						for (let i=0; i<res.length; i++) {
							//封装显示的下拉数据具体显示值
							// res[i].item_text = res[i].dwqch + "（" + res[i].zjlb + "-" + res[i].zjhm + "）";
							res[i].item_text = res[i].dwqch;
							res[i].item_value = res[i].dwxh;
							// console.log('打印里面的循环值:',res[i])
							this.items.push(res[i]);
						}
						this.loading = true;
					});
				clearTimeout(this.timer);
			}, 2000);
		},
		/**
		 * 证件号码自动转大写
		 */
		//放到保存里
		// toUper() {
		// 	if (this.gr.zjhm) {
		// 		this.gr.zjhm = this.gr.zjhm.toUpperCase();
		// 	}
		// },
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.grxh){
				postData.grxh = this.paramObj.grxh
				postData.issfyx = "1"
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
			}
			zy_query_ywbh('gr',postData).then(resp => {
				console.log('页面初始化数据',resp)
				//获取数据并校验数据
				this.yw_obj = resp
				if(this.paramObj.ywbh){
					this.ywbh_yw = this.paramObj.ywbh
				}
				let lsList = resp.rows
				if(resp && lsList && lsList.length>0){
					this.bussinfoItems=[]
					for (let i=0;i < lsList.length;i++){
						let obj = lsList[i]
						if(obj.dwxh){
							let dw = {
								item_text: obj.dwqch,
								item_value: obj.dwxh
							}
							this.items.push(dw)
						}
						if (obj.hj) {
							obj.lxs = obj.hj.substr(0, 2) + "0000";
							obj.lxshi = obj.hj;
						}
						if(!obj.lx || obj.lx.length<1){
							obj.lx=[{
								lxs: "",
								lxshi: "",
								lxqx: "",
							}]
						}
						this.bussinfoItems.push(obj)
					}
					if(this.bussinfoItems.length>1){
						this.ifExpan = false
					}
				}else{
					// this.$message.error("查询成功,但是返回幢数据为空")
				}
				this.checkIfEdit()
			})
		},
		//校验是否编辑
		checkIfEdit(){
			if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7693 || this.ywxh == 7713){
					this.is_success = false
					this.is_show_btn=true
				}
			}else if(this.ywxh == 7703 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
			}else if(this.ywxh == 7713 && this.paramObj.type && this.paramObj.type == 'zybg'){//变更first
				this.is_success = false
				this.is_show_btn = true
			}else if(this.ywxh == 7693 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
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
				for(let i=0; i<this.bussinfoItems.length; i++){
					if (this.bussinfoItems[i].zjlb == "居民身份证" && !checkIdNumberValid(this.bussinfoItems[i].zjhm)) {
						this.$message.error("居民身份证号码不规范");
						return false;
					}
					this.bussinfoItems[i].hj=this.bussinfoItems[i].lxshi
					console.log('打印此对象',this.bussinfoItems[i])
					this.bussinfoItems[i].zjhm = this.bussinfoItems[i].zjhm.toUpperCase()
				}
				
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   gr: this.bussinfoItems
			   }
			   zy_add('gr',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.gr && resp.gr.length>0){
							if(resp.gr.length>1){
								this.ifExpan = false
							}
						}else{
							// this.$message.error("操作成功,但是返回幢数据为空")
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
			   gr: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('gr',postData).then(resp => {
				this.ywbh_yw = resp.ywbh
				this.is_btn_zx=false
				this.showBtn=false
				this.$message.success("操作成功")
			}).catch((err) => {
				this.$message.error(err)
			})
		},
	}
};
</script>
<style>
    
</style>
