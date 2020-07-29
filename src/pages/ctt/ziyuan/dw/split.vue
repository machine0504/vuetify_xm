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
		<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pa-3" v-if="activeBtn == 0">
						<!-- 拆分前 -->
						<v-container  class="pa-0 mb-12 pb-4" fluid>
							<v-row class="pa-0 ma-0">
								<bit-res-dw :dw="dw" class_in="pa-0 px-2"></bit-res-dw>
							</v-row>
						</v-container>
						</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(dwItem,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
											<v-btn  v-show="is_show_btn" absolute right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
											<v-row>
												<bit-res-dw :dw="dwItem" class_in="pa-0 px-2" :ifEdit="!is_success"></bit-res-dw>	
											</v-row>
										</v-expansion-panel-content>
									</v-expansion-panel>
								</v-expansion-panels>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_2" color="blue darken-3" fab fixed dark right bottom @click="addNew()">
									添加
								</v-btn>
								<v-btn v-show="is_show_btn" class="nav_btn_fab_b_1" color="blue darken-3" fab fixed dark right bottom @click="splitSave()">
									拆分
								</v-btn>
							</v-container>
						</v-form>
						<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
							<v-btn @click="resetFresh_0()">
								<span>拆分前</span>
								<v-icon>mdi-text-box</v-icon>
							</v-btn>

							<v-btn @click="resetFresh_1()">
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
		IDRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules,
        dateIsBefore,
        dateIsAfter,
	} from '@/common/validate-rules';
	import {
		zy_query,
		zy_queryywdetail,
		zySplit
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,

			dw: {
				lx:[{
					lxs: "",
					lxshi: "",
					lxqx: "",
				}]
			}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果

			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},

			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				fixedPhoneRules,
				intRules,
				emailRules,
                dateIsBefore,
                dateIsAfter,
			}
		}),
		created() {
			this.paramObj = this.$bit.router.get(this);
			console.log(this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl

			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//vuex获取待拆分层信息
					if(this.paramObj.item.dwxh){
						let postData = {
							dwxh: this.paramObj.item.dwxh
						}
						zy_query('dw', postData).then(resp => {
							//获取数据并校验数据
							if(resp && resp.rows && resp.rows.length>0){
								console.log(resp)
								this.dw = resp.rows[0];
								this.dw.lx[0] = this.dw.lx[0] ? this.dw.lx[0] : {};
								//默认将原单位信息复制两份到拆分后的单位
								let newDw1 = JSON.parse(JSON.stringify(this.dw));
								newDw1.dwxh = null;
								this.newItems.push(newDw1);
								let newDw2 = JSON.parse(JSON.stringify(this.dw));
								newDw2.dwxh = null;
								this.newItems.push(newDw2);
							}
						})
					}else{
						this.$message.error("列表界面至拆分详情界面数据为空,请核实")
					}
					this.checkIfEdit()
				}else{
					this.getZdAndYw()
				}
			}else{
				this.$message.error("列表界面至拆分详情界面type参数为空,请核实")
			}

		},
		computed: {
		},
		watch: {

		},
		methods: {
			resetFresh_0() {
				this.activeBtn = 0
			},
			resetFresh_1() {
				this.activeBtn = 1
			},
			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
				}else{
					this.$message.error("业务编号为空,不能进行查询")
				}
				zy_queryywdetail('dw',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.dws && resp.dws.length>0){
						let dws = resp.dws[0]
						if(dws.olddw && dws.olddw.length>0){
							if(!dws.olddw[0].lx || dws.olddw[0].lx.length<1){
								dws.olddw[0].lx=[{}]
							}
							this.dw=dws.olddw[0]
						}
						if(dws.dw){
							for (let item of dws.dw) {
								if (!item.lx[0]) {//不存在联系
									item.lx[0] = {};
								} else {
									// console.log("存在联系");
								}
							}

							this.newItems=dws.dw
						}

					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7683){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zycf'){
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
					let newDw1 = JSON.parse(JSON.stringify(this.dw));
					newDw1.dwxh = null;
					this.newItems.push(newDw1);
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
				console.log("发送数据", this.newItems);
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					//检验邮政编码长度
					for (let i=0;i<this.newItems.length;i++) {
						let obj = this.newItems[i]
						let lxlist = obj.lx
						console.log('联系lxlist',lxlist);
						for(let j=0;j<lxlist.length;j++){
							if(lxlist[j].yzbm.length<6){
								this.$message.error('拆分后序号'+(i+1)+'的邮政编码必须为6位，请确认!')
								return false
							}
						}
					}
					if(this.newItems.length < 2){
						this.$message.error("拆分后的单位不应少于2个，请确认")
						return false
					}
					let pData = {
						ywxh: this.ywdl,
						ywbh:this.ywbh_yw,
						"dws":[{
							"olddw": [this.dw],
							"dw": this.newItems
						}]
					}

					zySplit('dw', pData).then(resp => {
						console.log(resp)
						this.ywbh_yw=resp.ywbh
						this.newItems = resp.dws[0].dw
						this.$message.success("操作成功");
					}).catch((err) => {
						//this.$message.error(err);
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
