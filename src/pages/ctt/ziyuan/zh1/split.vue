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
								<bit-res-zh1 :zh1="bussinfo" class_in="pa-0 px-2"></bit-res-zh1>
							</v-row>
						</v-container>
						</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(zhItem,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header v-if="newItems.length > 1">
											<v-btn v-if="is_show_btn" top absolute small right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
											<v-row dense>
												<v-col cols="12">{{'序号' + (i+1)}}</v-col>
												<span class="mt-2">{{zhItem.zl}}</span>
											</v-row>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
											<v-row>
												<bit-res-zh1 :zh1="zhItem" class_in="pa-0 px-2" :ifEdit="!is_success" :zdxhItems="zdxhItems"></bit-res-zh1>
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
		zy_queryywdetail,zySplit,zy_querybycjrdwmc_all
	} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			paramObj:{},
			ywbh_yw:null,
			is_show_btn:true,
			//是否编辑
			is_success: false,
			yw_obj:{},
			bussinfo: {}, //拆分前幢
			newItems: [], //拆分后幢集合
			valid: true, //form表单校验结果
			zdxhItems: [],
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化宗地数据
			zy_querybycjrdwmc_all('zd').then(res => {
				if(res && res.rows && res.rows.length>0){
					this.zdxhItems = res.rows
				}
			})
			
			
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//获取待变更信息
					if(this.paramObj.item&&this.paramObj.item.zxh){
						this.bussinfo=this.paramObj.item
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
		},
		methods: {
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
						}
						if(zh1s.zh1){
							this.newItems=zh1s.zh1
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
