<template>
	<v-container fluid>
		<!-- 期 -->
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<div class="bit-title">
						<bit-title title="期幢"></bit-title>
					</div>
					<v-card class="pa-3">
						<bit-res-zh1 :zh1="zhxx"></bit-res-zh1>
					</v-card>
				</v-col>
			</v-row>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="期户"></bit-title>
					</div>
					<v-expansion-panels>
						<v-expansion-panel v-for="(huItem,i) in oldHuList" :key="i" active-class="">
							<v-expansion-panel-header v-if="oldHuList.length > 1">
								<v-row dense>
									<v-col cols="12">{{'序号' + (i+1)}}</v-col>
									<span>{{huItem.zl}}</span>
								</v-row>
							</v-expansion-panel-header>
							<v-expansion-panel-content>
								<v-card class="pa-1">
									<bit-res-h :h="huItem"></bit-res-h>
								</v-card>
							</v-expansion-panel-content>
						</v-expansion-panel>
					</v-expansion-panels>
				</v-col>
			</v-row>
		</v-container>
		<!-- 现 -->
		<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<div class="bit-title">
						<bit-title title="现幢"></bit-title>
					</div>
					<v-form ref="form" v-model="valid_zh">
						<v-card class="pa-3">
							<bit-res-zh1 :zh1="zhxx_xf" :ifEdit="ifEdit"></bit-res-zh1>
						</v-card>
					</v-form>
				</v-col>
			</v-row>
			<v-row>
				<v-col class="py-0 mt-2" cols="12" sm="12">
					<div class="bit-title">
						<bit-title title="现户"></bit-title>
					</div>
					<v-form ref="form2" v-model="valid_hu">
						<v-expansion-panels>
							<v-expansion-panel v-for="(huItem,i) in newHuList" :key="i" active-class="">
								<v-expansion-panel-header v-if="newHuList.length > 1">
									<v-row dense>
										<v-col cols="12">{{'序号' + (i+1)}}</v-col>
										<span>{{huItem.zl}}</span>
									</v-row>
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<v-card class="pa-1">
										<bit-res-h :h="huItem" :ifEdit="ifEdit"></bit-res-h>
									</v-card>
								</v-expansion-panel-content>
							</v-expansion-panel>
						</v-expansion-panels>
					</v-form>
				</v-col>
			</v-row>
			<v-btn v-show="!is_success" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="qzx()">
				保存
			</v-btn>
		</v-container>

		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>期</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
			<v-btn>
				<span>现</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
		</v-bottom-navigation>
	</v-container>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float3Rules,
		float6Rules,
		intRules,
		mjRules
	} from '@/common/validate-rules'
	import {
		getZh1ByTj,
		zh1Split
	} from '@/apis/ctt-zh'
	import {
		zy_query
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否编辑
			ifEdit: true,
			//是否操作成功
			is_success: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float3Rules,
				float6Rules,
				intRules,
				mjRules
			},
			zhxx: {}, //期幢
			zhxx_xf: {}, //现幢
			oldHuList: [], //期幢下户的集合
			newHuList: [],
			valid_zh: false, //form表单校验结果
			valid_hu: false, //form2表单校验结果
			menu1: false, //日期组件
			qxfItems: [{
					text: '期房',
					value: 2,
				},
				{
					text: '现房',
					value: 3,
				}
			],
			//新户是否操作完毕老户
			operedHxhList: [],
			chaifen_sunList: {},
			zhujian: 0,

			paramObj: null,
			ywxh: null,
			zxh: null,
			
		}),
		created() {
			//获取宗地
			console.log("created")
			this.paramObj = this.$bit.router.get(this);
			this.ywxh = this.paramObj.ywxh;
			this.zxh = this.paramObj.zxh;
			// 通过接口获取
			let pData = {
				"query": {}
			}
			pData.query.zxh = this.zxh
			pData.query.issfyx = "1"

			//获取幢详细信息
			getZh1ByTj(pData).then(resp => {
				//获取数据并校验数据
				console.log(pData)
				this.zhxx = resp.rows[0];
				console.log(this.zhxx)
				//默认将原幢信息复制两份到拆分后的幢
				this.zhxx_xf = JSON.parse(JSON.stringify(this.zhxx));
				//现房的信息修改
				this.zhxx_xf.jzhwzht = 3;
				this.zhxx_xf.qxfmc = "现房";
				this.zhxx_xf.zxh = null;
				this.zhxx_xf.ywbh = null;
			});

			//获取幢下的户信息
			zy_query("h", {
				zxh: this.zxh
			}).then(resp => {
				this.oldHuList = resp.rows;
				//拷贝老户数据到新户newHuList
				for (let huItem of this.oldHuList) {
					let newHu1 = JSON.parse(JSON.stringify(huItem));
					newHu1.biaoti = "原户序号" + newHu1.hxh;
					newHu1._oldObj = huItem;
					//新房某些信息置空
					newHu1.hxh = null;
					newHu1.ywbh = null;
					newHu1.zxh = null;
					this.newHuList.push(newHu1);
				}
			})
		},
		watch: {

		},
		methods: {

			/**
			 * 保存
			 */
			qzx() {
				console.log("期转现保存")
				//校验户有没有
				if (!this.oldHuList || this.oldHuList.length == 0) {
					this.$message.error("期幢下没有户信息，不能做期转现新建业务！");
					return false;
				}
				//校验幢信息
				this.$refs.form.validate();
				if (!this.valid_zh) {
					this.$message.error("现幢必填信息不能为空！");
					return false;
				}
				let dsmj = parseFloat(this.zhxx_xf.dsmj)
				let jzmj = parseFloat(this.zhxx_xf.jzmj)
				let dxmj = parseFloat(this.zhxx_xf.dxmj)
				let dscs = parseInt(this.zhxx_xf.dscs)
				let zcs = parseInt(this.zhxx_xf.zcs)
				let dxcs = parseInt(this.zhxx_xf.dxcs)
				if (dsmj > jzmj) {
					this.$message.error('地上面积大于建筑面积，不合理，请确认!')
					return false
				} else if (dxmj > jzmj) {
					this.$message.error('地下面积大于建筑面积，不合理，请确认!')
					return false
				} else if (jzmj != (dsmj + dxmj)) {
					this.$message.error('建筑面积不等于地上面积加地下面积，不合理，请确认!')
					return false
				}
				if (dscs > zcs) {
					this.$message.error('地上层数大于总层数，不合理，请确认!')
					return false
				} else if (dxcs > zcs) {
					this.$message.error('地下层数大于总层数，不合理，请确认!')
					return false
				} else if (zcs != (dscs + dxcs)) {
					this.$message.error('总层数不等于地上层数加地下层数，不合理，请确认!')
					return false
				}
				this.$refs.form2.validate();
				if (!this.valid_hu) {
					this.$message.error("每个现户的可输入信息都不能为空！");
					return false;
				}
				//建筑面积校验
				for (let newHu of this.newHuList) {
					if (newHu.jzmj != parseFloat(newHu.tnjzmj) + parseFloat(newHu.ftjzmj)) {
						this.$message.error('存在户，[' + newHu.biaoti + ']，建筑面积必须等于分摊建筑面积与套内建筑面积之和,请确认!')
						return false
					}
				}
				//准备户操作数据
				let hs = [];
				for (let hu of this.newHuList) {
					let temp = {
						oldh: [],
						h: []
					};
					temp.oldh.push(hu._oldObj);
					temp.h.push(hu);
					hs.push(temp);
				}
				console.log("新=幢数据", this.zhxx_xf);
				console.log("初步校验通过", this.newHuList);
				console.log("新=户数据hs", hs);
				let postData = {
					ywxh: this.ywxh,
					ywbh: null,
					oldzh1: [this.zhxx],
					zh1: [this.zhxx_xf],
					hs: hs
				};
				this.$http.post("/businesszy/qzx", postData).then(res => {
					this.is_success = true;
					this.$message.success("操作成功");
				}).catch(err => {
					this.$message.error(err);
				});
			}
		},
	}
</script>
<style>
</style>
