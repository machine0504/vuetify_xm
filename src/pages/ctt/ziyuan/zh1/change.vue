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
			<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
				<v-expansion-panels :disabled="ifExpan_q" v-model="panel">
					<v-expansion-panel v-for="(zhItem,i) in oldItems" :key="i" active-class="">
						<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
						<v-expansion-panel-content>
							<bit-res-zh1 :zh1="zhItem" class_in="pa-0 px-2"></bit-res-zh1>
						</v-expansion-panel-content>
					</v-expansion-panel>
				</v-expansion-panels>
			</v-container>
			<!-- 变更后 -->
			<v-form ref="form" v-model="valid">
				<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
					<v-expansion-panels :disabled="ifExpan_h" v-model="panel">
						<v-expansion-panel v-for="(zhItem,i) in newItems" :key="i" active-class="">
							<v-expansion-panel-header>序号{{i+1}}
							</v-expansion-panel-header>
							<v-expansion-panel-content>
								<bit-res-zh1 :zh1="zhItem" class_in="pa-0 px-2" :ifEdit="!is_success" :zdxhItems="zdxhItems"></bit-res-zh1>
							</v-expansion-panel-content>
						</v-expansion-panel>
					</v-expansion-panels>
					<v-card v-if="is_show_btn" class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" dark @click="change()">变更</v-btn>
									</v-col>
								</v-row>
							</v-container>
						</v-card-text>
					</v-card>
				</v-container>
			</v-form>
			<v-bottom-navigation v-model="qhbtn" fixed color="blue lighten-1">
				<v-btn @click="resetFresh_0()">
					<span>变更前</span>
					<v-icon>mdi-text-box</v-icon>
				</v-btn>

				<v-btn @click="resetFresh_1()">
					<span>变更后</span>
					<v-icon>mdi-text-box-multiple</v-icon>
				</v-btn>
			</v-bottom-navigation>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		floatRules,
		float2Rules,
		floorRules,
		intRules,
		float6Rules
	} from '@/common/validate-rules'
	import {zy_queryywdetail,zyChange,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	import  DatePicker from '@/components/date/DatePicker.vue'
	export default {
		data: () => ({
			ifExpan_q:true,
			ifExpan_h:true,
			panel: 0,
			//底部导航
			activeBtn: 0,
			qhbtn:0,
			is_success: true,
			is_show_btn: false,
			oldItems: [], //变更前
			newItems: [], //变更后
			valid: true, //form表单校验结果
			zh1Items: [],
			ywbh_yw:null,
			ywxh: null,//步骤序号
			ywdl:null,
			paramObj: null,
			kfitems: [],
			chitems: [],
			kfsearch: null,
			chsearch: null,
			isLoading: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				intRules,
				float6Rules
			},
			yw_obj:{},
			zdxhItems:[],
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh
			this.ywdl = this.paramObj.ywdl
			//初始化宗地数据
			zy_querybycjrdwmc_all('zd').then(res => {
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
				if(this.paramObj.type == 'zybg'){
					//vuex获取待变更层信息
					if(this.paramObj.item&&this.paramObj.item.zxh){
						let lsList = []
						lsList.push(this.paramObj.item)
						for (let i=0;i < lsList.length;i++){
							let obj = lsList[i]
							if(obj.kfdwmc){
								this.kfitems = [{
									item_text: obj.kfdwmc,
									item_value: obj.kfdwxh
								}]
							}
							if(obj.chdwmc){
								this.chitems = [{
									item_text: obj.chdwmc,
									item_value: obj.chdwxh
								}]
							}
							obj.zdxh+=''
							this.oldItems.push(obj)
							// if(this.oldItems.length>1){
							// 	this.ifExpan = false
							// }
						}
						
						//默认将原层信息复制到变更后的幢
						let newObj  = JSON.parse(JSON.stringify(this.paramObj.item))
						newObj.zxh = null
						newObj.ywbh = null;
						newObj.zhdjdydm = null;
						newObj.zhbm = null;
						newObj.zl = null;
						this.newItems.push(newObj)
						console.log(this.newItems)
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
							this.oldItems=zh1s.oldzh1
							// this.oldItems[0].zdxh+=''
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
							this.newItems=zh1s.zh1
							// this.newItems[0].zdxh+=''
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
					this.checkIfExpan()
				})
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7943){
						this.is_success = false
						this.is_show_btn=true
					}
				}else if(this.paramObj.type == 'zybg'){//变更
					this.is_success = false
					this.is_show_btn=true
				}else{
					this.is_success = true
					this.is_show_btn=false
				}
			},
			//判断是否可以点击panel下拉展开
			checkIfExpan(){
				if(this.oldItems.length>1){
					this.ifExpan_q = false
				}
				if(this.newItems.length>1){
					this.ifExpan_h = false
				}
			},
			/**
			 * 变更
			 */
			change() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					for (let i=0;i<this.newItems.length;i++) {
						let dsmj = parseInt(this.newItems[i].dsmj * 1000)
						let jzmj = parseInt(this.newItems[i].jzmj * 1000)
						let dxmj = parseInt(this.newItems[i].dxmj * 1000)
						let dscs = parseInt(this.newItems[i].dscs)
						let zcs = parseInt(this.newItems[i].zcs)
						let dxcs = parseInt(this.newItems[i].dxcs)
						if(dscs > zcs){
							this.$message.error('序号'+(i+1)+'的幢的地上层数大于总层数，不合理，请确认!')
							return false
						}else if(dxcs > zcs){
							this.$message.error('序号'+(i+1)+'的幢的地下层数大于总层数，不合理，请确认!')
							return false
						}else if(zcs != (dscs+dxcs)){
							this.$message.error('序号'+(i+1)+'的幢的总层数不等于地上层数加地下层数，不合理，请确认!')
							return false
						}
						if(dsmj > jzmj){
							this.$message.error('序号'+(i+1)+'的幢的地上面积大于建筑面积，不合理，请确认!')
							return false
						}else if(dxmj > jzmj){
							this.$message.error('序号'+(i+1)+'的幢的地下面积大于建筑面积，不合理，请确认!')
							return false
						}else if(jzmj != (dsmj+dxmj)){
							this.$message.error('序号'+(i+1)+'的幢的建筑面积不等于地上面积加地下面积，不合理，请确认!')
							return false
						}
					}
				   const postData = {
						ywxh: this.ywdl,
						ywbh: this.ywbh_yw,
						"zh1s":[{
							"oldzh1": this.oldItems,
							"zh1": this.newItems,
						}]
				   }
				   zyChange('zh1',postData).then(resp => {
					    console.log('保存返回值:',resp)
						if(resp){
							this.ywbh_yw = resp.ywbh
							this.newItems[0].zxh = resp.zh1s[0].zh1[0].zxh
							this.newItems[0].zhdjdydm = resp.zh1s[0].zh1[0].zhdjdydm
							this.newItems[0].zhbm = resp.zh1s[0].zh1[0].zhbm
							this.newItems[0].zl = resp.zh1s[0].zh1[0].zl
							this.checkIfExpan()
						}
						this.$message.success("操作成功")
				   })
				} else {
				    this.$message.error('输入校验不合格!')
				}
			},
		}
	}
</script>
<style>
</style>
