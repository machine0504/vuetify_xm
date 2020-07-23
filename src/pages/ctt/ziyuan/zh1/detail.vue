<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="ywbh_yw">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 幢信息 -->
		<template>
			<div class="bit-title"><bit-title title="幢信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
								<v-expansion-panel-content>
								<v-row>
									<v-col v-if="bussinfo.zxh" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="幢序号" v-model="bussinfo.zxh" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="建筑物状态" v-model="bussinfo.jzhwzht" :items="qxfItems" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="bussinfo.zhdjdydm" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="幢登记单元代码" v-model="bussinfo.zhdjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-if="bussinfo.zhbm" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="幢编码" v-model="bussinfo.zhbm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="宗地坐落" v-model="bussinfo.zdxh" :items="zdxhItems" :disabled="is_success" item-text="zl" item-value="zdxh"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="项目名称" v-model="bussinfo.xmmc" :rules="validateRules.NOEmpty" 
										maxlength="50" :counter="50" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<v-autocomplete label="开发单位:" :disabled="is_success" v-model="bussinfo.kfdwmc" :items="kfitems" :loading="isLoading" 
										:search-input.sync="kfsearch" no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_text" 
										:clearable="!is_success" auto-grow flat cache-items :rules="validateRules.NOEmpty" :rows="rows"></v-autocomplete>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<v-autocomplete label="测绘单位:" :disabled="is_success" v-model="bussinfo.chdwmc" :items="chitems" :loading="isLoading" 
										:search-input.sync="chsearch" no-data-text="未匹配到信息,请切换关键字" item-text="item_text" item-value="item_text" 
										:clearable="!is_success" auto-grow flat cache-items :rules="validateRules.NOEmpty"></v-autocomplete>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="路街巷" v-model="bussinfo.ljx" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="小区/院号" v-model="bussinfo.xqyh" :rules="validateRules.NOEmpty" 
										maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="楼号" v-model="bussinfo.lh" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="楼序号" v-model="bussinfo.lxh" :rules="validateRules.NOEmpty" maxlength="4" :counter="4" type="number"
										  :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col v-if="bussinfo.zl" class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="坐落" v-model="bussinfo.zl" disabled auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="总层数" v-model="bussinfo.zcs" :rules="validateRules.intRules"
										maxlength="6" :counter="6" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="地上层数" v-model="bussinfo.dscs" :rules="validateRules.intRules"
										maxlength="4" :counter="4" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="地下层数" v-model="bussinfo.dxcs" :rules="validateRules.intRules"
										maxlength="4" :counter="4" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<!-- 公共组件取不到值换成下面组件 -->
									<!-- <bit-date label="建成年代" :value="bussinfo.jcnd" :rules="validateRules.NOEmpty" :disabled="is_success"></bit-date> -->
										<date-picker label="建成年代" placeholder="未获取到值" v-model="bussinfo.jcnd" :rules="validateRules.NOEmpty" :disabled="is_success"/>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="建筑面积" v-model="bussinfo.jzmj" :rules="validateRules.floatRules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="地上面积" v-model="bussinfo.dsmj" :rules="validateRules.floatRules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="地下面积" v-model="bussinfo.dxmj" :rules="validateRules.floatRules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="建筑结构" v-model="bussinfo.jzjg1" :items="$selectList.jzjg" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-select label="规划用途" v-model="bussinfo.ghyt1" :items="$selectList.ghyt" :disabled="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="分摊系数" v-model="bussinfo.ftxs" :rules="validateRules.float6Rules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="共有土地面积" v-model="bussinfo.gytdmj" :rules="validateRules.floatRules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="分摊土地面积" v-model="bussinfo.fttdmj" :rules="validateRules.floatRules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="独用土地面积" v-model="bussinfo.dytdmj" :rules="validateRules.floatRules"
										maxlength="15" :counter="15" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="幢图元序号" v-model="bussinfo.ztyxh" :rules="validateRules.intRules"
										maxlength="20" :counter="20" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="幢图元编码" v-model="bussinfo.ztybm" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
										<bit-input label="说明" v-model="bussinfo.shm" :rules="validateRules.NOEmpty" auto-grow
										maxlength="500" :counter="500" :disabled="is_success" :clearable="!is_success"></bit-input>
									</v-col>
								</v-row>
								</v-expansion-panel-content>
								</v-expansion-panel>
								</v-expansion-panels>
								<v-card v-if="showBtn" class="pt-2">
								<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="save()">保存</v-btn>
										<v-btn width="40%" color="blue darken-1" v-show="is_btn_zx" dark @click="cancel()">注销</v-btn>
									</v-col>
								</v-row>
								</v-container>
								</v-card-text>
								</v-card>
						</v-form>
				</div>
			</div>
		</template>
	</div>
</template>
<script>
import {
	zy_add,
	zyCancel,
	zy_query_ywbh,
	zy_queryywdetail,
	zy_querybycjrdwmc_all
} from '@/apis/ctt-yw/zy.js'
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		floatRules,
		float2Rules,
		intRules,
		float6Rules
	} from '@/common/validate-rules';
	
import  DatePicker from '@/components/date/DatePicker.vue'
export default {
	components: {DatePicker},
	data() {
		return {
			kfitems: [],
			chitems: [],
			kfsearch: null,
			chsearch: null,
			isLoading: false,
			ifExpan:true,
			panel: 0,
			rows:0,
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			showBtn: false,
			is_show_btn: false,
			// is_btn_xj: false,
			is_btn_zx: false,
			// is_btn_bg: false,
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				intRules,
				float6Rules
			},
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			// ywdl: null,//相当于原来的业务大类
			ywxh: null,//步骤序号
			paramObj: {},
			yw_obj:{},
			bussinfoItems: [],
			zdxhItems:[],
			qxfItems: [
				{
					dickey:'期房',
					dicvalue:'2',
				},
				{
					dickey:'现房',
					dicvalue:'3',
				}
			],
		}
	},
	created() {
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		// this.ywdl = this.paramObj.ywdl
		this.ywxh = this.paramObj.ywxh
		//初始化宗地数据
		zy_querybycjrdwmc_all('zd').then(res => {
			console.log('初始化',res)
			if(res && res.rows && res.rows.length>0){
				let itemList = res.rows
				for (let i in itemList){
					itemList[i].zdxh+=''
				}
				this.zdxhItems = itemList
			}
		})
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.zxh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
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
			// console.log(v);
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
						console.log(this.kfitems.length)
						this.loading = true;
					});
				clearTimeout(this.timer);
			}, 2000);
		},
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.zxh){
				postData.zxh = this.paramObj.zxh
				postData.issfyx = "1"
				zy_query_ywbh('zh1',postData).then(resp => {
					if(resp && resp.rows && resp.rows.length>0){
						let lsList = resp.rows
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
							obj.jzhwzht+=''
							this.bussinfoItems.push(obj)
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
					}
					this.checkIfEdit()
				})
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('zh1',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(this.paramObj.ywbh){
						this.ywbh_yw = this.paramObj.ywbh
					}
					if(resp && resp.zh1 && resp.zh1.length>0){
						let lsList = resp.zh1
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
							obj.jzhwzht+=''
							this.bussinfoItems.push(obj)
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
					}
					this.checkIfEdit()
				})
			}
		},
		
		//校验是否编辑
		checkIfEdit(){
			if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if(this.ywxh == 7923){
					this.is_success = false
					this.is_show_btn = true
				}
			}else if(this.ywxh == 7933 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
				this.is_btn_zx=true
			}else if(this.ywxh == 7923 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
				let obj = {}
				// if(this.$bit.storage && this.$bit.storage.getItem("_dwinfo") && JSON.parse(this.$bit.storage.getItem("_dwinfo")).dwqch){
				// 	obj.kfdwmc = JSON.parse(this.$bit.storage.getItem("_dwinfo")).dwqch
				// }
				this.bussinfoItems.push(obj)
				this.is_success = false
				this.is_show_btn = true
			}else{
				this.is_success = true
				this.is_show_btn = false
				this.is_btn_zx = false
			}
			//有一个true,就展开
			if(this.is_show_btn || this.is_btn_zx){
				this.showBtn=true
			}
		},
		//保存
		save() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				for (let i=0;i<this.bussinfoItems.length;i++) {
					let dsmj = parseInt(this.bussinfoItems[i].dsmj * 1000)
					let jzmj = parseInt(this.bussinfoItems[i].jzmj * 1000)
					let dxmj = parseInt(this.bussinfoItems[i].dxmj * 1000)
					let dscs = parseInt(this.bussinfoItems[i].dscs)
					let zcs = parseInt(this.bussinfoItems[i].zcs)
					let dxcs = parseInt(this.bussinfoItems[i].dxcs)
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
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   zh1: this.bussinfoItems
			   }
			   zy_add('zh1',postData).then(resp => {
				    console.log('保存返回值:',resp)
					if(resp){
						this.ywbh_yw = resp.ywbh
						if(resp.zh1 && resp.zh1.length>0){
							this.bussinfoItems=[]
							let lsList = resp.zh1
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								obj.zdxh+=''
								obj.jzhwzht+=''
								this.bussinfoItems.push(obj)
							}
							if(this.bussinfoItems.length>1){
								this.ifExpan = false
							}
						}
					}
					this.$message.success("操作成功")
			   }).catch((err) => {
				   this.$message.error(err)
			   })
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.ywbh_yw,
			   zh1: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('zh1',postData).then(resp => {
				this.ywbh_yw = resp.ywbh
				this.is_btn_zx=false
				this.showBtn=false
				this.$message.success("操作成功")
			}).catch((err) => {
				this.$message.error(err)
			})
		},
	}
};
</script>
<style>
    
</style>
