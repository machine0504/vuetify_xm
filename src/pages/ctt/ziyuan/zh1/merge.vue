<template>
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
			<div class="bit-title"><bit-title title="幢信息"></bit-title></div>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(zhItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
						<!-- <v-card class="light-blue lighten-3"> -->
							<v-row>
								<!-- 楼栋信息 -->
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="幢序号" v-model="zhItem.zxh" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="建筑物状态" v-model="zhItem.jzhwzht"  item-text="text"
									 item-value="value" :items="qxfItems" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="幢登记单元代码" v-model="zhItem.zhdjdydm" auto-grow outlined :rows="rows" dense readonly></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="幢编码" v-model="zhItem.zhbm" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="宗地坐落" readonly  v-model="zhItem.zdxh"  item-text="zl"
									 item-value="zdxh" :items="zdxhItems" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="项目名称" maxlength="50" :counter="50" v-model="zhItem.xmmc" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="路街巷" v-model="zhItem.ljx" maxlength="100" :counter="100"
									disabled  :rows="rows" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="小区/院号" v-model="zhItem.xqyh" 
									maxlength="20" :counter="20" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="楼号" v-model="zhItem.lh"
									maxlength="100" :counter="100" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="坐落" v-model="zhItem.zl" auto-grow  :rows="rows" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="总层数" v-model="zhItem.zcs"
									maxlength="6" :counter="6" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="地上层数" v-model="zhItem.dscs" 
									maxlength="4" :counter="4" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="地下层数" v-model="zhItem.dxcs"
									maxlength="4" :counter="4" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-date label="建成年代" v-model="zhItem.jcnd"/>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="面积单位" readonly  v-model="zhItem.mjdw"  item-text="dickey"
									 item-value="dickey" :items="$selectList.mjdw" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="建筑面积" v-model="zhItem.jzmj"
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="地上面积" v-model="zhItem.dsmj"
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="地下面积" v-model="zhItem.dxmj"
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="建筑结构"   v-model="zhItem.jzjg1"  item-text="dickey"
									 item-value="dickey" :items="$selectList.jzjg" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="规划用途"   v-model="zhItem.ghyt1"  item-text="dickey"
									 item-value="dickey" :items="$selectList.ghyt" disabled></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="分摊系数" v-model="zhItem.ftxs" 
									 maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="共有土地面积" v-model="zhItem.gytdmj"
									 maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="分摊土地面积" v-model="zhItem.fttdmj" 
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="独用土地面积" v-model="zhItem.dytdmj" 
									maxlength="15" :counter="15" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="幢图元序号" v-model="zhItem.ztyxh" 
									maxlength="20" :counter="20" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="幢图元编码" v-model="zhItem.ztybm"  
									maxlength="100" :counter="100" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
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
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="zhxx" class=" pa-3">
					<v-row>
						<!-- 楼栋信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="幢序号" v-model="zhxx.zxh" clearable outlined dense disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="建筑物状态" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zhxx.jzhwzht" hint="必填" persistent-hint item-text="text"
							 item-value="value" :rules="validateRules.NOEmpty" :items="qxfItems" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="幢登记单元代码" v-model="zhxx.zhdjdydm" auto-grow outlined :rows="rows" dense disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="幢编码" v-model="zhxx.zhbm" clearable outlined dense disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="宗地坐落" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zhxx.zdxh" hint="必填" persistent-hint item-text="zl"
							 item-value="zdxh" :rules="validateRules.NOEmpty" :items="zdxhItems" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="项目名称" maxlength="50" :counter="50" v-model="zhxx.xmmc" :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="路街巷" v-model="zhxx.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
							hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" auto-grow outlined :rows="rows" dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="小区/院号" v-model="zhxx.xqyh" :rules="validateRules.NOEmpty" 
							maxlength="20" :counter="20" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="楼号" v-model="zhxx.lh" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="坐落" v-model="zhxx.zl" auto-grow outlined :rows="rows" dense disabled></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="总层数" v-model="zhxx.zcs" :rules="validateRules.intRules"
							maxlength="6" :counter="6" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="地上层数" v-model="zhxx.dscs" :rules="validateRules.intRules"
							maxlength="4" :counter="4" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="地下层数" v-model="zhxx.dxcs" :rules="validateRules.intRules"
							maxlength="4" :counter="4" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-date label="建成年代" v-model="zhxx.jcnd"/>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="面积单位" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zhxx.mjdw" hint="必填" persistent-hint item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.mjdw" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="建筑面积" v-model="zhxx.jzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="地上面积" v-model="zhxx.dsmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="地下面积" v-model="zhxx.dxmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :readonly="!isEditing_2" :clearable="isEditing_2" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="建筑结构" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zhxx.jzjg1" hint="必填" persistent-hint item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.jzjg" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-select label="规划用途" :readonly="!isEditing_2" :clearable="isEditing_2" v-model="zhxx.ghyt1" hint="必填" persistent-hint item-text="dickey"
							 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.ghyt" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="分摊系数" v-model="zhxx.ftxs" :readonly="!isEditing_2" :clearable="isEditing_2" type="number"
							 maxlength="15" :counter="15" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="共有土地面积" v-model="zhxx.gytdmj" :readonly="!isEditing_2" :clearable="isEditing_2" type="number"
							 maxlength="15" :counter="15" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="分摊土地面积" v-model="zhxx.fttdmj" :readonly="!isEditing_2" :clearable="isEditing_2" type="number"
							maxlength="15" :counter="15" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="独用土地面积" v-model="zhxx.dytdmj" :readonly="!isEditing_2" :clearable="isEditing_2" type="number"
							maxlength="15" :counter="15" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="幢图元序号" v-model="zhxx.ztyxh" :readonly="!isEditing_2" :clearable="isEditing_2" type="number" 
							maxlength="20" :counter="20" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="幢图元编码" v-model="zhxx.ztybm" :readonly="!isEditing_2" :clearable="isEditing_2" 
							maxlength="100" :counter="100" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<bit-input label="说明" v-model="zhxx.shm" :rows="rows" :readonly="!isEditing_2" :clearable="isEditing_2" 
							maxlength="500" :counter="500" auto-grow outlined dense></bit-input>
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
	import {NOEmpty, floatRules, float3Rules, float6Rules, intRules} from '@/common/validate-rules'
	import {zh1Merge} from '@/apis/ctt-yw/zy.js'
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
			ywbh:null,
			//校验规则
			validateRules: {NOEmpty, floatRules, float3Rules, float6Rules, intRules},
			zhxx: null, //合并后户
			oldItems: [], //合并前户集合
			valid: true, //form表单校验结果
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
		}),
		computed: {
		},
		created() {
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
			//vuex获取待合并幢信息
			this.oldItems=this.$store.state.CTTYw.zh.zhList;
			console.log(this.oldItems)
			//默认将第一个待合并户信息复制到合并后的户
			this.zhxx = JSON.parse(JSON.stringify(this.oldItems[0]));
			this.zhxx.ywbh = null;
			this.zhxx.zxh = null;
			this.zhxx.zhdjdydm = null;
			this.zhxx.zhbm = null;
			this.zhxx.zl = null;
		},
		watch: {

		},
		methods: {
			/**
			 * 合并
			 */
			mergeSave() {
				console.log("mergeSave")
				console.log(this.oldItems)
				console.log(this.zhxx)
				//校验
				this.$refs.form.validate()
				if (this.valid) {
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
					zh1Merge(this.oldItems, this.zhxx).then(resp => {
						console.log('合并后幢的zh1Merge')
						console.log(resp)
						this.zhxx = resp.zh1[0]
						this.is_success = true;
						this.ywbh=resp.ywbh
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
