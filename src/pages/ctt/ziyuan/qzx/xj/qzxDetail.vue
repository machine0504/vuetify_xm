<template>
	<v-container fluid>
		<!-- 业务基本信息 -->
		<template v-if="ywbh">
			<div class="bit-title">
				<bit-title title="业务信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务名称" :value="yewuMap.llywmc"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 期幢 -->
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<div class="bit-title">
						<bit-title title="期幢"></bit-title>
					</div>
					<v-card v-if="zhxx" class="pa-3">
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
		<!-- 现幢 -->
		<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
			<v-row>
				<v-col class="py-0 mt-2" cols="12">
					<div class="bit-title">
						<bit-title title="现幢"></bit-title>
					</div>
					<v-form ref="form" v-model="valid_zh">
						<v-card v-if="zhxx_xf" class="pa-3">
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
			<v-btn v-show="!is_success && ifEdit" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom
			 @click="qzx()">
				保存
			</v-btn>
		</v-container>
		<v-btn v-show="!is_success && showCancelBtn == true" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark
		 right bottom @click="qzxCancel()">
			注销
		</v-btn>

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
		zy_query,
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_1: false, //期幢、期房的区域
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
			zhxx: null, //期幢
			zhxx_xf: null, //现幢
			oldHuList: [], //期幢下户的集合
			newHuList: [],
			zhuxiao_hs: [], //用于期转现注销，反转对象
			valid_zh: false, //form表单校验结果
			valid_hu: false, //form2表单校验结果
			qxfItems: [{
					text: '期房',
					value: 2,
				},
				{
					text: '现房',
					value: 3,
				}
			],

			paramObj: null,
			ywbh: null,
			ywxh: null,
			yewuMap: {},
			ifEdit: null, //能否编辑保存
			showCancelBtn: null //注销
		}),
		created() {
			this.paramObj = this.$bit.router.get(this);
			console.log("created", this.paramObj)
			this.ywbh = this.paramObj.ywbh;
			this.ywxh = this.paramObj.ywxh;
			this.ifEdit = this.paramObj.ifEdit;
			this.showCancelBtn = this.paramObj.showCancelBtn;
			this.zhuxiaoYwxh = this.paramObj.zhuxiaoYwxh;
			//首次期转现，需要传入zxh，并且没有业务编号
			this.zxh = this.paramObj.zxh;
			if (this.ywbh) { //期转现业务已经生成
				this.doFresh();
			} else { //首次期转现
				// 通过接口获取
				let pData = {
					"query": {}
				}
				pData.query.zxh = this.zxh

				//获取幢详细信息
				getZh1ByTj(pData).then(resp => {
					//获取数据并校验数据
					this.zhxx = resp.rows[0];
					//默认将期幢信息复制给现幢
					this.zhxx_xf = JSON.parse(JSON.stringify(this.zhxx));
					//现幢的信息修改
					this.zhxx_xf.jzhwzht = 3;
					this.zhxx_xf.qxfmc = "现房";
					this.zhxx_xf.zxh = null;
					this.zhxx_xf.ywbh = null;
				});

				//获取期幢下的户信息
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
			}

		},
		watch: {

		},
		methods: {
			//刷新
			doFresh() {
				//置空
				this.zhxx = null; //期幢
				this.zhxx_xf = null; //现幢
				this.oldHuList = []; //期幢下户的集合
				this.newHuList = [];

				//获取业务相关的业务信息、资源信息（期幢、现幢、期户列表、现户列表）
				this.$http.post("/businesszy/zh1/queryywdetail", {
					"ywbh": this.ywbh
				}).then(res => {
					console.log("queryywdetail", res);
					this.yewuMap = res;
					this.zhxx = res.oldzh1 ? res.oldzh1[0] : {}; //期幢
					this.zhxx_xf = res.zh1 ? res.zh1[0] : {}; //现幢
					for (let oneOper of res.hs) {
						//用于注销时反转对象
						let temp = {
							oldh: [],
							h: []
						};
						temp.oldh.push(JSON.parse(JSON.stringify(oneOper.h[0])));
						temp.h.push(JSON.parse(JSON.stringify(oneOper.oldh[0])));
						this.zhuxiao_hs.push(temp);
						//用于底部导航，期户、现户分开展示需要的两个list。
						this.oldHuList = this.oldHuList.concat(oneOper.oldh);
						//将老的hu信息挂靠到新户上
						oneOper.h[0]._oldObj = oneOper.oldh[0]; //默认只能一对一期转现，所以取第一个
						oneOper.h[0].biaoti = `期户序号${oneOper.oldh[0].hxh}【现户序号${oneOper.h[0].hxh}】`
						console.log("新户是否挂靠老户信息", oneOper.h[0])
						this.newHuList = this.newHuList.concat(oneOper.h);
					}
				});
			},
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
					ywxh: this.ywbh ? this.yewuMap.ywxh : this.ywxh, //有业务时，传yewuMap里ywxh，没有则是首次期转现，传入参ywxh
					ywbh: this.ywbh,
					oldzh1: [this.zhxx],
					zh1: [this.zhxx_xf],
					hs: hs
				};
				this.$http.post("/businesszy/qzx", postData).then(res => {
					if (!this.ywbh) {
						this.ywbh = res.ywbh;
					}
					//回显最新信息
					this.doFresh();
					this.$message.success("操作成功");
				}).catch(err => {
					this.$message.error(err);
				});
			},

			//注销：期转现注销首次新建业务
			qzxCancel() {
				console.log("期转现注销首次新建业务");
				//oldzh1：传现幢,zh1：传期幢；幢的jzhwzht得变为对应的字段。
				let p_oldzh1 = JSON.parse(JSON.stringify(this.zhxx_xf));
				let p_zh1 = JSON.parse(JSON.stringify(this.zhxx));
				//hs里，oldh：传现房；h：传期房。在查询接口返回里，已经处理完成，封装在this.zhuxiao_hs
				let postData = {
					ywxh: this.zhuxiaoYwxh,
					ywbh: null,
					oldzh1: [p_oldzh1],
					zh1: [p_zh1],
					hs: this.zhuxiao_hs,
				};
				this.$http.post("/businesszy/qzxZx", postData).then(res => {
					this.is_success = true;
					this.$message.success("操作成功");
				}).catch(err => {
					this.$message.error(err);
				});
			}
		}
	}
</script>
<style>
</style>
