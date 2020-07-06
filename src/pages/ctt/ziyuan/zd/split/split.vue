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
	<template>
		<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
		<div class="seller-content">
			<div class="seller-div mb-3">
				<v-card class="pt-2">
		<!-- 拆分前 -->
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4">
				<v-row class="pa-0 ma-0" v-if="!ywbh_yw">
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
				<v-expansion-panels v-model="panel">
					<v-expansion-panel v-for="(zdItem,i) in newItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="i > 1 && !ywbh_yw" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
								<v-row class="pa-0 ma-0">
									<!-- 宗地信息 -->
									<v-col v-if="zdItem.zdxh" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地序号" v-model="zdItem.zdxh" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="地籍子区名称" v-model="zdItem.djzqxh" :items="djzqxhItems" :disabled="is_success" item-text="djzqmc" item-value="djzqxh"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="zdItem.zddjdydm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地登记单元代码" v-model="zdItem.zddjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-if="zdItem.zddm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地代码" v-model="zdItem.zddm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地特征码1" v-model="zdItem.zdtzm1" :items="$selectList.zdtzm1" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地特征码2" v-model="zdItem.zdtzm" :items="$selectList.zdtzm" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="路街巷" v-model="zdItem.ljx" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="小区/院号" v-model="zdItem.xqyh" :rules="validateRules.NOEmpty" 
										maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="东至" v-model="zdItem.dz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="西至" v-model="zdItem.xz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="南至" v-model="zdItem.nz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="北至" v-model="zdItem.bz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="坐落" v-model="zdItem.zl" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="面积单位" v-model="zdItem.mjdw" :items="$selectList.mjdw" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地面积" v-model="zdItem.zdmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地用途" v-model="zdItem.tdyt" :items="$selectList.zdyt" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="土地等级" v-model="zdItem.tddj" :items="$selectList.tddj" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑总面积" v-model="zdItem.jzzmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="容积率" v-model="zdItem.rjl" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑密度" v-model="zdItem.jzmd" :rules="validateRules.floatRules"
										maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑限高" v-model="zdItem.jzxg" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="要素代码" v-model="zdItem.ysdm" :rules="validateRules.NOEmpty"
										maxlength="10" :counter="10" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="图幅号" v-model="zdItem.tfh" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地图元序号" v-model="zdItem.zdtyxh" :rules="validateRules.intRules"
										maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地图元编码" v-model="zdItem.zdtybm" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="说明" v-model="zdItem.shm" :rules="validateRules.NOEmpty" auto-grow
										maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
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
		</v-card>
		</div>
		</div>
	</template>
	</div>
</template>

<script>
	import {NOEmpty, floatRules, float2Rules,float2NullRules, float3Rules, float6Rules, intRules} from '../../../../../common/validate-rules'
	import { getZdByTj } from '../../../../../apis/zd'
	import {
		zy_add,
		zdSplit,
		zy_query
	} from '../../../../../apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			panel: 0,
			paramObj:null,
			ywbh_yw:null,
			ywobj:null,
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
			// this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
			// 	.then(res => {
			// 		for(let i in res){
			// 			res[i].djzqxh=res[i].djzqxh+""
			// 		}
			// 		this.djzqxhItems = res
			// 	})
			this.paramObj = this.$bit.router.get(this);
			//首次拆分
			if(this.paramObj.item){
				let postData = {
					zdxh:this.paramObj.item.zdxh
				}
				zy_query('zd',postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						this.yw_obj = resp
						let obj = resp.rows[0]
						let tzm = obj.zdtzm
						obj.djzqxh +=''
						if(tzm.length==2){
							obj.zdtzm1 = tzm.substring(0,1)
							obj.zdtzm = tzm.substring(1)
						}else{
							obj.zdtzm1 = ''
						}
						this.bussinfo = obj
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
					}else{
						this.$message.error("查询成功,但是返回宗地数据为空")
					}
				})
				
			}else{
				let postData = {}
				postData.ywbh = this.paramObj.ywbh
				zy_query('zd',postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						this.ywobj = resp
						console.log(this.ywobj)
						this.activeBtn =1
						this.newItems = resp.rows
						for(let i=0;i<resp.rows.length;i++){
							resp.rows[i].djzqxh += ''
							if(resp.rows[i].zdtzm.length == 2){
								this.newItems[i].zdtzm1 = resp.rows[i].zdtzm.substring(0,1)
								this.newItems[i].zdtzm = resp.rows[i].zdtzm.substring(1)
							}else{
								this.newItems[i].zdtzm1 = ''
							}
							
						}
						if(resp.ywbh){
							this.ywbh_yw = resp.ywbh
						}
					}else{
						this.$message.error("查询成功,但是返回宗地数据为空")
					}
					this.checkIfEdit()
				})
				
				
			}
			
		},
		watch: {

		},
		methods: {
			
			//校验是否编辑
			checkIfEdit(){
				console.log(this.paramObj.ywbh)
				console.log(this.ywobj)
				if(this.paramObj.ywbh && this.ywobj && this.ywobj.ztmc && this.ywobj.ztmc =='进行中' && this.ywobj.hdwzh && this.ywobj.hdwzh =='首活动'){//业务列表至详细
					this.is_success = false
					this.is_show_btn = true
					console.log(111)
				}else{
					this.is_success = true
					this.is_show_btn = false
					
					console.log(222)
				}
			},
			/**
			 * 添加
			 */
			addNew() {
				if (this.newItems.length >= 5) {
					this.$message.error("目前最多拆分为5个!", 2000);
				} else {
					let newzd1 = JSON.parse(JSON.stringify(this.newItems[0]));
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
						this.ywbh_yw = resp.ywbh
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
			},
			
			save(){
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
					console.log(objList)
					const postData = {
						ywxh: 6653,
						ywbh: this.ywbh_yw,
						zd: objList
					}
					console.log(postData)
					zy_add('zd', postData).then(resp => {
						this.ywbh_yw = resp.ywbh
						console.log(resp)
						if(resp && resp.zd && resp.zd.length>0){
							this.newItems=[]
							for (let i=0;i < resp.zd.length;i++){
								let obj = resp.zd[i]
								let tzm = obj.zdtzm
								obj.djzqxh += ''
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
