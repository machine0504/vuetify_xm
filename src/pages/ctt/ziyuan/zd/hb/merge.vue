<template>
	<!-- 业务基本信息 -->
	<v-container>
		<template v-if="ywbh !=null ">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh"></bit-input>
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
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(zdItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<!-- <v-card class=""> -->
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
									<bit-input label="宗地代码" v-model="zdItem.zddm"  disabled></bit-input>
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
									maxlength="20" :counter="20" disabled  ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="东至" v-model="zdItem.dz"
									maxlength="100" :counter="100" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="西至" v-model="zdItem.xz"
									maxlength="100" :counter="100" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="南至" v-model="zdItem.nz"
									maxlength="100" :counter="100" disabled ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="北至" v-model="zdItem.bz"
									maxlength="100" :counter="100" disabled ></bit-input>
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
						<!-- </v-card> -->
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="zdxx" class=" pa-3">
					<v-row>
						<!-- 宗地信息 -->
						<v-col v-if="zdxx.zdxh" class="py-0" cols="12" sm="6">
							<bit-input label="宗地序号" v-model="zdxx.zdxh"  disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="地籍子区名称" :disabled="!isEditing_2" :clearable="isEditing_2" v-model="zdxx.djzqxh" item-text="djzqmc"
							 item-value="djzqxh" :rules="validateRules.NOEmpty" :items="djzqxhItems" ></bit-select>
						</v-col>
						<v-col v-if="zdxx.zddjdydm" class="py-0" cols="12" sm="6">
							<bit-input label="宗地登记单元代码" v-model="zdxx.zddjdydm" auto-grow  disabled></bit-input>
						</v-col>
						<v-col v-if="zdxx.zddm" class="py-0" cols="12" sm="6">
							<bit-input label="宗地代码" v-model="zdxx.zddm" disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="宗地特征码1" :disabled="!isEditing_2" :clearable="isEditing_2" v-model="zdxx.zdtzm1" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm1" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="宗地特征码2" :disabled="!isEditing_2" :clearable="isEditing_2" v-model="zdxx.zdtzm" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="路街巷" v-model="zdxx.ljx" maxlength="100" :counter="100" :rules="validateRules.NOEmpty"
							:disabled="!isEditing_2" :clearable="isEditing_2" auto-grow ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="小区/院号" v-model="zdxx.xqyh" maxlength="20" :counter="20"
							:disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="东至" v-model="zdxx.dz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="西至" v-model="zdxx.xz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="南至" v-model="zdxx.nz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="北至" v-model="zdxx.bz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="坐落" v-model="zdxx.zl"  :disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty"
							maxlength="100" :counter="100" auto-grow ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="面积单位" :disabled="!isEditing_2" :clearable="isEditing_2" v-model="zdxx.mjdw" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.mjdw" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="宗地面积" v-model="zdxx.zdmj" :rules="validateRules.float2Rules"
							maxlength="15" :counter="15" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="宗地用途" :disabled="!isEditing_2" :clearable="isEditing_2" v-model="zdxx.tdyt" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdyt" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="土地等级" :disabled="!isEditing_2" :clearable="isEditing_2" v-model="zdxx.tddj" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.tddj" ></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="建筑总面积" v-model="zdxx.jzzmj" :rules="validateRules.float2Rules"
							maxlength="15" :counter="15" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="容积率" v-model="zdxx.rjl" :rules="validateRules.float2Rules"
							maxlength="5" :counter="5" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="建筑密度" v-model="zdxx.jzmd" :rules="validateRules.floatRules"
							maxlength="5" :counter="5" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="建筑限高" v-model="zdxx.jzxg" :rules="validateRules.float2Rules"
							maxlength="5" :counter="5" :disabled="!isEditing_2" :clearable="isEditing_2" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="要素代码" v-model="zdxx.ysdm" :disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty"
							maxlength="10" :counter="10" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="图幅号" v-model="zdxx.tfh" :disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty"
							maxlength="100" :counter="100" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="宗地图元序号" v-model="zdxx.zdtyxh" :disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.intRules"
							maxlength="20" :counter="20" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="宗地图元编码" v-model="zdxx.zdtybm" :disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty"
							maxlength="100" :counter="100" ></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="说明" v-model="zdxx.shm" :disabled="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty"
							maxlength="500" :counter="500" auto-grow ></bit-input>
						</v-col>
					</v-row>
					<v-col class="py-0 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="!is_success" @click="mergeSave()">保存</v-btn>
					</v-col>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn>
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
			float2NullRules,
			float3Rules,
			float6Rules,
			intRules
		} from '@/common/validate-rules';
	import { zdMerge } from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_2: true, //合并后区域
			//是否变更成功
			is_success: false,
			zdxx: null, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
			djzqxhItems:[],
			ywbh:null,
			//校验规则
			validateRules: {
			    NOEmpty,
				floatRules,
				float2Rules,
				float2NullRules,
				float3Rules,
				float6Rules,
				intRules
			}
		}),
		computed: {
		},
		created() {
			//获取地籍子区
			console.log("created")
			//初始化地籍子区数据
			this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
			.then(res => {
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].djzqxh+=''
					}
					this.djzqxhItems = itemList
				}
			})
			//vuex获取待合并宗地信息
			// this.oldItems=this.$store.state.CTTYw.zd.zdList;
			let lsList = this.$store.state.CTTYw.zd.zdList
			console.log(this.$store.state.CTTYw.zd.zdList)
			//循环处理宗地实际值中没有 字段zdtzm1的问题
			for (let i=0;i < lsList.length;i++){
				let obj = lsList[i]
				obj.djzqxh +=''
				let tzm = obj.zdtzm
				if(tzm&&tzm.length==2){
					obj.zdtzm1 = tzm.substring(0,1)
					obj.zdtzm = tzm.substring(1)
				}else{
					obj.zdtzm1 = ''
				}
				this.oldItems.push(obj)
			}
			//默认将第一个待合并户信息复制到合并后的户
			this.zdxx = JSON.parse(JSON.stringify(this.oldItems[0]))
			this.zdxx.ywbh = null;
			this.zdxx.zdxh = null;
			this.zdxx.zddjdydm = null;
			this.zdxx.zddm = null;
		},
		watch: {

		},
		methods: {
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.zdxx.zdtzm1 && this.zdxx.zdtzm){
						this.zdxx.zdtzm = this.zdxx.zdtzm1+this.zdxx.zdtzm
					}
					zdMerge(this.oldItems, this.zdxx).then(resp => {
						console.log(resp)
						this.ywbh=resp.ywbh
						let zd = resp.zd[0]
						this.zdxx.zdxh = zd.zdxh
						this.zdxx.zddjdydm = zd.zddjdydm
						this.zdxx.zddm = zd.zddm
						this.is_success = true
						this.$message.success("合并成功");
					}).catch((err) => {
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
