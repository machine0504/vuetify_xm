<template>
	<div class="page-detail pa-3">
		<!-- 注销情况 -->
		<template >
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
		</template>
		<!-- 户信息 -->
		<template>
			<div class="bit-title"><bit-title title="户信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-form ref="form" v-model="valid">
							<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-row class="pa-0 ma-0">
									<v-col v-show="obj.hxh" class="py-0" cols="12" sm="6">
									<bit-input label="户序号" v-model="obj.hxh" disabled></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="幢坐落" v-model="zxh" :items="zh1" disabled item-text="zl" item-value="zxh"
										:rules="validateRules.NOEmpty" @change="getQxf(zxh)"></bit-select>
									</v-col>
									<v-col v-show="jzhwzht" class="py-0" cols="12" sm="6">
										<bit-input label="建筑物状态" v-model="jzhwzht" disabled></bit-input>
									</v-col>
									<v-col v-show="obj.hdjdydm" class="py-0" cols="12" sm="6">
										<bit-input label="户登记单元代码" v-model="obj.hdjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-show="obj.fbm" class="py-0" cols="12" sm="6">
										<bit-input label="户编码" v-model="obj.fbm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="户号" v-model="obj.hh"  
										maxlength="6" :counter="6" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="起始层" v-model="obj.qsc" 
										maxlength="3" :counter="3" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="终止层" v-model="obj.zhzhc" 
										maxlength="3" :counter="3" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="名义层" v-model="obj.mylc" 
										maxlength="3" :counter="3" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="单元" v-model="obj.dy" 
										maxlength="100" :counter="100" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="室号/部位" v-model="obj.fh" 
										maxlength="100" :counter="100" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col v-show="obj.zl" class="py-0" cols="12" sm="6">
										<bit-input label="坐落" v-model="obj.zl" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="建筑结构" v-model="obj.jzjg" :items="$selectList.jzjg" disabled
										item-text="dickey" item-value="dickey" ></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="规划用途" v-model="obj.ghyt" :items="$selectList.ghyt" disabled
										item-text="dickey" item-value="dickey" ></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="房屋类型" v-model="obj.fwlx" :items="$selectList.fwlx" disabled
										item-text="dickey" item-value="dickey" ></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="户型" v-model="obj.hx" :items="$selectList.hx" disabled
										item-text="dickey" item-value="dickey" ></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="户型结构" v-model="obj.hxjg" :items="$selectList.hxjg" disabled
										item-text="dickey" item-value="dickey" ></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-select label="面积单位" v-model="obj.mjdw" :items="$selectList.mjdw" disabled
										item-text="dickey" item-value="dickey" ></bit-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="建筑面积" v-model="obj.jzmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="套内建筑面积" v-model="obj.tnjzmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="分摊建筑面积" v-model="obj.ftjzmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="地下部分建筑面积" v-model="obj.dxbfjzmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="其他建筑面积" v-model="obj.qtjzmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="分摊系数" v-model="obj.ftxs" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="共有土地面积" v-model="obj.gytdmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="分摊土地面积" v-model="obj.fttdmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="独用土地面积" v-model="obj.dytdmj" 
										maxlength="15" :counter="15" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<bit-input label="说明" v-model="obj.shm"  auto-grow
										maxlength="500" :counter="500" disabled :clearable="!is_success"></bit-input>
									</v-col>
									<!-- 按钮区 -->
									<v-col v-if="isEditing" class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="60%" color="blue darken-1" :disabled="is_success" dark @click="cancel(3731)">注销申请</v-btn>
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
	} from '../../../../apis/ctt-hu.js'


	export default {

		data: () => ({
			rows: 1,
			//是否正在编辑
			isEditing: true,
			is_success: false,
			//form表单校验结果
			valid: true,
			//form 输入项
			obj: {},
			zh1: [],
			jzhwzht:'',
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules,
				intRules,
				floorRules
			},
		}),
		created() {
			
			this.obj=this.$store.state.CTTYw.zy.target
			this.zxh=this.obj.zxh+""
			zy_querybycjrzh("zh1").then(resp => {
				for(let i in resp){
					resp[i].zxh=resp[i].zxh+""
				}
				this.zh1 = resp;
				/* for(let i in this.zh1){
					
					if (this.obj.zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						break;
					}
				} */
				
			}).catch((err) => {
				this.$message.error(err);
			});
			
		},
		computed: {

		},

		methods: {
			getQxf(zxh){
				for(let i in this.zh1){
					if (zxh == this.zh1[i].zxh){
						this.jzhwzht = this.zh1[i].qxfmc
						return null;
					}
				}
			},
			/**
			 * 注销
			 */
			cancel(ywxh) {
				alert(this.zxyy);
				this.$confirm("确认注销?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							const postData = {
								ywxh: "1333",
								ywbh: null,
								h: [this.obj]
							}
							zy_cancel("h", postData).then(resp => {
								this.is_success = true;
								this.$message.success(this.$CT.OPER_SUCCESS);
							}).catch((err) => {
								this.$message.error(err);
							});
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
