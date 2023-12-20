<template>
	<v-form ref="form_dyqk" lazy-validation v-if="show">
		<!-- 业务 -->
		<div class="modules-div" v-if="isOtherVersion">
			<v-card flat>
				<div class="bit-title"><bit-title title="业务"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" :value="ywbh"></bit-input></v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input></v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-card>
		</div>
		<!-- 资金监管 -->
		<template v-if="data.hd.hdmc=='申请'">
			<div class="modules-div">
				<div class="bit-title">
					<bit-title title="资金监管">
						<template slot="btn" v-if="isOtherVersion">
							<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="zjjgAddFn()"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
						</template>
					</bit-title>
				</div>
				<div v-for="(jg, index) in data.businessinfo.zjjgxxData" :key="'indexzjjg_' + index">
					<v-card outlined>
						<div class="del-btn-div" v-if="isOtherVersion">
							<v-btn title="移除" class="del-btn" depressed text color="error" @click="zjjgDelFn(jg)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
						</div>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select  label="监管协议编号" :disabled="!isEdit()" returnItem :items="zjjgxxList" item-text="jgxybh" item-value="jgxybh" v-model="jg.jgxybh" @change="jgxybhChangeFn(arguments,jg)"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('济源')>=0"><bit-input disabled label="监管银行名称" auto-grow v-model="jg.yhkhwd"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-else><bit-input disabled label="监管银行名称" auto-grow v-model="jg.jgyhdwqch"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管银行帐号" auto-grow v-model="jg.jgzjzh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="versionType.indexOf('盐城')>=0"><bit-input disabled label="监管协议项目" auto-grow v-model="jg.xmmca"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="versionType.indexOf('盐城')<0"><bit-input disabled label="监管协议项目" auto-grow v-model="jg.xyxm"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<template v-else>
			<div class="modules-div">
				<div class="bit-title">
					<bit-title title="资金监管">
					</bit-title>
				</div>
				<div v-for="(jg, index) in data.businessinfo.zjjgxxData" :key="'indexzjjg_' + index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管协议编号" auto-grow v-model="jg.jgxybh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('济源')>=0"><bit-input disabled label="监管银行名称" auto-grow v-model="jg.yhkhwd"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-else><bit-input disabled label="监管银行名称" auto-grow v-model="jg.jgyhdwqch"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="监管银行帐号" auto-grow v-model="jg.jgzjzh"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="versionType.indexOf('盐城')>=0"><bit-input disabled label="监管协议项目" auto-grow :value="jg.xmmca"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-if="versionType.indexOf('盐城')<0"><bit-input disabled label="监管协议项目" auto-grow :value="jg.qxmc + jg.ljx + jg.xqyh + jg.lhStr"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- <div class="modules-div" v-if="versionType.indexOf('盐城')>=0 && ywdy.hddy.sjywmc=='预售许可新建'">
			<v-card flat>
				<div class="bit-title"><bit-title title="资金监管文件"></bit-title></div>
				<v-card outlined>
					<v-card-text class="pa-2 pb-3 pt-1">
						<div class="modules-content" style="margin-bottom: 0px;">
							<v-btn class="px-0 pr-3" style="margin-left: 20px;" depressed text dark color="#FF9652" @click="go_ContractFn(3)"><span style="line-height: 20px;">{{zjjgxy}}</span></v-btn>
						    <v-btn class="px-0 pr-3"  depressed text dark color="#FF9652" @click="go_ContractFn(4)"><span style="line-height: 20px;">{{jgbd}}</span></v-btn>
						</div>
					</v-card-text>
				</v-card>
			</v-card>
		</div> -->
		<div class="classbts" v-if="versionType.indexOf('邢台') != -1 && ywdy.hddy.hdmc !='申请'">
			<div class="btn-div">
				<v-row justify="center">
					<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
						<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
							<v-card-text >
								<span style="color: forestgreen;">
									<p> 根据《邢台市人民政府关于下放调整部分市级行政职权的决定》（邢政发【2016】1号）、《邢台市人民政府办公室关于做好下放调整市级行政职权有关事宜的通知》（邢政办字【2016】4号）文件规定，按照邢台市住房保障和房产管理局委托，自预售许可证发放之日起，商品房预售资金监管工作已纳入我局管理。</p>
									<v-row justify="center" align="center">
									  <v-checkbox v-model="checkbox" :rules="[v => !!v || '请勾选已阅读该预售规定']" required color="red" :disabled="!can_Edit" >
									    <template v-slot:label>
									      <div @click.stop>
									        以上内容已经我局确认
									      </div>
									    </template>
									  </v-checkbox>
									</v-row>
								</span>
							</v-card-text>
						</div>
					</v-col>
				</v-row>
			</div>
		</div>
	</v-form>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
//import addRess from '@/components/address/index.vue';

export default {
	name: 'zjjg',
	props: {
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		dwinfoData: {
			type: Object,
			default: () => {
				return {};
			}
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		jgxybh: {
			type: String,
			default: ''
		},
		ywZT: {
			type: String,
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		}
	},
	components: {},
	data() {
		return {
			versionType:window.baseConfig.versionType,
			checkbox: false,
			can_Edit:false,
			formRules,
			nameExit,
			show:false,
			zjjgxy:"资金监管协议",
			jgbd:"资金监管标的",
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			zjjgxxData:[],
			zjjgxxList:[],
			isBHVersion:false,
			isOtherVersion:false,
		};
	},
	watch: {},
	async created() {
		if(this.data.jd_f.qx){
			this.data.jd_f.sheng = (this.data.jd_f.qx+'').substring(0,2)+'0000';
			this.data.jd_f.shi = (this.data.jd_f.qx+'').substring(0,4)+'00';
		}
		//判断资金监管说明是否可编辑
		//if(this.ywdy.hddy.hdmc=='受理' && this.data.hd.zt==0){
		if(this.ywdy.hddy.hdmc=='受理' && this.ywZT=='进行中'){	
			this.can_Edit = true
		}else{
			this.can_Edit = false
			this.checkbox = true 
		}
		//判断页签是否显示
		if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
				  this.isBHVersion = true;
		}else{
				  this.isOtherVersion = true;
		}
		console.log('组件获取的数据:',this.data)
		await this.getZjjgxxListByDwqchFn(async ()=>{
			await this.getYsxkdyxxFn(async ()=>{
				this.show = true;
				if(this.versionType.indexOf('北海')>=0 || this.versionType.indexOf('合浦')>=0){
					console.log('资金监管信息获取值',this.data.businessinfo.zjjgxxData);
					if(this.data.businessinfo.zjjgxxData && this.data.businessinfo.zjjgxxData.length==0){
						this.zjjgAddFn();
					}
				}
			});
		})
	},
	methods: {
		reset() {
			this.$refs.form_dyqk.reset();
		},
		validate() {
			return this.$refs.form_dyqk.validate();
		},
		canEdit() {
			return true;
		},
		isEdit(){
			if(this.versionType.indexOf('北海')>=0 || this.versionType.indexOf('合浦')>=0){
				return false;
			}else if(this.versionType.indexOf('盐城')>=0 &&this.ywdy.ywdy.llywmc.indexOf("预售许可新建") != -1&& this.data.ssywbh !=null){
				return false;
			}else{
				if(this.data.hd.hdmc=='申请' && this.grInfo.dwinfo.dwlb== "开发企业"){
					return true;
				}else{
					return false;
				}
			}
		},
		//获取当前单位资金监管业务下拉列表
		async getZjjgxxListByDwqchFn(callback){
			if(this.data.hd.hdmc=='申请'){
				let kfqy = this.data.jd_gr.filter(val=>{return val.dwlb=='开发企业'})
				await this.$http.post('/getZjjgxxListByDwqch',{kfqydwqch:kfqy[0].dwqch},{bitload:false}).then(async res=>{
					this.zjjgxxList = res;
					if(callback){
						callback();
					}
				}).catch(async err=>{
					await this.$loading.show();
				})
			}else{
				if(callback){
					callback();
				}
			}		
		},
		//盐城预售预览合同
		async go_ContractFn(ht) {
			let pdfUrl="";
			if(ht==3 || ht==4){//预售方案或者拟售单价表
				for(let l = 0; this.data.businessinfo.zjjgxxData.length > l; l++){
					let yw_bh= this.data.businessinfo.zjjgxxData[l].jgxybh;
					if(yw_bh!=null || yw_bh!=""){
						await this.$http.post('v1/business/queryPdfForWorkflow', { ywbh: yw_bh }).then(async res => {
							let processHtData = res;
							if(processHtData.length>0){
								for(let i = 0; processHtData.length > i; i++) {
									for (let j = 0; processHtData[i].wj.length > j; j++) {
										if(ht==3){
											if(processHtData[i].wj[j].mc=='资金监管协议'){
												pdfUrl=processHtData[i].wj[j].lj;
											}
										}else{
											if(processHtData[i].wj[j].mc.indexOf('监管标的')!=-1){
												pdfUrl=processHtData[i].wj[j].lj;
											}
										}
									}
								}
							}
						});
					}else{
						this.$message.error("监管协议编号不能为空!");
					}
				}
			}
			const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(window.baseConfig.baseUrl + pdfUrl)
			this.$router.push(allUrl) 
		},
		//获取预售许可的资金监管
		async getYsxkdyxxFn(callback){
			let zjywbh = this.ywbh;
			if(this.versionType.indexOf('盐城')>=0 &&this.ywdy.ywdy.llywmc.indexOf("预售许可新建") != -1&& this.data.ssywbh !=null){
				zjywbh = this.data.ssywbh;
			}
			await this.$http.post('/v2/business/ysxk/queryYsxkdyxx',{ywbh:zjywbh},{bitload:false}).then(async res=>{
				this.data.businessinfo.zjjgxxData = res.ysxkzjjgxx;
				if(this.versionType.indexOf('北海')>=0 || this.versionType.indexOf('合浦')>=0){
					console.log('北海资金监管资金监管信息获取值',this.zjjgxxList);
					for(let l = 0; this.zjjgxxList.length > l; l++){
						if(this.jgxybh && this.jgxybh==this.zjjgxxList[l].jgxybh){
							console.log('循环中的协议下拉列表',this.zjjgxxList);
							this.data.businessinfo.zjjgxxData[0] = this.zjjgxxList[l];
						}
					}
				}
				if(callback){
					callback();
				}
			}).catch(async err=>{
				await this.$loading.show();
			})
		},
		//资金监管添加
		zjjgAddFn(){
			this.data.businessinfo.zjjgxxData.push({
				jgxybh: "",
				yhkhwd:"",
				jgyhdwqch: "",
				jgyhzjhm: "",
				jgyhzjlb: "",
				jgzjzh: "",
				lhStr: "",
				xmmc: "",
				xmzl: "",
				xmmca:"",
				qxmc:"",
				ljx:"",
				xqyh:""
			})
			this.$forceUpdate()
		},
		//资金监管删除
		zjjgDelFn(jg){
			jg.sfyx = '0';
			let delIndex = this.data.businessinfo.zjjgxxData.findIndex(val => val.sfyx && val.sfyx == '0');
			this.data.businessinfo.zjjgxxData.splice(delIndex, delIndex>-1?1:0);
			this.$forceUpdate()
		},
		//jgxybhChangeFn
		jgxybhChangeFn(arg,jg){
			jg.jgxybh = arg[0];
			jg.yhkhwd = arg[1].yhkhwd;
			jg.jgyhdwqch = arg[1].jgyhdwqch;
			jg.jgyhzjhm = arg[1].jgyhzjhm;
			jg.jgyhzjlb = arg[1].jgyhzjlb;
			jg.jgzjzh = arg[1].jgzjzh;
			jg.lhStr = arg[1].lhStr;
			jg.xmmc = arg[1].xmmc;
			jg.xmmca = arg[1].xmmca;
			jg.xmzl = arg[1].xmzl;
			jg.qxmc = arg[1].qxmc;
			jg.ljx = arg[1].ljx;
			jg.xqyh = arg[1].xqyh;
			//jg.xyxm = arg[1].xmmc + arg[1].xmzl + arg[1].lhStr;
			jg.xyxm = arg[1].qxmc + arg[1].ljx +  arg[1].xqyh + arg[1].lhStr;
			this.$forceUpdate();
		}
	}
};
</script>
<style lang="scss" scoped>
.classbts {
		position: fixed;
		margin-left: auto;
		margin-right: auto;
		width: 100%;
		bottom: 0px;
	}
.modules-content {
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -16px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
