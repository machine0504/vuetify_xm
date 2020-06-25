<template>
	<v-container>
		<!-- 拆分前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-card v-if="zdxx" class="light-blue lighten-3 pa-3">
				<v-row>
					<!-- 宗地信息 -->
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="宗地序号" v-model="zdxx.zdxh" outlined dense disabled></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="地籍子区名称" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zdxx.djzqxh" hint="必填" persistent-hint item-text="djzqmc"
						 item-value="djzqxh" :items="djzqxhItems" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="宗地登记单元代码" v-model="zdxx.zddjdydm" auto-grow outlined :rows="rows" dense disabled></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="宗地代码" v-model="zdxx.zddm" outlined dense disabled></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="宗地特征码1" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zdxx.zdtzm1" hint="必填" persistent-hint item-text="dickey"
						 item-value="dicvalue" :items="$selectList.zdtzm1" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="宗地特征码2" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zdxx.zdtzm" hint="必填" persistent-hint item-text="dickey"
						 item-value="dicvalue" :items="$selectList.zdtzm" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="路街巷" v-model="zdxx.ljx" maxlength="100" :counter="100"
						:readonly="!isEditing_1" :clearable="isEditing_1" auto-grow outlined :rows="rows" dense></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="小区/院号" v-model="zdxx.xqyh" maxlength="20" :counter="20"
						:readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="东至" v-model="zdxx.dz"
						maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="西至" v-model="zdxx.xz"
						maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="南至" v-model="zdxx.nz"
						maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="北至" v-model="zdxx.bz"
						maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="坐落" v-model="zdxx.zl" :rows="rows" :readonly="!isEditing_1" :clearable="isEditing_1" hint="必填" persistent-hint
						maxlength="100" :counter="100" auto-grow outlined dense></v-textarea>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="面积单位" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zdxx.mjdw" hint="必填" persistent-hint item-text="dickey"
						 item-value="dicvalue" :items="$selectList.mjdw" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="宗地面积" v-model="zdxx.zdmj"
						maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="宗地用途" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zdxx.tdyt" hint="必填" persistent-hint item-text="dickey"
						 item-value="dicvalue" :items="$selectList.zdyt" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-select label="土地等级" :readonly="!isEditing_1" :clearable="isEditing_1" v-model="zdxx.tddj" hint="必填" persistent-hint item-text="dickey"
						 item-value="dicvalue" :items="$selectList.tddj" outlined dense></v-select>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="建筑总面积" v-model="zdxx.jzzmj" type="number"
						maxlength="15" :counter="15" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="容积率" v-model="zdxx.rjl" type="number"
						maxlength="5" :counter="5" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="建筑密度" v-model="zdxx.jzmd" type="number"
						maxlength="5" :counter="5" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="建筑限高" v-model="zdxx.jzxg" type="number"
						maxlength="5" :counter="5" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="要素代码" v-model="zdxx.ysdm" :readonly="!isEditing_1" :clearable="isEditing_1"
						maxlength="10" :counter="10" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="图幅号" v-model="zdxx.tfh" :readonly="!isEditing_1" :clearable="isEditing_1" 
						maxlength="100" :counter="100" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="宗地图元序号" v-model="zdxx.zdtyxh" :readonly="!isEditing_1" :clearable="isEditing_1" type="number" 
						maxlength="20" :counter="20" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-text-field label="宗地图元编码" v-model="zdxx.zdtybm" :readonly="!isEditing_1" :clearable="isEditing_1" 
						maxlength="100" :counter="100" outlined dense></v-text-field>
					</v-col>
					<v-col class="py-0" cols="12" sm="6">
						<v-textarea label="说明" v-model="zdxx.shm" :rows="rows" :readonly="!isEditing_1" :clearable="isEditing_1" 
						maxlength="500" :counter="500" auto-grow outlined dense></v-textarea>
					</v-col>
				</v-row>
			</v-card>
		</v-container>
		<!-- 拆分后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-expansion-panels>
					<v-expansion-panel v-for="(zdItem,i) in newItems" :key="i" active-class="light-blue lighten-3">
						<v-expansion-panel-header>序号{{i+1}}
							<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
						</v-expansion-panel-header>
						<v-expansion-panel-content>
							<v-card class="light-blue lighten-3">
								<v-row>
									<!-- 宗地信息 -->
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="宗地序号" v-model="zdItem.zdxh" outlined dense disabled></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="地籍子区名称" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zdItem.djzqxh" hint="必填" persistent-hint item-text="djzqmc"
										 item-value="djzqxh" :rules="validateRules.NOEmpty" :items="djzqxhItems" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="宗地登记单元代码" v-model="zdItem.zddjdydm" auto-grow outlined :rows="rows" dense disabled></v-textarea>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="宗地代码" v-model="zdItem.zddm" outlined dense disabled></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="宗地特征码1" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zdItem.zdtzm1" hint="必填" persistent-hint item-text="dickey"
										 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm1" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="宗地特征码2" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zdItem.zdtzm" hint="必填" persistent-hint item-text="dickey"
										 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="路街巷" v-model="zdItem.ljx" maxlength="100" :counter="100"
										:readonly="!isEditing_2" :clearable="isEditing_2" auto-grow outlined :rows="rows" dense></v-textarea>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="小区/院号" v-model="zdItem.xqyh" maxlength="20" :counter="20"
										:readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="东至" v-model="zdItem.dz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="西至" v-model="zdItem.xz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="南至" v-model="zdItem.nz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="北至" v-model="zdItem.bz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="坐落" v-model="zdItem.zl" :rows="rows" :readonly="!isEditing_2" :clearable="isEditing_2" :rules="validateRules.NOEmpty" hint="必填" persistent-hint
										maxlength="100" :counter="100" auto-grow outlined dense></v-textarea>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="面积单位" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zdItem.mjdw" hint="必填" persistent-hint item-text="dickey"
										 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.mjdw" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="宗地面积" v-model="zdItem.zdmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="宗地用途" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zdItem.tdyt" hint="必填" persistent-hint item-text="dickey"
										 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdyt" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-select label="土地等级" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zdItem.tddj" hint="必填" persistent-hint item-text="dickey"
										 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.tddj" outlined dense></v-select>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="建筑总面积" v-model="zdItem.jzzmj" type="number"
										maxlength="15" :counter="15" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="容积率" v-model="zdItem.rjl" type="number"
										maxlength="5" :counter="5" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="建筑密度" v-model="zdItem.jzmd" type="number"
										maxlength="5" :counter="5" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="建筑限高" v-model="zdItem.jzxg" type="number"
										maxlength="5" :counter="5" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="要素代码" v-model="zdItem.ysdm" :readonly="!isEditing_2" :clearable="isEditing_2"
										maxlength="10" :counter="10" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="图幅号" v-model="zdItem.tfh" :readonly="!isEditing_2" :clearable="isEditing_2" 
										maxlength="100" :counter="100" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="宗地图元序号" v-model="zdItem.zdtyxh" :readonly="!isEditing_2" :clearable="isEditing_2" type="number" 
										maxlength="20" :counter="20" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-text-field label="宗地图元编码" v-model="zdItem.zdtybm" :readonly="!isEditing_2" :clearable="isEditing_2" 
										maxlength="100" :counter="100" outlined dense></v-text-field>
									</v-col>
									<v-col class="py-0" cols="12" sm="6">
										<v-textarea label="说明" v-model="zdItem.shm" :rows="rows" :readonly="!isEditing_2" :clearable="isEditing_2" 
										maxlength="500" :counter="500" auto-grow outlined dense></v-textarea>
									</v-col>

								</v-row>
							</v-card>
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
	</v-container>
</template>

<script>
	import {NOEmpty, floatRules, float2Rules,float2NullRules, float3Rules, float6Rules, intRules} from '../../../common/validate-rules'
	import { getZdByTj,zdSplit } from '../../../apis/zd'
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: false, //拆分前区域
			isEditing_2: true, //拆分后区域
			//是否变更成功
			is_success: false,
			zdxx: null, //拆分前幢
			newItems: [], //拆分后幢集合
			valid: true, //form表单校验结果
			rows: 1,//textarea默认一行
			djzqxhItems:[],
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
			this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
				.then(res => {
					this.djzqxhItems = res
				})
			// 通过接口获取
			let pData = {"query": {}}
			pData.query.zdxh = this.$route.query.zdxh
			pData.query.issfyx = "1"
			getZdByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				let obj = resp[0]
				let tzm = obj.zdtzm
				if(tzm.length==2){
					obj.zdtzm1 = tzm.substring(0,1)
					obj.zdtzm = tzm.substring(1)
				}else{
					obj.zdtzm1 = ''
				}
				this.zdxx = obj
				//默认将原幢信息复制两份到拆分后的幢
				let newzd1 = JSON.parse(JSON.stringify(this.zdxx));
				newzd1.ywbh = null;
				newzd1.zdxh = null;
				newzd1.zddjdydm = null;
				newzd1.zddm = null;
				this.newItems.push(newzd1);
				let newzd2 = JSON.parse(JSON.stringify(this.zdxx));
				newzd2.ywbh = null;
				newzd2.zdxh = null;
				newzd2.zddjdydm = null;
				newzd2.zddm = null;
				this.newItems.push(newzd2);
			});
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
					let newzd1 = JSON.parse(JSON.stringify(this.zdxx));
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
					zdSplit(this.zdxx, objList).then(resp => {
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
