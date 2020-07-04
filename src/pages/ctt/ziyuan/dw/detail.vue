<template>
	<div class="page-detail pa-3">
		<!-- 注销情况 -->
		<!-- <template >
			<div class="bit-title"><bit-title title="注销原因"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input  label="注销原因" v-model="zxyy"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template> -->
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
									<v-col class="py-0" cols="12" sm="6" lg="4" v-if="xxlx==1">
										<v-autocomplete label="父级单位名称" :disabled="is_success" v-model="dw.fjdwxh" :items="items" :loading="isLoading"
										 :search-input.sync="search" no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value"
										 clearable outlined dense flat cache-items></v-autocomplete>
									</v-col>
										<v-col class="py-0" cols="12" sm="6" lg="4" v-if="xxlx==2">
											<v-autocomplete label="父级单位名称" v-model="dw.fjdwxh" :items="items" :loading="isLoading" :search-input.sync="search"
											 no-data-text="未匹配到信息,请切换关键字" item-text="show_text" item-value="dwxh" clearable outlined dense flat cache-items></v-autocomplete>
										</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select label="单位类别" :disabled="is_success" v-model="dw.dwlb"  persistent-hint item-text="dickey"
										 item-value="dickey" :rules="validateRules.NOEmpty" :items="$ctt_computed_dwlb(ywxh)" clearable outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="单位全称" :disabled="is_success" v-model="dw.dwqch"  persistent-hint :rules="validateRules.NOEmpty"
										 maxlength="50" :counter="50" autofocus="" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select label="证件类别" :disabled="is_success" v-model="dw.zjlb"  persistent-hint item-text="dickey"
										 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" clearable outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="证件号码" :disabled="is_success" v-model="dw.zjhm"  persistent-hint :rules="validateRules.NOEmpty"
										 :counter="50" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="dw.sshy" :disabled="is_success" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
										 clearable outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input label="发证机关" :disabled="is_success" v-model="dw.fzjg" maxlength="50" :counter="50" clearable
										 outlined dense></bit-input>
									</v-col>
					
									<!-- 联系信息 -->
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.gddhhm" :disabled="is_success" maxlength="15" :counter="15" label="固定电话" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.yddhhm" :disabled="is_success" maxlength="11" :counter="11" label="移动电话" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.qqh" :disabled="is_success" maxlength="20" :counter="20" label="QQ号" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.wxh" :disabled="is_success" maxlength="50" :counter="50" label="微信号" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.yox" :disabled="is_success" maxlength="50" :counter="50" label="邮箱" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="lx.s" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_s(lx)" label="省"
										 clearable outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="lx.sh" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_sh(lx)" label="市"
										 clearable outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-select v-model="lx.qx" :disabled="is_success" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_qx(lx)" label="区县"
										 clearable outlined dense></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.jdb" :disabled="is_success" maxlength="50" :counter="50" label="街道办" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.xxdz" :disabled="is_success" maxlength="100" :counter="100" label="详细地址" clearable outlined dense></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6" lg="4">
										<bit-input v-model="lx.yzbm" :disabled="is_success" maxlength="6" :counter="6" label="邮政编码" clearable outlined dense></bit-input>
									</v-col>
									<!-- 按钮区 -->
									
									<v-col class="py-0 d-flex justify-space-around" cols="12" v-if="xxlx==2">
										<v-btn width="30%" color="blue darken-1" :disabled="is_success" dark @click="save()">保存</v-btn>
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
		zy_change,
		zy_cancel,
		zy_querybycjr,
		zy_querybycjrzh
	} from '../../../../apis/ctt-ziyuan-dw.js'


	export default {

		data: () => ({
			//是否正在编辑
			isEditing: true,
			//是否变更成功
			is_success: true,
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
			/* dw: {},
			lx: {}, */
			ywxh: null
		}),
		created() {
			let _paramObj = this.$bit.router.get(this);
			this.ywxh = _paramObj.ywxh;
			this.xxlx = _paramObj.xxlx;
			
			//通过单位序号传值判断是详细还是新建
			if(this.xxlx==1){//详细
			    this.dw={};
				this.lx={};
				this.is_success=true;
				// 通过接口获取
				const postData = {
					dwxh: _paramObj.dwxh
				};
				zy_query('dw', postData).then(resp => {
					console.log("created")
					this.dw = resp[0];
					this.lx = this.dw.lx[0] ? this.dw.lx[0] : this.lx;
					//父级单位存在，则初始化自动补全信息
					if (this.dw.fjdwxh) {
						this.items = [{
							item_text: this.dw.fjdwqch,
							item_value: this.dw.fjdwxh
						}]
					}
				});
			}else{
					this.dw={dwxh: null,fjdwxh: null,xzqhxh: null,dwlb: null,dwqch: null,zjlb: null,zjhm: null,sshy: null,fzjg: null,},
					this.lx= {gddhhm: "",yddhhm: "",qqh: "",wxh: "",yox: "",gj: "中国",s: "",sh: "",qx: "",jdb: "",xxdz: "",yzbm: "",},
				this.is_success=false;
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
			/**
			 * 新建保存
			 */
			save() {
				console.log(this.$route.query);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					this.dw.lx = [this.lx];
					const postData = {
						dw: [this.dw]
					}
					zy_add(this.ywxh, postData).then(resp => {
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			},
			/**
			 * 变更
			 */
			change() {
				console.log("change");
				//校验
				this.$refs.form.validate();
				if (this.valid) {
					this.dw.lx = [this.lx];
					const postData = {
						dw: [this.dw]
					}
					/* sqdw_change(this.ywxh, postData).then(resp => {
						this.is_success = true;
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					}); */
				} else {
					this.$message.error(this.$CT.ERR_NOT_NULL);
				}
			},
			/**
			 * 注销
			 */
			zhuxiao() {
				console.log("zhuxiao");
				this.$confirm("确认注销?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							console.log(this.dw)
							//调用注销接口
							const postData = {
								dwxh: this.dw.dwxh
							}
							/* sqdw_cancel(this.ywxh, postData).then(resp => {
								this.is_success = true;
								this.dw.issfyx = 0;
								this.$message.success(this.$CT.OPER_SUCCESS);
							}).catch((err) => {
								this.$message.error(err);
							}); */
						}
					}
				]);
			}
		},
	}
</script>
<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
