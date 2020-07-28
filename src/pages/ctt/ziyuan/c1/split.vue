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
				<bit-title title="层信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pa-3" v-if="activeBtn == 0">
						<!-- 拆分前 -->
						<v-container fluid class="pa-0 mb-12 pb-4">
							<v-row class="pa-0 ma-0">
								<bit-res-c1 :c1="bussinfo" class_in="pa-0 px-2" :zxhItems="zh1Items"></bit-res-c1>
							</v-row>
						</v-container>
					</v-card>
						<!-- 拆分后 -->
						<v-form ref="form" v-model="valid">
							<v-container fluid v-if="activeBtn == 1" class="pa-0 mb-12 pb-4">
								<v-expansion-panels v-model="panel">
									<v-expansion-panel v-for="(c1Item,i) in newItems" :key="i" active-class="">
										<v-expansion-panel-header>序号{{i+1}}
										<v-btn  v-show="is_show_btn" absolute right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
										</v-expansion-panel-header>
										<v-expansion-panel-content>
												<v-row>
													<bit-res-c1 :c1="c1Item" class_in="pa-0 px-2" :ifEdit="!is_success" :zxhItems="zh1Items"></bit-res-c1>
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
	import {zy_queryywdetail,zySplit,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	export default {
		data: () => ({
			panel:0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,
			
			bussinfo: {}, //拆分前
			newItems: [], //拆分后
			valid: true, //form表单校验结果
			zh1Items: [],
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			yw_obj:{},
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化幢数据
			zy_querybycjrdwmc_all('zh1').then(res => {
				if(res && res.rows && res.rows.length>0){
					let itemList = res.rows
					for (let i in itemList){
						itemList[i].zxh+=''
					}
					this.zh1Items = itemList
				}
			})
			
			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.type){
				if(this.paramObj.type == 'zycf'){
					//vuex获取待拆分层信息
					if(this.paramObj.item.zrzh){
						this.bussinfo = this.paramObj.item
						//默认将原幢信息复制两份到拆分后的幢
						let newc1 = JSON.parse(JSON.stringify(this.bussinfo));
						newc1.ywbh = null;
						newc1.zrzh = null;
						this.newItems.push(newc1);
						let newc2 = JSON.parse(JSON.stringify(this.bussinfo));
						newc2.ywbh = null;
						newc2.zrzh = null;
						this.newItems.push(newc2);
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
				zy_queryywdetail('c1',postData).then(resp => {
					console.log('页面初始业务数据:',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.c1s && resp.c1s.length>0){
						let c1s = resp.c1s[0]
						if(c1s.oldc1 && c1s.oldc1.length>0){
							this.bussinfo=c1s.oldc1[0]
						}
						if(c1s.c1){
							this.newItems=c1s.c1
						}
					}
					this.checkIfEdit()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 8013){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zycf'){//新建first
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
					let newc1 = JSON.parse(JSON.stringify(this.bussinfo));
					newc1.ywbh = null;
					newc1.zrzh = null;
					this.newItems.push(newc1);
				}
			},
			/**删除
			 * @param {Object} i
			 */
			delItem(i) {
				this.newItems.splice(i, 1);
			},
			checkIfhl(){
				for (let i=0;i<this.newItems.length;i++) {
					let obj = this.newItems[i]
					let _zrqsc = parseInt(obj.zrqsc)
					let _zrzzc = parseInt(obj.zrzzc)
					let current_dscs = 0
					let current_dxcs = 0
					for(let i in this.zh1Items){
						let zh=this.zh1Items[i]
						if(obj.ch==zh.zxh){
							current_dscs=zh.dscs
							current_dxcs=zh.dxcs
							break
						}
						
					}
					if(_zrqsc>_zrzzc){
						this.$message.error('序号'+(i+1)+'的层自然起始层('+_zrqsc+')不能大于自然终止层('+_zrzzc+')，请确认!')
						return false
					}else if(_zrzzc>current_dscs){
						this.$message.error('序号'+(i+1)+'的层自然终止层('+_zrzzc+')不能大于当前幢的地上层数('+current_dscs+')，请确认!')
						return false
					}else if(_zrqsc < 0 && (Math.abs(_zrqsc) > current_dxcs)){
						this.$message.error('序号'+(i+1)+'的层自然起始层('+_zrqsc+')不能在当前幢地下层数('+current_dxcs+')之下，请确认!')
						return false
					}else{
						return true
					}
				}
			},
			/**
			 * 拆分
			 */
			splitSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					if(this.newItems.length < 2){
						this.$message.error("拆分后的层不应少于2个，请确认")
						return false
					}
					if(this.checkIfhl()){
						let pData = {
							ywxh: this.ywdl,
							ywbh:this.ywbh_yw,
							"c1s":[{
								"oldc1": [this.bussinfo],
								"c1": this.newItems
							}]
						}
						
						zySplit('c1', pData).then(resp => {
							console.log(resp)
							this.ywbh_yw=resp.ywbh
							this.newItems = resp.c1s[0].c1
							this.$message.success("操作成功");
						}).catch((err) => {
							// this.$message.error(err);
						});
					}
				} else {
					this.$message.error("输入校验不合格!");
				}
			}
		}
	}
</script>
<style>
</style>
