<template>
	<div class="page-detail pa-3">
	<!-- 业务基本信息 -->
	<template>
		<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
		<div class="seller-content">
			<div class="seller-div mb-3">
				<v-card class="pt-2">
					<v-card-text class="py-2 px-0 pb-0" elevation="5">
						<v-row class="pa-0 ma-0">
							<template>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="业务编号"></bit-input>
								</v-col>
							</template>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</div>
	</template>
	<template>
		<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
		<div class="seller-content">
			<div class="seller-div mb-3">
				<v-card class="pt-2">
		<!-- 拆分前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
				<v-row class="pa-0 ma-0">
					<!-- 宗地信息 -->
					<v-col class="py-0" cols="12" sm="6">
						<bit-input label="宗地序号" v-model="bussinfo.zdxh" disabled></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						 <bit-select label="地籍子区名称" v-model="bussinfo.djzqxh" :items="djzqxhItems" disabled item-text="djzqmc" item-value="djzqxh"></bit-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<bit-input label="宗地登记单元代码" v-model="bussinfo.zddjdydm" auto-grow disabled></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<bit-input label="宗地代码" v-model="bussinfo.zddm" auto-grow disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-select label="宗地特征码1" v-model="bussinfo.zdtzm1" :items="$selectList.zdtzm1" disabled item-text="dickey" item-value="dicvalue"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-select label="宗地特征码2" v-model="bussinfo.zdtzm" :items="$selectList.zdtzm" disabled item-text="dickey" item-value="dicvalue"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="路街巷" v-model="bussinfo.ljx" disabled auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="小区/院号" v-model="bussinfo.xqyh" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="东至" v-model="bussinfo.dz" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="西至" v-model="bussinfo.xz" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="南至" v-model="bussinfo.nz" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="北至" v-model="bussinfo.bz" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="坐落" v-model="bussinfo.zl" disabled auto-grow></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" disabled item-text="dickey" item-value="dicvalue"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="宗地面积" v-model="bussinfo.zdmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-select label="宗地用途" v-model="bussinfo.tdyt" :items="$selectList.zdyt" disabled item-text="dickey" item-value="dicvalue"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-select label="土地等级" v-model="bussinfo.tddj" :items="$selectList.tddj" disabled item-text="dickey" item-value="dicvalue"></bit-select>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="建筑总面积" v-model="bussinfo.jzzmj" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="容积率" v-model="bussinfo.rjl" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="建筑密度" v-model="bussinfo.jzmd" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="建筑限高" v-model="bussinfo.jzxg" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="要素代码" v-model="bussinfo.ysdm" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="图幅号" v-model="bussinfo.tfh" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="宗地图元序号" v-model="bussinfo.zdtyxh" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="宗地图元编码" v-model="bussinfo.zdtybm" disabled></bit-input>
					</v-col>
					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						<bit-input label="说明" v-model="bussinfo.shm" auto-grow disabled></bit-input>
					</v-col>
				</v-row>
		</v-container>
		<!-- 拆分后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-expansion-panels>
					<v-expansion-panel v-for="(zdItem,i) in newItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
								<v-row class="pa-0 ma-0">
									<!-- 宗地信息 -->
									<v-col v-if="zdItem.zdxh" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地序号" v-model="zdItem.zdxh" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="地籍子区名称" v-model="zdItem.djzqxh" :items="djzqxhItems" :readonly="is_success" item-text="djzqmc" item-value="djzqxh"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="zdItem.zddjdydm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地登记单元代码" v-model="zdItem.zddjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-if="zdItem.zddm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地代码" v-model="zdItem.zddm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地特征码1" v-model="zdItem.zdtzm1" :items="$selectList.zdtzm1" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地特征码2" v-model="zdItem.zdtzm" :items="$selectList.zdtzm" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="路街巷" v-model="zdItem.ljx" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="小区/院号" v-model="zdItem.xqyh" :rules="validateRules.NOEmpty" 
										maxlength="20" :counter="20" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="东至" v-model="zdItem.dz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="西至" v-model="zdItem.xz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="南至" v-model="zdItem.nz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="北至" v-model="zdItem.bz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="坐落" v-model="zdItem.zl" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="面积单位" v-model="zdItem.mjdw" :items="$selectList.mjdw" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地面积" v-model="zdItem.zdmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地用途" v-model="zdItem.tdyt" :items="$selectList.zdyt" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="土地等级" v-model="zdItem.tddj" :items="$selectList.tddj" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑总面积" v-model="zdItem.jzzmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="容积率" v-model="zdItem.rjl" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑密度" v-model="zdItem.jzmd" :rules="validateRules.floatRules"
										maxlength="5" :counter="5" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑限高" v-model="zdItem.jzxg" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="要素代码" v-model="zdItem.ysdm" :rules="validateRules.NOEmpty"
										maxlength="10" :counter="10" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="图幅号" v-model="zdItem.tfh" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地图元序号" v-model="zdItem.zdtyxh" :rules="validateRules.intRules"
										maxlength="20" :counter="20" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地图元编码" v-model="zdItem.zdtybm" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="说明" v-model="zdItem.shm" :rules="validateRules.NOEmpty" auto-grow
										maxlength="500" :counter="500" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>

								</v-row>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
				<v-btn v-show="!is_success" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
					添加
				</v-btn>
				<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
					保存
				</v-btn>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>拆分前</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>

			<v-btn>
				<span>拆分后</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>
		</v-bottom-navigation>
		</v-card>
		</div>
		</div>
	</template>
	</div>
</template>

<script>
	import {NOEmpty, floatRules, float2Rules,float2NullRules, float3Rules, float6Rules, intRules} from '../../../../common/validate-rules'
	import { getZdByTj,zdSplit } from '../../../../apis/zd'
	export default {
		data: () => ({
			
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: false, //拆分前区域
			isEditing_2: true, //拆分后区域
			//是否变更成功
			is_success: false,
			bussinfo: null, //拆分前幢
			newItems: [], //拆分后幢集合
			valid: true, //form表单校验结果
			rows: 1,//textarea默认一行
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
				float2NullRules,
				float3Rules,
				float6Rules,
				intRules
			}
		}),
		created() {
			//获取地籍子区
			console.log("created")
			// this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
			// 	.then(res => {
			// 		for(let i in res){
			// 			res[i].djzqxh=res[i].djzqxh+""
			// 		}
			// 		this.djzqxhItems = res
			// 	})
			// 通过接口获取
			// let pData = {"query": {}}
			// pData.query.zdxh = this.$route.query.zdxh
			// pData.query.issfyx = "1"
			// getZdByTj(pData).then(resp => {
			// 	//获取数据并校验数据
			// 	console.log(pData)
			// 	let obj = resp[0]
			// 	let tzm = obj.zdtzm
			// 	if(tzm.length==2){
			// 		obj.zdtzm1 = tzm.substring(0,1)
			// 		obj.zdtzm = tzm.substring(1)
			// 	}else{
			// 		obj.zdtzm1 = ''
			// 	}
				this.bussinfo = this.$bit.router.get(this);
				this.bussinfo.djzqxh = this.bussinfo.djzqxh + ""
				// 默认将原幢信息复制两份到拆分后的幢
				let newzd1 = JSON.parse(JSON.stringify(this.bussinfo));
				newzd1.ywbh = null;
				newzd1.zdxh = null;
				newzd1.zddjdydm = null;
				newzd1.zddm = null;
				this.newItems.push(newzd1);
				let newzd2 = JSON.parse(JSON.stringify(this.bussinfo));
				newzd2.ywbh = null;
				newzd2.zdxh = null;
				newzd2.zddjdydm = null;
				newzd2.zddm = null;
				this.newItems.push(newzd2);
			// });
		},
		watch: {

		},
		methods: {
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newzd1 = JSON.parse(JSON.stringify(this.bussinfo));
					newzd1.ywbh = null;
					newzd1.zdxh = null;
					newzd1.zddjdydm = null;
					newzd1.zddm = null;
					this.newItems.push(newzd1);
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
					zdSplit(this.bussinfo, objList).then(resp => {
						console.log(resp)
						if(resp && resp.zd && resp.zd.length>0){
							this.newItems=[]
							for (let i=0;i < resp.zd.length;i++){
								let obj = resp.zd[i]
								let tzm = obj.zdtzm
								if(tzm.length==2){
									obj.zdtzm1 = tzm.substring(0,1)
									obj.zdtzm = tzm.substring(1)
								}else{
									obj.zdtzm1 = ''
								}
								this.newItems.push(obj)
							}
						}
						this.is_success = true;
						
						this.$message.success("拆分成功");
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
