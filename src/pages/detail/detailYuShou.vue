<template>
	<div class="page-apply pa-4">
		<v-form v-if="ifShow" ref="form" lazy-validation>
			<!-- 活动 -->
			<template v-if="ywdy">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select v-model="selectYwxl" label="业务细类" disabled :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select></v-col> -->

									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" :placeholder="'保存业务后获取'" v-model="ywbh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" v-model="ywdy.hddy.sjywmc"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>


			<!-- 将登人 -->
			<template v-if="listData.jd_gr.length > 0">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="开发企业">
						</bit-title>
					</div>
					<div class="modules-content" v-for="(gr, index) in listData.jd_gr" :key="'index2_' + index">
						<v-card outlined v-if="gr.qllb == '所有权'">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="角色" disabled :rules="formRules.NOEmpty" v-model="gr.grlb"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled :rules="formRules.NOEmpty" v-model="gr.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" disabled :rules="formRules.NOEmpty" v-model="gr.zjlb"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled :rules="formRules.NOEmpty" v-model="gr.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" :disabled="!canEdit" v-model="gr.lxdh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="微信号" :disabled="!canEdit" v-model="gr.wxno"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>



			<!-- 将登房 -->
			<template v-if="listData.jd_f && listData.jd_f.zhlist.length > 0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="不动产"></bit-title></div>
					<div class="modules-content">
						<v-row class="pa-0 ma-0">
							<v-expansion-panels>
								<v-expansion-panel v-for="(item,i) in listData.jd_f.zhlist" :key="i">
								<v-expansion-panel-header>
									<v-row>
										<v-col class="pa-1 px-2" cols="12">
											{{item.zl}}
										</v-col>
									</v-row>
								</v-expansion-panel-header>
								<v-expansion-panel-content class="panel-content">
									<!-- <div v-for="(item2,j) in item.hlist" :key="j">{{item2.fh}}</div> -->
									<v-row align="start" justify="center">
										<v-chip class="ma-2" dark color="#f0ad4e" v-for="(item2,j) in item.hlist" :key="j">
										<v-icon left>mdi-home</v-icon>
										{{item2.fh}}
										</v-chip>
									</v-row>
								</v-expansion-panel-content>
								</v-expansion-panel>
							</v-expansion-panels>
						</v-row>
					</div>
				</div>
			</template>	

			<!-- 将登权利 -->
			<template v-if="listData.jd_ql.syq">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="物权"></bit-title></div>
					<div class="modules-content" v-for="(syq, index) in listData.jd_ql.syq" :key="'index3_' + index">
						<v-card outlined v-if="index < jdgrNum">
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" disabled v-model="syq.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" disabled v-model="syq.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" :disabled="!canEdit" :items="gyqkArr" v-model="syq.gyqk"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利性质" :disabled="!canEdit" :items="qlxzData" v-model="syq.qlxz" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利类型" :disabled="!canEdit" :items="qllxData" v-model="syq.qllx" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" label="土地使用起始日期" v-model="syq.qlqsrq" :max="syq.qljsrq" :rules="formRules.NOEmpty" :required="true"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date :disabled="!canEdit" label="土地使用结束日期" :min="syq.qlqsrq" :rules="formRules.NOEmpty" :required="true" v-model="syq.qljsrq" ></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	

			<!-- 从填写合同后返回 -->
			<template v-if="this.ywbh != ''">
				<!-- 维护合同 -->
				<div class="modules-div" v-if="htwh">
					<div class="bit-title">
						<bit-title title="修改合同">
							<template slot="btn">
								<v-btn depressed text color="primary" @click="goNextFn"><span style="line-height: 20px;">{{htwh.mc}}></span></v-btn>
							</template>
						</bit-title>
						<bit-tip tip="温馨提示:若要修改合同内容,请点击修改合同"></bit-tip>
						<div class="modules-content"></div>
					</div>
				</div>

				<!-- 上传资料 -->
				<template v-if="zjlbData && zjlbData.length>0">
					<up-load :uploadAble="canEdit" :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
				</template>

				<!-- 按钮 -->
				<!-- <div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="zjlbLoadSt == 'success'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交管理部门</v-btn>
								</v-col>
							</template>
						</v-row>
					</div>
				</div> -->


				<!-- 按钮 -->
				<div class="modules-div" v-if="canEdit">
					<div class="btn-div">
						<v-row justify="center">
							<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
								<bit-tip tip="请确认以上信息及合同真实有效" center nowrap></bit-tip>
								<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
									<v-btn class="px-3" x-large color="primary" @click="submitFn">提交管理部门</v-btn>
									<v-btn class="px-3" x-large color="primary" @click="saveFn">保存</v-btn>
								</div>
							</v-col>
						</v-row>
					</div>
				</div>

			</template>
		</v-form>

		<!-- 未获取到或匹配到数据 start -->
		<template v-else>
			<bit-empty tip="未获取到数据">
				<template v-slot:btn>
					<v-btn depressed small @click="init" color="primary">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-empty>
		</template>
		<!-- 未获取到或匹配到数据 end -->
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
export default {
	components: { upLoad },
	data() {
		return {
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: [],
			qllxValue:"",
			jdqlData:{
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
				"qlxz":"",
				"qllx":"",
			},
			jdgrNum:0,
			gyqkArr:["单独所有"],
			jdrData:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			showData:null,
			ywdy: null,
			ywxh: '',
			ywbh: '',
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			canEdit:false,
			htwh:null,
			listData:{},
		};
	},
	async activated() {
		await this.init();
		if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
			this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
			this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
		}

	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('apply','NoRefresh');
		}else{
			await this.$bit.session.removeItem('apply');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = [];
			this.zjlbData = [];
			this.jdqlData = {
				"gyqkArr":["单独所有"],
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
			};
			//必须得登录
			if(!this.$bit.storage.getItem('isToken')){
				this.$confirm('你还没有登录,请先登录!',[{text:'知道了'}])
				return false;
			}else{
				if(this.$route.query.ywbh&&this.$route.query.ywxh){
					//下一步
				}else{
					this.$confirm('参数错误!',[{text:'知道了'}])
					return false;
				}
			}

			this.zhlist = [];
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			this.htwh = null;
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
					}
					this.selectYwxl = this.ywdy.ywdy.ywdyxh;
					if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
						this.canEdit = true;
					}else{
						this.canEdit = false;
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			await this.$api.queryDetailData({ywbh:this.ywbh}).then(async res1=>{
				console.log("queryDetailData");
				console.log(res1);
					this.ywxh = res1.ywxh;
					this.ywbh = res1.ywbh;
					this.zhlist = res1.jd_f.zhlist;
					this.jdqlData = res1.jd_ql.syq;

					this.jdrData = res1.jd_gr;
					this.jdgrNum = 0;
					for(let i = 0; this.jdrData.length > i; i++){
						if(this.jdrData[i].qllb == "所有权"){
							this.jdgrNum++;
						}
					}
					this.listData = res1;
					this.$loading.hide();
					this.ifShow = true;
				}).catch(async err => {
					console.log("err");
					console.log(err);
					await this.$loading.hide();
				});
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				for(let i = 0;this.listData.jd_gr.length > i; i++){
					if(this.listData.jd_gr[i].qllb == "所有权"){
						let data = JSON.parse(JSON.stringify(this.listData.jd_gr[i]));
						for(let j = 0;this.listData.jd_gr.length > j; j++){
							if(data.grxh == this.listData.jd_gr[j].grxh){
								this.listData.jd_gr[j].grqch = data.grqch;
								this.listData.jd_gr[j].zjlb = data.zjlb;
								this.listData.jd_gr[j].zjhm = data.zjhm;
								this.listData.jd_gr[j].lxdh = data.lxdh;
								this.listData.jd_gr[j].wxno = data.wxno;
							}
						}
					}
				}
				for(let i = 0; this.jdgrNum > i; i++){
					let data = JSON.parse(JSON.stringify(this.listData.jd_ql.syq[i]));
					for(let j = 0; this.listData.jd_ql.dyq.length > j; j++){
						if(data.grxh == this.listData.jd_ql.dyq[j].grxh){
							this.listData.jd_ql.dyq[j].gyqk = data.gyqk;
							this.listData.jd_ql.dyq[j].qlxz = data.qlxz;
							this.listData.jd_ql.dyq[j].qllx = data.qllx;
							this.listData.jd_ql.dyq[j].qlqsrq = data.qlqsrq;
							this.listData.jd_ql.dyq[j].qljsrq = data.qljsrq;
						}
					}
					for(let j = 0; this.listData.jd_ql.syq.length > j; j++){
						if(data.grxh == this.listData.jd_ql.syq[j].grxh){
							this.listData.jd_ql.syq[j].gyqk = data.gyqk;
							this.listData.jd_ql.syq[j].qlxz = data.qlxz;
							this.listData.jd_ql.syq[j].qllx = data.qllx;
							this.listData.jd_ql.syq[j].qlqsrq = data.qlqsrq;
							this.listData.jd_ql.syq[j].qljsrq = data.qljsrq;
						}
					}
					for(let j = 0; this.listData.jd_ql.xzq.length > j; j++){
						if(data.grxh == this.listData.jd_ql.xzq[j].grxh){
							this.listData.jd_ql.xzq[j].gyqk = data.gyqk;
							this.listData.jd_ql.xzq[j].qlxz = data.qlxz;
							this.listData.jd_ql.xzq[j].qllx = data.qllx;
							this.listData.jd_ql.xzq[j].qlqsrq = data.qlqsrq;
							this.listData.jd_ql.xzq[j].qljsrq = data.qljsrq;
						}
					}
					for(let j = 0; this.listData.jd_ql.yyq.length > j; j++){
						if(data.grxh == this.listData.jd_ql.yyq[j].grxh){
							this.listData.jd_ql.yyq[j].gyqk = data.gyqk;
							this.listData.jd_ql.yyq[j].qlxz = data.qlxz;
							this.listData.jd_ql.yyq[j].qllx = data.qllx;
							this.listData.jd_ql.yyq[j].qlqsrq = data.qlqsrq;
							this.listData.jd_ql.yyq[j].qljsrq = data.qljsrq;
						}
					}
				}
				console.log("listData1111");
				console.log(this.listData);
				await this.$api.saveData(this.listData).then(async res => {
						this.ywbh = res;
						callback();
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//填写合同
		async goNextFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					if(this.htwh){
						this.$bit.router.push(`${this.htwh.lj}`);
					}else{
						console.log(123)
						this.getZjlbFn();
					}
				});
			});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}` }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh[0]?res.htwh[0]:null;
				}
				callback();
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//获取资料上传列表
		async getZjlbFn() {
			await this.$loading.show();
			await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				}).catch(async err => {});
		},
		//提交
		async submitFn(){
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res => {
						await this.$loading.hide();
						await this.$message.success('提交成功!');
						this.$bit.router.replace('/index');
					}).catch(err=>{this.$loading.hide();});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		returnBt(){
			this.$bit.router.back();
		}
	}
};
</script>
<style lang="scss" scoped>
.modules-content {
	margin: 8px auto;
}
.zj-title {
	padding: 0 10px;
	color: #999;
}
.add-btn{
	min-width: initial !important;
	padding: 0 !important;
}
.del-btn{
	position: absolute;
	right: 0;
	top: 0;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>
