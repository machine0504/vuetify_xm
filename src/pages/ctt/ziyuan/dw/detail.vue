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
		<!-- 户信息 -->
		<template>
			<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-form ref="form" v-model="valid">
							<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-row class="pa-0 ma-0">
									<!-- 单位信息 -->
									<!-- <v-col class="py-0" cols="12" sm="6" lg="4">
										<v-autocomplete label="父级单位名称" :disabled="is_success" v-model="dw.fjdwxh" :items="items" :loading="isLoading"
										 :search-input.sync="search" no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value"
										 :clearable="!is_success" outlined dense flat cache-items></v-autocomplete>
									</v-col> -->
										<v-col class="py-0" cols="12" sm="6" lg="4">
											<v-autocomplete label="父级单位名称" v-model="dw.fjdwxh" :items="items" :loading="isLoading" :search-input.sync="search"
											 no-data-text="未匹配到信息,请切换关键字" item-text="show_text" item-value="dwxh" :clearable="!is_success" outlined dense flat cache-items></v-autocomplete>
										</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select label="单位类别" :disabled="is_success" v-model="dw.dwlb"  persistent-hint item-text="dickey"
										 item-value="dickey" :rules="validateRules.NOEmpty" :items="$ctt_computed_dwlb(ywxh)" :clearable="!is_success" outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="单位全称" :disabled="is_success" v-model="dw.dwqch"  persistent-hint :rules="validateRules.NOEmpty"
										 maxlength="50" :counter="50" autofocus="" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select label="证件类别" :disabled="is_success" v-model="dw.zjlb"  persistent-hint item-text="dickey"
										 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" :clearable="!is_success" outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="证件号码" :disabled="is_success" v-model="dw.zjhm"  persistent-hint :rules="validateRules.NOEmpty"
										 :counter="50" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="dw.sshy" :disabled="is_success" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
										 :clearable="!is_success" outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="发证机关" :disabled="is_success" v-model="dw.fzjg" maxlength="50" :counter="50" :clearable="!is_success"
										 outlined dense></bit-input>
									</v-col>
					
									<!-- 联系信息 -->
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.gddhhm" :disabled="is_success" maxlength="15" :counter="15" label="固定电话" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.yddhhm" :disabled="is_success" maxlength="11" :counter="11" label="移动电话" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.qqh" :disabled="is_success" maxlength="20" :counter="20" label="QQ号" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.wxh" :disabled="is_success" maxlength="50" :counter="50" label="微信号" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.yox" :disabled="is_success" maxlength="50" :counter="50" label="邮箱" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="lx.s" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_s(lx)" label="省"
										 :clearable="!is_success" outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="lx.sh" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_sh(lx)" label="市"
										 :clearable="!is_success" outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="lx.qx" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_qx(lx)" label="区县"
										 :clearable="!is_success" outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.jdb" :disabled="is_success" maxlength="50" :counter="50" label="街道办" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.xxdz" :disabled="is_success" maxlength="100" :counter="100" label="详细地址" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.yzbm" :disabled="is_success" maxlength="6" :counter="6" label="邮政编码" :clearable="!is_success" outlined dense></bit-input>
									</v-col>
									<!-- 按钮区 -->
									
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="save()">保存</v-btn>
										<v-btn width="40%" color="blue darken-1" v-show="is_btn_zx" dark @click="cancel()">注销</v-btn>
									</v-col>
									<v-col class="py-0 d-flex justify-space-around" cols="12">
									</v-col>
								</v-row>
							</v-card-text>
						</v-form>
					</v-card>
				</div>
			</div>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		IDRules,
		nameRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		mjRules,
		intRules,
		floorRules
	} from '../../../../common/validate-rules';
	import {
		zy_add,
		zy_query,
		zyCancel,
		zy_query_ywbh
	} from '../../../../apis/ctt-yw/zy.js'

	export default {

		data: () => ({
			is_success: true,//默认不可编辑,不保存
			is_show_btn: false,
			is_btn_zx: false,
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules
			},
			//自动补全
			items: [],
			isLoading: false,
			search: null,
			timer: "",
			//form表单校验结果
			valid: true,
			//form 输入项
			dw: {},
			lx: {},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//相当于原来的业务大类
			paramObj: null,
			yw_obj:{}
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.dwxh || this.paramObj.ywbh){
				this.getZdAndYw()
			}else{
				this.checkIfEdit()
			}
		},
		computed: {},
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
					this.$http
						.post("/organization/query", {
							dwqch: v
						})
						.then(res => {
							// console.log(res);
							this.items = [];
							for (let i in res) {
								//详情界面时，过滤掉结果集中包含自己的那一条
								if (this.dw.dwxh != res[i].dwxh) {
									//封装显示的下拉数据具体显示值
									res[i].item_text = res[i].dwqch + "（" + res[i].zjlb + "-" + res[i].zjhm + "）";
									res[i].item_value = res[i].dwxh;
									this.items.push(res[i]);
								}
							}
							this.loading = true;
						});
					clearTimeout(this.timer);
				}, 2000);
			},
			
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.dwxh){
					postData.dwxh = this.paramObj.dwxh
					postData.issfyx = "1"
				}else if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}
				zy_query_ywbh('dw',postData).then(resp => {
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					this.yw_obj = resp
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						this.dw = resp.rows[0];
						this.lx = this.dw.lx[0] ? this.dw.lx[0] : this.lx;
						//父级单位存在，则初始化自动补全信息
						if (this.dw.fjdwxh) {
							this.items = [{
								item_text: this.dw.fjdwqch,
								item_value: this.dw.fjdwxh
							}]
						}
					}else{
						// this.$message.error("查询成功,但是返回单位数据为空")
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 6518 || this.ywxh == 6528 || this.ywxh == 6533 || this.ywxh == 6538){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.ywxh == 6523 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
					this.is_btn_zx=true
				}else if(this.ywxh == 6528 && this.paramObj.type && this.paramObj.type == 'zybg'){//变更first
					this.is_success = false
					this.is_show_btn = true
				}else if(this.ywxh == 6518 && this.paramObj.type && this.paramObj.type == 'dwxj'){//新建first
					this.is_success = false
					this.is_show_btn = true
				}else{
					this.is_success = true
					this.is_show_btn = false
					this.is_btn_zx = false
				}
			},
			
			/**
			 * 保存
			 */
			save() {
				console.log(this.$route.query);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					this.dw.lx = [this.lx];
					const postData = {
					   ywxh: this.ywxh,
					   ywbh: this.ywbh_yw,
					   dw: [this.dw]
					}
					zy_add('dw', postData).then(resp => {
						this.ywbh_yw = resp.ywbh
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			},
			//注销
			cancel(){
				let dwList = []
				dwList.push(this.bussinfo)
				this.dw.lx = [this.lx];
				const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   dw: [this.dw]
				}
				console.log(postData)
				zyCancel('dw',postData).then(resp => {
					this.ywbh_yw = resp.ywbh
					this.$message.success("操作成功")
				}).catch((err) => {
					this.$message.error(err)
				})
			},
		}
	}
</script>
<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
