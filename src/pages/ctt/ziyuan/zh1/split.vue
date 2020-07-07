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
			<div class="bit-title">
				<bit-title title="宗地信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<!-- 拆分前 -->
						<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
							<v-row class="pa-0 ma-0" v-if="!ywbh_yw">
								<!-- 楼栋信息 -->
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢序号" v-model="bussinfo.zxh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="建筑物状态" disabled v-model="bussinfo.jzhwzht" item-text="text" item-value="value" :items="qxfItems"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢登记单元代码" v-model="bussinfo.zhdjdydm" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢编码" v-model="bussinfo.zhbm" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="宗地坐落" disabled v-model="bussinfo.zdxh" item-text="zl" item-value="zdxh" :items="zdxhItems"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="项目名称" v-model="bussinfo.xmmc" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="开发单位" v-model="bussinfo.kfdwmc" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="路街巷" v-model="bussinfo.ljx" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="小区/院号" v-model="bussinfo.xqyh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="楼号" v-model="bussinfo.lh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="坐落" v-model="bussinfo.zl" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="总层数" v-model="bussinfo.zcs" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地上层数" v-model="bussinfo.dscs" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地下层数" v-model="bussinfo.dxcs" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<!-- <v-menu v-model="menu1" :close-on-content-click="false" :nudge-right="40" transition="scale-transition"
									 offset-y min-width="290px">
										<template v-slot:activator="{ on, attrs }">
											<bit-input label="建成年代" color="#9575cd" v-model="bussinfo.jcnd" v-bind="attrs" v-on="on"></bit-input>
										</template>
										<v-date-picker v-model="bussinfo.jcnd" @input="menu1 = false"></v-date-picker>
									</v-menu> -->
									<bit-date disabled label="建成年代" v-model="bussinfo.jcnd"></bit-date>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="面积单位" disabled v-model="bussinfo.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="建筑面积" v-model="bussinfo.jzmj" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地上面积" v-model="bussinfo.dsmj" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="地下面积" v-model="bussinfo.dxmj" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="建筑结构" disabled v-model="bussinfo.jzjg1" item-text="dickey" item-value="dickey" :items="$selectList.jzjg"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-select label="规划用途" disabled v-model="bussinfo.ghyt1" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="分摊系数" v-model="bussinfo.ftxs" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="共有土地面积" v-model="bussinfo.gytdmj" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="分摊土地面积" v-model="bussinfo.fttdmj" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="独用土地面积" v-model="bussinfo.dytdmj" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢图元序号" v-model="bussinfo.ztyxh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="幢图元编码" v-model="bussinfo.ztybm" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6">
									<bit-input label="说明" v-model="bussinfo.shm" disabled auto-grow></bit-input>
								</v-col>
							</v-row>
						</v-container>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(zhItem,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
											<!-- <v-btn v-show="i > 1 && !ywbh_yw" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn> -->
										</v-expansion-panel-header>
										<v-expansion-panel-content>
												<v-row class="pa-0 ma-0">
													<!-- 楼栋信息 -->
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="幢序号" v-model="zhItem.zxh" disabled></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-select label="建筑物状态" :readonly="!isEditing_2" :disabled="is_success" v-model="zhItem.jzhwzht" 
														item-text="text" item-value="value" :rules="validateRules.NOEmpty" :items="qxfItems"></bit-select>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="幢登记单元代码" v-model="zhItem.zhdjdydm" auto-grow disabled></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="幢编码" v-model="zhItem.zhbm" disabled></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-select label="宗地坐落" :disabled="is_success" :clearable="!is_success" v-model="zhItem.zdxh" 
														item-text="zl" item-value="zdxh" :rules="validateRules.NOEmpty" :items="zdxhItems"></bit-select>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="项目名称" v-model="zhItem.xmmc" :disabled="is_success" :clearable="!is_success" 
														maxlength="50" :counter="50"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="开发单位" v-model="bussinfo.kfdwmc" disabled auto-grow></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="路街巷" v-model="zhItem.ljx" :rules="validateRules.NOEmpty" :disabled="is_success" 
														:clearable="!is_success" maxlength="100" :counter="100" auto-grow></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="小区/院号" v-model="zhItem.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="楼号" v-model="zhItem.lh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="坐落" v-model="zhItem.zl" auto-grow disabled></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="总层数" v-model="zhItem.zcs" :rules="validateRules.intRules" maxlength="6" :counter="6"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="地上层数" v-model="zhItem.dscs" :rules="validateRules.intRules" maxlength="4" :counter="4"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="地下层数" v-model="zhItem.dxcs" :rules="validateRules.intRules" maxlength="4" :counter="4"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-date label="建成年代" v-model="bussinfo.jcnd" :disabled="is_success" :rules="validateRules.NOEmpty"></bit-date>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-select label="面积单位" :disabled="is_success" v-model="zhItem.mjdw" item-text="dickey" item-value="dickey" 
														:rules="validateRules.NOEmpty" :items="$selectList.mjdw"></bit-select>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="建筑面积" v-model="zhItem.jzmj" :rules="validateRules.floatRules" maxlength="15"
														 :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="地上面积" v-model="zhItem.dsmj" :rules="validateRules.floatRules" maxlength="15"
														 :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="地下面积" v-model="zhItem.dxmj" :rules="validateRules.floatRules" maxlength="15"
														 :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-select label="建筑结构" :disabled="is_success" v-model="zhItem.jzjg1" item-text="dickey" item-value="dickey"
														:rules="validateRules.NOEmpty" :items="$selectList.jzjg"></bit-select>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-select label="规划用途" :disabled="is_success" v-model="zhItem.ghyt1" item-text="dickey" item-value="dickey"
														:rules="validateRules.NOEmpty" :items="$selectList.ghyt"></bit-select>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="分摊系数" v-model="zhItem.ftxs" :disabled="is_success" :clearable="!is_success"
														type="number" maxlength="15" :counter="15"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="共有土地面积" v-model="zhItem.gytdmj" :disabled="is_success" :clearable="!is_success"
														type="number" maxlength="15" :counter="15"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="分摊土地面积" v-model="zhItem.fttdmj" :disabled="is_success" :clearable="!is_success"
														 type="number" maxlength="15" :counter="15"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="独用土地面积" v-model="zhItem.dytdmj" :disabled="is_success" :clearable="!is_success"
														 type="number" maxlength="15" :counter="15"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="幢图元序号" v-model="zhItem.ztyxh" :disabled="is_success" :clearable="!is_success"
														type="number" maxlength="20" :counter="20"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="幢图元编码" v-model="zhItem.ztybm" :disabled="is_success" :clearable="!is_success"
														maxlength="100" :counter="100"></bit-input>
													</v-col>
													<v-col class="py-0" cols="12" sm="6">
														<bit-input label="说明" v-model="zhItem.shm" :disabled="is_success" :clearable="!is_success"
														maxlength="500" :counter="500" auto-grow></bit-input>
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
					</v-card>
				</div>
			</div>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float3Rules,
		float6Rules,
		intRules
	} from '@/common/validate-rules'
	import {
		getZh1ByTj,
		zh1Split
	} from '@/apis/ctt-zh'
	import DatePicker from '@/components/date/DatePicker.vue'
	import {
		zy_add,
		zdSplit,
		zhSplit,
		zy_query
	} from '@/apis/ctt-yw/zy.js'
	export default {
		components: {
		},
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
				floatRules,
				float3Rules,
				float6Rules,
				intRules
			},
			bussinfo: {}, //拆分前幢
			newItems: [], //拆分后幢集合
			valid: true, //form表单校验结果
			rows: 1, //textarea默认一行
			menu1: false, //日期组件
			qxfItems: [
				{
					text: '期房',
					value: 2,
				},
				{
					text: '现房',
					value: 3,
				}
			],
			zdxhItems: [],
		}),
		created() {
			this.paramObj = this.$bit.router.get(this);
			console.log(this.paramObj)
			//获取宗地
			this.$http.post("/businesszy/zd/query", {
					"query": {
						"issfyx": "1"
					}
				})
				.then(res => {
					this.zdxhItems = res.rows
					console.log(res)
				});
			
			//首次拆分
			if(this.paramObj.item){
				let postData = {
					zxh:this.paramObj.item.zxh
				}
				zy_query('zh1',postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						console.log(resp)
						this.bussinfo = resp.rows[0];
						console.log(this.bussinfo)
						//默认将原幢信息复制两份到拆分后的幢
						let newZh1 = JSON.parse(JSON.stringify(this.bussinfo));
						newZh1.ywbh = null;
						newZh1.zxh = null;
						newZh1.zhdjdydm = null;
						newZh1.zhbm = null;
						newZh1.zl = null;
						this.newItems.push(newZh1);
						let newZh2 = JSON.parse(JSON.stringify(this.bussinfo));
						newZh2.ywbh = null;
						newZh2.zxh = null;
						newZh2.zhdjdydm = null;
						newZh2.zhbm = null;
						newZh2.zl = null;
						this.newItems.push(newZh2);
					}else{
						// this.$message.error("查询成功,但是返回宗地数据为空")
					}
				})
				
			}else{
				let postData = {}
				postData.ywbh = this.paramObj.ywbh
				zy_query('zh1',postData).then(resp => {
					//获取数据并校验数据
					if(resp && resp.rows && resp.rows.length>0){
						console.log(resp)
						this.ywobj = resp
						this.activeBtn =1
						this.newItems = resp.rows
						this.bussinfo = this.newItems[0]
						if(resp.ywbh){
							this.ywbh_yw = resp.ywbh
						}
						
						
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
				if(this.paramObj.ywbh && this.ywobj && this.ywobj.ztmc && this.ywobj.ztmc =='进行中' && this.ywobj.hdwzh && this.ywobj.hdwzh =='首活动'){//业务列表至详细
					this.is_success = false
					this.is_show_btn = true
				}else{
					this.is_success = true
					this.is_show_btn = false
				}
				if(this.paramObj.ywxh == 6678){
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
					let newZh1 = JSON.parse(JSON.stringify(this.bussinfo));
					newZh1.ywbh = null;
					newZh1.zxh = null;
					newZh1.zhdjdydm = null;
					newZh1.zhbm = null;
					newZh1.zl = null;
					this.newItems.push(newZh1);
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
					for (let i = 0; i < this.newItems.length; i++) {
						let dsmj = parseFloat(this.newItems[i].dsmj)
						let jzmj = parseFloat(this.newItems[i].jzmj)
						let dxmj = parseFloat(this.newItems[i].dxmj)
						let dscs = parseInt(this.newItems[i].dscs)
						let zcs = parseInt(this.newItems[i].zcs)
						let dxcs = parseInt(this.newItems[i].dxcs)
						if (dsmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地上面积大于建筑面积，不合理，请确认!')
							return false
						} else if (dxmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地下面积大于建筑面积，不合理，请确认!')
							return false
						} else if (jzmj != (dsmj + dxmj)) {
							this.$message.error('序号' + (i + 1) + '的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
							return false
						}
						if (dscs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地上层数大于总层数，不合理，请确认!')
							return false
						} else if (dxcs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地下层数大于总层数，不合理，请确认!')
							return false
						} else if (zcs != (dscs + dxcs)) {
							this.$message.error('序号' + (i + 1) + '的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
							return false
						}
					}
					zhSplit(this.bussinfo, this.newItems).then(resp => {
						console.log(resp)
						if (resp && resp.zh1 && resp.zh1.length > 0) {
							this.newItems = resp.zh1
						}
						// this.is_success = true;
						this.is_show_btn = false
						this.$message.success("拆分成功");
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
			save(){
				this.$refs.form.validate()
				if (this.valid) {
					for (let i = 0; i < this.newItems.length; i++) {
						let dsmj = parseFloat(this.newItems[i].dsmj)
						let jzmj = parseFloat(this.newItems[i].jzmj)
						let dxmj = parseFloat(this.newItems[i].dxmj)
						let dscs = parseInt(this.newItems[i].dscs)
						let zcs = parseInt(this.newItems[i].zcs)
						let dxcs = parseInt(this.newItems[i].dxcs)
						if (dsmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地上面积大于建筑面积，不合理，请确认!')
							return false
						} else if (dxmj > jzmj) {
							this.$message.error('序号' + (i + 1) + '的幢的地下面积大于建筑面积，不合理，请确认!')
							return false
						} else if (jzmj != (dsmj + dxmj)) {
							this.$message.error('序号' + (i + 1) + '的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
							return false
						}
						if (dscs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地上层数大于总层数，不合理，请确认!')
							return false
						} else if (dxcs > zcs) {
							this.$message.error('序号' + (i + 1) + '的幢的地下层数大于总层数，不合理，请确认!')
							return false
						} else if (zcs != (dscs + dxcs)) {
							this.$message.error('序号' + (i + 1) + '的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
							return false
						}
					}
					const postData = {
						ywxh: 6678,
						ywbh: this.ywbh_yw,
						zh1: this.newItems
					}
					zy_add('zh1', postData).then(resp => {
						console.log(resp)
						if (resp && resp.zh1 && resp.zh1.length > 0) {
							this.newItems = resp.zh1
						}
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
