<template>
	<div class="page-detail pa-3">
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
			<div class="bit-title"><bit-title title="幢信息"></bit-title></div>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-expansion-panels v-model="panel">
				<v-expansion-panel v-for="(zhItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<!-- <v-card class="light-blue lighten-3"> -->
							<v-row>
								<!-- 楼栋信息 -->
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢序号" v-model="zhItem.zxh" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="建筑物状态" v-model="zhItem.jzhwzht"  item-text="text"
									 item-value="value" :items="qxfItems" disabled></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢登记单元代码" v-model="zhItem.zhdjdydm" auto-grow outlined :rows="rows" dense disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢编码" v-model="zhItem.zhbm" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="宗地坐落" v-model="zhItem.zdxh"  item-text="zl"
									 item-value="zdxh" :items="zdxhItems" disabled></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="项目名称" maxlength="50" :counter="50" v-model="zhItem.xmmc" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<v-autocomplete label="开发单位" disabled v-model="zhItem.kfdwmc" :items="kfitems" :loading="isLoading" :search-input.sync="kfsearch"
									 no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value" :clearable="!is_success" auto-grow flat cache-items></v-autocomplete>
									<!-- <bit-input label="开发单位" v-model="bussinfo.kfdwmc" disabled auto-grow></bit-input> -->
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<v-autocomplete label="测绘单位" disabled v-model="zhItem.chdwmc" :items="chitems" :loading="isLoading" :search-input.sync="chsearch"
									 no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_value" :clearable="!is_success" auto-grow flat cache-items></v-autocomplete>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="路街巷" v-model="zhItem.ljx" maxlength="100" :counter="100"
									disabled  :rows="rows" ></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="小区/院号" v-model="zhItem.xqyh" 
									maxlength="20" :counter="20" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="楼号" v-model="zhItem.lh"
									maxlength="100" :counter="100" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="坐落" v-model="zhItem.zl" auto-grow  :rows="rows" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="总层数" v-model="zhItem.zcs"
									maxlength="6" :counter="6" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地上层数" v-model="zhItem.dscs" 
									maxlength="4" :counter="4" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地下层数" v-model="zhItem.dxcs"
									maxlength="4" :counter="4" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-date label="建成年代" v-model="zhItem.jcnd" disabled/>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="面积单位" v-model="zhItem.mjdw"  item-text="dickey"
									 item-value="dickey" :items="$selectList.mjdw" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="建筑面积" v-model="zhItem.jzmj"
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地上面积" v-model="zhItem.dsmj"
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="地下面积" v-model="zhItem.dxmj"
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="建筑结构"   v-model="zhItem.jzjg1"  item-text="dickey"
									 item-value="dickey" :items="$selectList.jzjg" disabled></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-select label="规划用途"   v-model="zhItem.ghyt1"  item-text="dickey"
									 item-value="dickey" :items="$selectList.ghyt" disabled></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊系数" v-model="zhItem.ftxs" 
									 maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="共有土地面积" v-model="zhItem.gytdmj"
									 maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="分摊土地面积" v-model="zhItem.fttdmj" 
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="独用土地面积" v-model="zhItem.dytdmj" 
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢图元序号" v-model="zhItem.ztyxh" 
									maxlength="20" :counter="20" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="幢图元编码" v-model="zhItem.ztybm"  
									maxlength="100" :counter="100" disabled></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
									<bit-input label="说明" v-model="zhItem.shm" :rows="rows"  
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
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
				<v-card v-if="zhxx" class=" pa-3">
					<v-row class="pa-0 ma-0">
						<!-- 楼栋信息 -->
						<v-col v-if="zhxx.zxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢序号" v-model="zhxx.zxh" disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="建筑物状态" :disabled="is_success" v-model="zhxx.jzhwzht" item-text="text"
							 item-value="value" :rules="validateRules.NOEmpty" :items="qxfItems"></bit-select>
						</v-col>
						<v-col v-if="zhxx.zhdjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢登记单元代码" v-model="zhxx.zhdjdydm" auto-grow disabled></bit-input>
						</v-col>
						<v-col v-if="zhxx.zhbm" class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢编码" v-model="zhxx.zhbm" disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="宗地坐落" :disabled="is_success" v-model="zhxx.zdxh" item-text="zl"
							 item-value="zdxh" :rules="validateRules.NOEmpty" :items="zdxhItems"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="项目名称" maxlength="50" :counter="50" v-model="zhxx.xmmc" :disabled="is_success" :clearable="!is_success"
							:rules="validateRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<v-autocomplete label="开发单位" :disabled="is_success" v-model="zhxx.kfdwmc" :items="kfitems" :loading="isLoading" :search-input.sync="kfsearch" :rules="validateRules.NOEmpty"
							 no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_text" :clearable="!is_success" auto-grow flat cache-items></v-autocomplete>
							<!-- <bit-input label="开发单位" v-model="bussinfo.kfdwmc" disabled auto-grow></bit-input> -->
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<v-autocomplete label="测绘单位" :disabled="is_success" v-model="zhxx.chdwmc" :items="chitems" :loading="isLoading" :search-input.sync="chsearch" :rules="validateRules.NOEmpty"
							 no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_text" :clearable="!is_success" auto-grow flat cache-items></v-autocomplete>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="路街巷" v-model="zhxx.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
							auto-grow :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="小区/院号" v-model="zhxx.xqyh" :rules="validateRules.NOEmpty" 
							maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="楼号" v-model="zhxx.lh" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col v-if="zhxx.zl" class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="坐落" v-model="zhxx.zl" auto-grow disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="总层数" v-model="zhxx.zcs" :rules="validateRules.intRules"
							maxlength="6" :counter="6" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地上层数" v-model="zhxx.dscs" :rules="validateRules.intRules"
							maxlength="4" :counter="4" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地下层数" v-model="zhxx.dxcs" :rules="validateRules.intRules"
							maxlength="4" :counter="4" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-date label="建成年代" v-model="zhxx.jcnd" :disabled="is_success" :rules="validateRules.NOEmpty"/>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="面积单位" :disabled="is_success" v-model="zhxx.mjdw" item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.mjdw"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="建筑面积" v-model="zhxx.jzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地上面积" v-model="zhxx.dsmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地下面积" v-model="zhxx.dxmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="建筑结构" :disabled="is_success" v-model="zhxx.jzjg1" item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.jzjg"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="规划用途" :disabled="is_success" v-model="zhxx.ghyt1" item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.ghyt"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="分摊系数" v-model="zhxx.ftxs" :disabled="is_success" :clearable="!is_success"
							 maxlength="15" :counter="15" :rules="validateRules.float6Rules"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="共有土地面积" v-model="zhxx.gytdmj" :disabled="is_success" :clearable="!is_success"
							 maxlength="15" :counter="15" :rules="validateRules.floatRules"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="分摊土地面积" v-model="zhxx.fttdmj" :disabled="is_success" :clearable="!is_success"
							maxlength="15" :counter="15" :rules="validateRules.floatRules"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="独用土地面积" v-model="zhxx.dytdmj" :disabled="is_success" :clearable="!is_success"
							maxlength="15" :counter="15" :rules="validateRules.floatRules"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢图元序号" v-model="zhxx.ztyxh" :disabled="is_success" :clearable="!is_success"
							maxlength="20" :counter="20" :rules="validateRules.intRules"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢图元编码" v-model="zhxx.ztybm" :disabled="is_success" :clearable="!is_success"
							maxlength="100" :counter="100" :rules="validateRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="说明" v-model="zhxx.shm" :rows="rows" :disabled="is_success" :clearable="!is_success"
							maxlength="500" :counter="500" auto-grow :rules="validateRules.NOEmpty"></bit-input>
						</v-col>
					</v-row>
					<v-col class="pa-0 px-2 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="is_btn_hb" @click="mergeSave()">保存</v-btn>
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
	</div>
</template>

<script>
	import {NOEmpty, floatRules, float3Rules, float6Rules, intRules} from '@/common/validate-rules'
	import {zyMerge,zy_queryywdetail} from '@/apis/ctt-yw/zy.js'
	/* import DatePicker from '@/components/date/DatePicker.vue' */
	
	export default {
		//components: {DatePicker},
		data: () => ({
			rows: 1,
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_2: true, //合并后区域
			//是否变更成功
			is_success: false,
			isLoading: false,
			ywbh:null,
			is_btn_hb:false,
			//校验规则
			validateRules: {NOEmpty, floatRules, float3Rules, float6Rules, intRules},
			zhxx: {}, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
			paramObj:{},
			qxfItems: [
				{
					text:'期房',
					value:2,
				},
				{
					text:'现房',
					value:3,
				}
			],
			zdxhItems:[],
			kfsearch: null,
			chsearch: null,
			kfitems: [],
			chitems: [],
			panel:0
		}),
		computed: {
		},
		created() {
			this.paramObj = this.$bit.router.get(this)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//获取宗地
			console.log("created")
			this.$http.post("/businesszy/zd/query", {"query":{"issfyx":"1"}})
			.then(res => {
				console.log('初始化',res)
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].zdxh+=''
					}
					this.zdxhItems = itemList
				}
			});
			
			if(this.paramObj.type){
				if("zyhb" == this.paramObj.type){
					//vuex获取待合并幢信息
					this.oldItems = this.$store.state.CTTYw.zy.origins;
					for(let i in this.oldItems){
						this.oldItems[i].zdxh += ''
						if(this.oldItems[i].kfdwmc){
							this.kfitems = [{
								item_text: this.oldItems[i].kfdwmc,
								item_value: this.oldItems[i].kfdwxh
							}]
						}
						if(this.oldItems[i].chdwmc){
							this.chitems = [{
								item_text: this.oldItems[i].chdwmc,
								item_value: this.oldItems[i].chdwxh
							}]
						}
					}
					//默认将第一个待合并户信息复制到合并后的户
					this.zhxx = JSON.parse(JSON.stringify(this.oldItems[0]));
					this.zhxx.ywbh = null;
					this.zhxx.zxh = null;
					this.zhxx.zhdjdydm = null;
					this.zhxx.zhbm = null;
					this.zhxx.zl = null;
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至合并详情界面type参数为空,请核实")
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
			selectUnit(type,v) {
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
				}
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh = this.paramObj.ywbh
					}
					if(resp && resp.zh1s && resp.zh1s.length>0){
						let zh1s = resp.zh1s[0]
						if(zh1s.oldzh1){
							this.oldItems=zh1s.oldzh1
							for(let i in this.oldItems){
								this.oldItems[i].zdxh += ''
								if(this.oldItems[i].kfdwmc){
									this.kfitems = [{
										item_text: this.oldItems[i].kfdwmc,
										item_value: this.oldItems[i].kfdwxh
									}]
								}
								if(this.oldItems[i].chdwmc){
									this.chitems = [{
										item_text: this.oldItems[i].chdwmc,
										item_value: this.oldItems[i].chdwxh
									}]
								}
							}
						}
						if(zh1s.zh1){
							this.zhxx=zh1s.zh1[0]
							// for(let i in this.newItems){
								this.zhxx.zdxh += ''
								if(this.zhxx.kfdwmc){
									this.kfitems = [{
										item_text: this.zhxx.kfdwmc,
										item_value: this.zhxx.kfdwxh
									}]
								}
								if(this.zhxx.chdwmc){
									this.chitems = [{
										item_text: this.zhxx.chdwmc,
										item_value: this.zhxx.chdwxh
									}]
								}
							// }
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7953){
						this.is_success = false
						this.is_btn_hb = true
					}
				}else if(this.paramObj.type == 'zyhb'){//新建first
					this.is_success = false
					this.is_btn_hb = true
				}else{
					this.is_success = true
					this.is_btn_hb = false
				}
				if(this.oldItems.length>1){
					this.ifExpan = false
				}
			},
			
			
			
			
			/**
			 * 合并
			 */
			mergeSave() {
				console.log("mergeSave")
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					
					for (let i=0;i<this.oldItems.length;i++) {
						if(this.zhxx.lh == this.oldItems[i].lh){
							this.$message.error('合并后幢信息楼号与合并前序号' + (i+1) +'幢相同,需变更!')
							return false
						}
					}
					let dsmj = parseFloat(this.zhxx.dsmj)
					let jzmj = parseFloat(this.zhxx.jzmj)
					let dxmj = parseFloat(this.zhxx.dxmj)
					let dscs = parseInt(this.zhxx.dscs)
					let zcs = parseInt(this.zhxx.zcs)
					let dxcs = parseInt(this.zhxx.dxcs)
					if(dscs > zcs){
						this.$message.error('合并后幢的地上层数大于总层数，不合理，请确认!')
						return false
					}else if(dxcs > zcs){
						this.$message.error('合并后幢的地下层数大于总层数，不合理，请确认!')
						return false
					}else if(zcs != (dscs+dxcs)){
						this.$message.error('合并后幢的总层数不等于地上层数加地下层数，不合理，请确认!')
						return false
					}
					if(dsmj > jzmj){
						this.$message.error('合并后幢的地上面积大于建筑面积，不合理，请确认!')
						return false
					}else if(dxmj > jzmj){
						this.$message.error('合并后幢的地下面积大于建筑面积，不合理，请确认!')
						return false
					}else if(jzmj != (dsmj+dxmj)){
						this.$message.error('合并后幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
						return false
					}
					let postData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh,
						"zh1s":[{
							"oldzh1": this.oldItems,
							"zh1": [this.zhxx]
						}]
					}
					
					zyMerge("zh1", postData).then(resp => {
						this.ywbh=resp.ywbh
						this.zhxx = resp.zh1s[0].zh1[0]
						this.zhxx.zdxh += ''
						this.$message.success(this.$CT.OPER_SUCCESS);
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
