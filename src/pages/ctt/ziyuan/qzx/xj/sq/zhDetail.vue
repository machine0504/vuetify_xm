<template>
	<v-container>
		<v-card class="">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<!-- 楼栋信息 -->
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢序号" v-model="zhxx.zxh" disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="建筑物状态" v-model="zhxx.jzhwzht" :items="qxfItems" :disabled="is_success" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢登记单元代码" v-model="zhxx.zhdjdydm" auto-grow disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢编码" v-model="zhxx.zhbm" auto-grow disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="宗地坐落" v-model="zhxx.zdzl" auto-grow disabled></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="项目名称" v-model="zhxx.xmmc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50"
							 :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="开发单位" v-model="zhxx.kfdwmc" disabled auto-grow></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="测绘单位" v-model="zhxx.chdwmc" disabled auto-grow></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="路街巷" v-model="zhxx.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
							 :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="小区/院号" v-model="zhxx.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="楼号" v-model="zhxx.lh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100" :disabled="is_success"
							 :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="坐落" v-model="zhxx.zl" disabled auto-grow></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="总层数" v-model="zhxx.zcs" :rules="validateRules.intRules" maxlength="6" :counter="6" :disabled="is_success"
							 :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地上层数" v-model="zhxx.dscs" :rules="validateRules.intRules" maxlength="4" :counter="4" :disabled="is_success"
							 :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地下层数" v-model="zhxx.dxcs" :rules="validateRules.intRules" maxlength="4" :counter="4" :disabled="is_success"
							 :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<!-- 公共组件取不到值换成下面组件 -->
							<!-- <bit-date label="建成年代" :value="zhxx.jcnd" :rules="validateRules.NOEmpty" :disabled="is_success"></bit-date> -->
							<date-picker label="建成年代" placeholder="未获取到值" v-model="zhxx.jcnd" :rules="validateRules.NOEmpty" :disabled="is_success" />
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="面积单位" v-model="zhxx.mjdw" :items="$selectList.mjdw" :disabled="is_success" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="建筑面积" v-model="zhxx.jzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地上面积" v-model="zhxx.dsmj" :rules="validateRules.floatRules" maxlength="15" :counter="15"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="地下面积" v-model="zhxx.dxmj" :rules="validateRules.floatRules" maxlength="15" :counter="15"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="建筑结构" v-model="zhxx.jzjg1" :items="$selectList.jzjg" :disabled="is_success" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-select label="规划用途" v-model="zhxx.ghyt1" :items="$selectList.ghyt" :disabled="is_success" item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="分摊系数" v-model="zhxx.ftxs" :rules="validateRules.float6Rules" maxlength="15" :counter="15"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="共有土地面积" v-model="zhxx.gytdmj" :rules="validateRules.floatRules" maxlength="15" :counter="15"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="分摊土地面积" v-model="zhxx.fttdmj" :rules="validateRules.floatRules" maxlength="15" :counter="15"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="独用土地面积" v-model="zhxx.dytdmj" :rules="validateRules.floatRules" maxlength="5" :counter="5"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢图元序号" v-model="zhxx.ztyxh" :rules="validateRules.intRules" maxlength="20" :counter="20"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="幢图元编码" v-model="zhxx.ztybm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
							<bit-input label="说明" v-model="zhxx.shm" :rules="validateRules.NOEmpty" auto-grow maxlength="500" :counter="500"
							 :disabled="is_success" :clearable="!is_success"></bit-input>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
		</v-card>
	</v-container>
</template>
<script>
	import {
		NOEmpty,
		floatRules,
		float3Rules,
		float6Rules,
		intRules
	} from '../../../../../../common/validate-rules'
	import DatePicker from '@/components/date/DatePicker.vue'
	export default {
		components: {
			DatePicker
		},
		data() {
			return {
				rows: 1,
				menu2: false,
				//form表单校验结果
				valid: true,
				//form 输入项
				// zhxx:{},
				is_success: true,
				//form 选择列表
				qxfItems: [{
						dickey: '期房',
						dicvalue: 2,
					},
					{
						dickey: '现房',
						dicvalue: 3,
					}
				],
				zdxhItems: [],

				//显示本页面bar
				// isShowBar: true,

				//校验规则
				validateRules: {
					NOEmpty,
					floatRules,
					float3Rules,
					float6Rules,
					intRules
				},
			}

		},
		computed: {
			zhxx() {
				console.log("计算zhxx", this.$store.state.CTTYw.base.obj)
				return this.$store.state.CTTYw.base.obj
			}
		},
		created() {},
		methods: {}
	};
</script>
<style scoped>
</style>
