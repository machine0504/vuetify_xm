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
		<v-container v-if="activeBtn == 0" class="pa-0 mb-12 pb-4" fluid>
			<v-expansion-panels v-model="panel">
				<v-expansion-panel v-for="(zhItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
					<v-expansion-panel-content>
							<bit-res-zh1 :zh1="zhItem" class_in="pa-0 px-2"></bit-res-zh1>
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-if="activeBtn == 1" class="pa-0 mb-12 pb-4" fluid>
				<v-card v-if="zhxx" class=" pa-3">
					<bit-res-zh1 :zh1="zhxx" class_in="pa-0 px-2" :ifEdit="!is_success" :zdxhItems="zdxhItems"></bit-res-zh1>
					<v-col class="pa-0 px-2 d-flex justify-space-around" cols="12">
						<v-btn width="40%" color="blue darken-1" dark v-show="is_btn_hb" @click="mergeSave()">合并</v-btn>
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
	import {zyMerge,zy_queryywdetail,zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'
	/* import DatePicker from '@/components/date/DatePicker.vue' */
	
	export default {
		//components: {DatePicker},
		data: () => ({
			rows: 1,
			activeBtn: 0,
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
			zy_querybycjrdwmc_all('zd').then(res => {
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
					}
					//默认将第一个待合并户信息复制到合并后的户
					this.zhxx = JSON.parse(JSON.stringify(this.oldItems[0]));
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
					
					let dsmj = parseInt(this.zhxx.dsmj * 1000)
					let jzmj = parseInt(this.zhxx.jzmj * 1000)
					let dxmj = parseInt(this.zhxx.dxmj * 1000)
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
