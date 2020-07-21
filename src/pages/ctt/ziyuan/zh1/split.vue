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
				<bit-title title="幢信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pa-3" v-if="activeBtn == 0">
						<!-- 拆分前 -->
						<v-container class="pa-0 mb-12 pb-4" fluid>
							<v-row class="pa-0 ma-0">
								<!-- 楼栋信息 -->
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢序号" v-model="bussinfo.zxh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="建筑物状态" disabled v-model="bussinfo.jzhwzht" item-text="text" item-value="value" :items="qxfItems"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢登记单元代码" v-model="bussinfo.zhdjdydm" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢编码" v-model="bussinfo.zhbm" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="宗地坐落" disabled v-model="bussinfo.zdxh" item-text="zl" item-value="zdxh" :items="zdxhItems"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="项目名称" v-model="bussinfo.xmmc" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<!-- <v-autocomplete label="开发单位" disabled v-model="bussinfo.kfdwmc" :items="kfitems" :loading="isLoading" :search-input.sync="kfsearch"
									no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value" :clearable="!is_success" auto-grow flat cache-items></v-autocomplete> -->
									<bit-input label="开发单位" v-model="bussinfo.kfdwmc" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<!-- <v-autocomplete label="测绘单位" disabled v-model="bussinfo.chdwmc" :items="chitems" :loading="isLoading" :search-input.sync="chsearch"
									no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value" :clearable="!is_success" auto-grow flat cache-items></v-autocomplete> -->
									<bit-input label="测绘单位" v-model="bussinfo.chdwmc" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="路街巷" v-model="bussinfo.ljx" disabled auto-grow></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="小区/院号" v-model="bussinfo.xqyh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="楼号" v-model="bussinfo.lh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="坐落" v-model="bussinfo.zl" auto-grow disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="总层数" v-model="bussinfo.zcs" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地上层数" v-model="bussinfo.dscs" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地下层数" v-model="bussinfo.dxcs" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<!-- <v-menu v-model="menu1" :close-on-content-click="false" :nudge-right="40" transition="scale-transition"
									 offset-y min-width="290px">
										<template v-slot:activator="{ on, attrs }">
											<bit-input label="建成年代" color="#9575cd" v-model="bussinfo.jcnd" v-bind="attrs" v-on="on"></bit-input>
										</template>
										<v-date-picker v-model="bussinfo.jcnd" @input="menu1 = false"></v-date-picker>
									</v-menu> -->
									<bit-date disabled label="建成年代" v-model="bussinfo.jcnd"></bit-date>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="面积单位" disabled v-model="bussinfo.mjdw" item-text="dickey" item-value="dickey" :items="$selectList.mjdw"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑面积" v-model="bussinfo.jzmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地上面积" v-model="bussinfo.dsmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地下面积" v-model="bussinfo.dxmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="建筑结构" disabled v-model="bussinfo.jzjg1" item-text="dickey" item-value="dickey" :items="$selectList.jzjg"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="规划用途" disabled v-model="bussinfo.ghyt1" item-text="dickey" item-value="dickey" :items="$selectList.ghyt"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊系数" v-model="bussinfo.ftxs" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="共有土地面积" v-model="bussinfo.gytdmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊土地面积" v-model="bussinfo.fttdmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="独用土地面积" v-model="bussinfo.dytdmj" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢图元序号" v-model="bussinfo.ztyxh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢图元编码" v-model="bussinfo.ztybm" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="bussinfo.shm" disabled auto-grow></bit-input>
								</v-col>
							</v-row>
						</v-container>
						</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(zhItem,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
											<v-btn v-show="is_show_btn" absolute right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
												<v-row>
													<!-- 楼栋信息 -->
													<v-col v-if="zhItem.zxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="幢序号" v-model="zhItem.zxh" disabled></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="建筑物状态" :disabled="is_success" v-model="zhItem.jzhwzht" 
														item-text="text" item-value="value" :rules="validateRules.NOEmpty" :items="qxfItems"></bit-select>
													</v-col>
													<v-col v-if="zhItem.zhdjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="幢登记单元代码" v-model="zhItem.zhdjdydm" auto-grow disabled></bit-input>
													</v-col>
													<v-col v-if="zhItem.zhbm" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="幢编码" v-model="zhItem.zhbm" auto-grow disabled></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="宗地坐落" :disabled="is_success" :clearable="!is_success" v-model="zhItem.zdxh" 
														item-text="zl" item-value="zdxh" :rules="validateRules.NOEmpty" :items="zdxhItems"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="项目名称" v-model="zhItem.xmmc" :disabled="is_success" :clearable="!is_success" 
														maxlength="50" :counter="50" :rules="validateRules.NOEmpty"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<!-- <v-autocomplete label="开发单位" disabled v-model="zhItem.kfdwmc" :items="kfitems" :loading="isLoading" :search-input.sync="kfsearch" :rules="validateRules.NOEmpty"
														no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_text" auto-grow flat cache-items></v-autocomplete> -->
														<bit-input label="开发单位" v-model="zhItem.kfdwmc" disabled auto-grow></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<!-- <v-autocomplete label="测绘单位" disabled v-model="zhItem.chdwmc" :items="chitems" :loading="isLoading" :search-input.sync="chsearch" :rules="validateRules.NOEmpty"
														no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_text" auto-grow flat cache-items></v-autocomplete> -->
														<bit-input label="测绘单位" v-model="zhItem.chdwmc" disabled auto-grow></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="路街巷" v-model="zhItem.ljx" :rules="validateRules.NOEmpty" :disabled="is_success" 
														:clearable="!is_success" maxlength="100" :counter="100" auto-grow></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="小区/院号" v-model="zhItem.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="楼号" v-model="zhItem.lh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col v-if="zhItem.zl" class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="坐落" v-model="zhItem.zl" auto-grow disabled></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="总层数" v-model="zhItem.zcs" :rules="validateRules.intRules" maxlength="6" :counter="6"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="地上层数" v-model="zhItem.dscs" :rules="validateRules.intRules" maxlength="4" :counter="4"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="地下层数" v-model="zhItem.dxcs" :rules="validateRules.intRules" maxlength="4" :counter="4"
														:disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-date label="建成年代" v-model="zhItem.jcnd" :disabled="is_success" :rules="validateRules.NOEmpty"></bit-date>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="面积单位" :disabled="is_success" v-model="zhItem.mjdw" item-text="dickey" item-value="dickey" 
														:rules="validateRules.NOEmpty" :items="$selectList.mjdw"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="建筑面积" v-model="zhItem.jzmj" :rules="validateRules.floatRules" maxlength="15"
														 :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="地上面积" v-model="zhItem.dsmj" :rules="validateRules.floatRules" maxlength="15"
														 :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="地下面积" v-model="zhItem.dxmj" :rules="validateRules.floatRules" maxlength="15"
														 :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="建筑结构" :disabled="is_success" v-model="zhItem.jzjg1" item-text="dickey" item-value="dickey"
														:rules="validateRules.NOEmpty" :items="$selectList.jzjg"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-select label="规划用途" :disabled="is_success" v-model="zhItem.ghyt1" item-text="dickey" item-value="dickey"
														:rules="validateRules.NOEmpty" :items="$selectList.ghyt"></bit-select>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="分摊系数" v-model="zhItem.ftxs" :rules="validateRules.float6Rules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="共有土地面积" v-model="zhItem.gytdmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="分摊土地面积" v-model="zhItem.fttdmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="独用土地面积" v-model="zhItem.dytdmj" :rules="validateRules.floatRules"
														maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="幢图元序号" v-model="zhItem.ztyxh" :rules="validateRules.intRules"
														maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="幢图元编码" v-model="zhItem.ztybm" :rules="validateRules.NOEmpty"
														maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
														<bit-input label="说明" v-model="zhItem.shm" :rules="validateRules.NOEmpty" auto-grow
														maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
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
	import DatePicker from '@/components/date/DatePicker.vue'
	import {
		zy_queryywdetail,zySplit
	} from '@/apis/ctt-yw/zy.js'
	export default {
		components: {
		},
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			paramObj:{},
			ywbh_yw:null,
			isLoading: false,
			is_show_btn:true,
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
			kfsearch: null,
			chsearch: null,
			yw_obj:{},
			bussinfo: {}, //拆分前幢
			newItems: [], //拆分后幢集合
			valid: true, //form表单校验结果
			menu1: false, //日期组件
			kfitems: [],
			chitems: [],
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
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化幢数据
			this.$http.post("/businesszy/zd/query", {"query":{"issfyx":"1"}})
			.then(res => {
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].zdxh+=''
					}
					this.zdxhItems = itemList
				}
			})
			
			
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//获取待变更信息
					if(this.paramObj.item&&this.paramObj.item.zxh){
						this.bussinfo=this.paramObj.item
						this.bussinfo.zdxh += ''
						if(this.bussinfo.kfdwmc){
							this.kfitems = [{
								item_text: this.bussinfo.kfdwmc,
								item_value: this.bussinfo.kfdwxh
							}]
						}
						if(this.bussinfo.chdwmc){
							this.chitems = [{
								item_text: this.bussinfo.chdwmc,
								item_value: this.bussinfo.chdwxh
							}]
						}
						//默认将原层信息复制到变更后的幢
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
						this.$message.error("列表界面至变更详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至变更详情界面type参数为空,请核实")
			}
		},
		watch: {
			//自动补全检测值
			kfsearch(val) {
				console.log("kfsearch触发", val);
				//当前变化值去掉空格有值
				if (val && val.trim()) {
					for (let i in this.kfitems) {
						// console.log("选择了上次加载的某个数据项，则不进行加载");
						if (this.kfitems[i].item_text == val) {
							return true;
						}
					}
					//触发动态加载数据
					this.selectUnit("kf",val);
				}
			},
			chsearch(val) {
				console.log("chsearch触发", val);
				//当前变化值去掉空格有值
				if (val && val.trim()) {
					for (let i in this.chitems) {
						// console.log("选择了上次加载的某个数据项，则不进行加载");
						if (this.chitems[i].item_text == val) {
							return true;
						}
					}
					//触发动态加载数据
					this.selectUnit("ch",val);
				}
			},
		},
		methods: {
			selectUnit(type,v,item) {
				
				if (this.timer) {
					clearTimeout(this.timer);
				}
				this.timer = setTimeout(() => {
					let postData = {}
					postData.dwqch = v
					if("kf" == type){
						postData.dwlb = '开发企业'
					}else{
						postData.dwlb = '测绘机构'
					}
						
					this.$http
						.post("businesszy/queryByDwlb", postData)
						.then(res => {
							if("kf" == type){
								this.kfitems=[]
							}else{
								this.chitems=[]
							}
							for (let i=0;i<res.length; i++) {
								//封装显示的下拉数据具体显示值
								res[i].item_text = res[i].dwqch;
								res[i].item_value = res[i].dwxh;
								if("kf" == type){
									this.kfitems.push(res[i])
								}else{
									this.chitems.push(res[i])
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
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
					return false
				}
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.zh1s && resp.zh1s.length>0){
						let zh1s = resp.zh1s[0]
						if(zh1s.oldzh1){
							this.bussinfo=zh1s.oldzh1[0]
							// for(let i in this.oldItems){
								this.bussinfo.zdxh += ''
								if(this.bussinfo.kfdwmc){
									this.kfitems = [{
										item_text: this.bussinfo.kfdwmc,
										item_value: this.bussinfo.kfdwxh
									}]
								}
								if(this.bussinfo.chdwmc){
									this.chitems = [{
										item_text: this.bussinfo.chdwmc,
										item_value: this.bussinfo.chdwxh
									}]
								}
							// }
						}
						if(zh1s.zh1){
							this.newItems=zh1s.zh1
							for(let i in this.newItems){
								this.newItems[i].zdxh += ''
								if(this.newItems[i].kfdwmc){
									this.kfitems = [{
										item_text: this.newItems[i].kfdwmc,
										item_value: this.newItems[i].kfdwxh
									}]
								}
								if(this.newItems[i].chdwmc){
									this.chitems = [{
										item_text: this.newItems[i].chdwmc,
										item_value: this.newItems[i].chdwxh
									}]
								}
							}
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7963){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zycf'){//拆分
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.is_success = true
					this.is_show_btn=false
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
					if(this.newItems.length < 2){
						this.$message.error("拆分后的幢不应少于2个，请确认")
						return false
					}
					for (let i = 0; i < this.newItems.length-1; i++) {
						if(this.newItems[i].lh==this.newItems[i+1].lh){
							this.$message.error('拆分后序号'+(i+1)+'的楼号与序号'+(i+2)+'的楼号相同,需变更!')
							return false
						}
					}
					
					for (let i = 0; i < this.newItems.length; i++) {
						if(this.bussinfo.lh == this.newItems[i].lh){
							this.$message.error('拆分后序号'+(i+1)+'的楼号与拆分前的幢相同,需变更!')
							return false
						}
						let dsmj = parseInt(this.newItems[i].dsmj * 1000)
						let jzmj = parseInt(this.newItems[i].jzmj * 1000)
						let dxmj = parseInt(this.newItems[i].dxmj * 1000)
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
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"zh1s":[{
							"oldzh1": [this.bussinfo],
							"zh1": this.newItems
						}]
					}
					zySplit("zh1", postData).then(resp => {
						this.ywbh_yw=resp.ywbh
						this.newItems = resp.zh1s[0].zh1
						for(let i in this.newItems){
							this.newItems[i].zdxh += ''
						}
						this.$message.success(this.$CT.OPER_SUCCESS);
					}).catch((err) => {
						this.$message.error(err);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			},
		},
	}
</script>
<style>
</style>
