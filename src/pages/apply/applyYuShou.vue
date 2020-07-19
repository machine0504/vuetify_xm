<template>
	<div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<!-- 活动 -->
			<template v-if="ywdy">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select v-model="selectYwxl" label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登单位 -->
			<template v-if="jdrData.dwinfo">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人(所有权)"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="单位名称" v-model="jdrData.dwinfo.dwqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jdrData.dwinfo.zjlb" v-model="jdrData.dwinfo.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="jdrData.dwinfo.lxdh"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	

			<!-- 将登人（当无将登单位的时候） -->
			<template v-if="!jdrData.dwinfo && jdrData.userinfo">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="姓名" v-model="jdrData.userinfo.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jdrData.userinfo.zjlb" v-model="jdrData.userinfo.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="联系电话" v-model="jdrData.userinfo.lxdh"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	

			<!-- 将登权利 -->
			<template>
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利(所有权)"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="公有情况" :items="jdqlData.gyqkArr" v-model="jdqlData.gyqk"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="jdqlData.qlqsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" :rules="formRules.NOEmpty" v-model="jdqlData.qljsrq" ></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	

			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == ''">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="goNextFn">下一步</v-btn>
							</v-col>
						</v-row>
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
				<!-- 上传资料 拉取-->
				<div class="modules-div">
					<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
					<template v-if="zjlbLoadSt != 'success'">
						<!-- 骨架加载 -->
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-title mx-0" type="heading"></v-skeleton-loader>
						<v-skeleton-loader class="bit-skeleton-img mx-0" type="image@2"></v-skeleton-loader>
					</template>
					<template v-if="zjlbLoadSt == 'success'">
						<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
							<div class="zj-title">
								<span>{{ up.wjmc }}:</span>
							</div>
							<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
						</div>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb.indexOf('所有权')!=-1">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('购房人')">已确认,分享二维码给购房人</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='抵押权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareToBankFn">已确认,分享二维码给银行</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='限制权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('法院')">已确认,分享二维码给法院</v-btn>
								</v-col>
							</template>
							<template v-if="showData.needSure && ywdy.hddy.hdczqllb=='用益权'">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="shareFn('承租人')">已确认,分享二维码给承租人</v-btn>
								</v-col>
							</template>
							<template v-if="!showData.needSure">
								<v-col cols="12" sm="8" md="4" lg="2">
									<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
									<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交管理部门</v-btn>
								</v-col>
							</template>
						</v-row>
					</div>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/index';
export default {
	components: { upLoad },
	data() {
		return {
			selectYwxl:null,
			jdqlData:{
				"gyqkArr":["单独所有"],
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
			},
			jdrData:{},
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			showData:null,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			zjlbLoadSt: '',
			zjlbData: [],
			gyqkOpts:[{text:'单独所有',value:'单独所有'}],
			ldgh:{
				shh:'',
				dhh:'',
				qhh:'',
				yxdshh:''
			},
			htwh:null
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		console.log(grInfo);

		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.hdjdydm + '' != this.$route.query.hdjdydm + '') || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init();
		}else if(this.ywbh){
			this.getZjlbFn();
		}

		//获取将登人
		await this.$http.get("/v1/user/getSession").then(res => {
			console.log("res");
			console.log(res);
			this.jdrData = res;
	
		}).catch(err=>{
			console.log(err);
		});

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
			this.isLoad = true;
			this.isErr = false;
			this.hdjdydm = this.$route.query.hdjdydm;
			this.ywxh = this.$route.query.ywxh;
			this.htwh = null;
			this.ywbh = '';
			this.modulesData = {}
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
					}
					await this.getHouseDetail();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//根据hdjdydm获取房屋信息（1）
		async getHouseDetail() {
			await this.$api.getHouseDetail({ywxh:this.ywxh, hdjdydm: this.hdjdydm, dwqch: this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:'000' }).then(async res => {
					console.log("getHouseDetail");
					console.log(res);
					let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res)
					this.showData = moduleConfig.returnShowData;
					this.modulesData = moduleConfig.returnModuleData;
					//默认添加将登人
					if(this.showData.jd_gr.applyShow && this.modulesData.jd_gr.length==0){
						this.modulesData.jd_gr.push({
							grqch:'',
							zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
							zjhm:'',
							gyqk:'',
							qlfe:'',
							sfyx:'1',
						})
					}
					this.isLoad = false;
					this.isErr = false;
					console.log('模块展示:',this.showData)
					console.log('数据:', this.modulesData);
					await this.$loading.hide();
				}).catch(async err => {
					this.isLoad = false;
					this.isErr = true;
					await this.$loading.hide();
				});
		},
		//将登人改变
		jdGrChangeFn(){
			if(this.modulesData.jd_gr.length==0){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'}];
				this.modulesData.jd_ql.syq.gyqk='';
			}else if(this.modulesData.jd_gr.length==1){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'}];
				this.modulesData.jd_ql.syq.gyqk='单独所有';
			}else if(this.modulesData.jd_gr.length>1){
				this.gyqkOpts =  [{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				if(this.modulesData.jd_ql.syq.gyqk=='单独所有'){
					this.modulesData.jd_ql.syq.gyqk = '共同共有';
				}
			}
		},
		//添加将登人
		addJdFn(){
			let jdObj = {grqch:'',zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,zjhm:'',gyqk:'',qlfe:'',sfyx:'1'};
			if(this.modulesData.jd_gr.length>0){
				let canAdd = true;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.grqch==''||val.zjhm==''||val.lxdh==''){
						canAdd = false;
					}
				});
				if(canAdd){
					this.modulesData.jd_gr.push(jdObj)
				}else{
					this.$message.warning('请先完善已添加信息!')
				}
			}else{
				this.modulesData.jd_gr.push(jdObj)
			}
			let timer = setTimeout(()=>{
				clearTimeout(timer)
				this.jdGrChangeFn();
			})
		},
		//删除将登人
		delJdFn(jd){
			jd.sfyx = '0';
			let lsArr = [];
			this.modulesData.jd_gr.forEach(val=>{
				if(val.sfyx=='1'){
					lsArr.push(val)
				}
			});
			this.modulesData.jd_gr = [...lsArr];
			let timer = setTimeout(()=>{
				clearTimeout(timer)
				this.jdGrChangeFn();
			})
		},
		//保存业务
		async saveFn(callback) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				if (callback == void 0) {
					callback = () => {};
				}
				//组装数据
				let data = {};
				data.ywxh = this.ywxh;
					//活动
				data.hd = {};
				data.hd.ywxlxh = this.selectYwxl;  //业务序号细类
					//将登人
				data.jd_gr = {};
				// data.jd_gr.qllb = this.ywdy.hddy.hdczqllb;//"所有权"
				data.jd_gr.qllb = "所有权";//"所有权"
				if(this.grInfo.dwinfo){
					data.jd_gr.grlb = this.grInfo.dwinfo.dwlb;//单位类别
					data.jd_gr.grqch = this.grInfo.dwinfo.dwqch;//单位全称
					data.jd_gr.zjlb = this.grInfo.dwinfo.zjlb;//证件类别
					data.jd_gr.zjhm = this.grInfo.dwinfo.zjhm;//证件号码
					data.jd_gr.lxdh = this.grInfo.dwinfo.lxdh;//联系电话
				}else{
					data.jd_gr.grlb = "个人";//个人
					data.jd_gr.grqch = this.grInfo.grqch;//单位全称
					data.jd_gr.zjlb = this.grInfo.zjlb;//证件类别
					data.jd_gr.zjhm = this.grInfo.zjhm;//证件号码
					data.jd_gr.lxdh = this.grInfo.lxdh;//联系电话
				}
					//将登权利
				data.jd_ql = {};
				data.jd_ql.syq = {};
				// data.jd_ql.syq.qllx = ;
				// data.jd_ql.syq.qlxz = ;
				data.jd_ql.syq.qllb = "所有权";
				data.jd_ql.syq.qljsrq = this.jdqlData.qljsrq;
				data.jd_ql.syq.qlqsrq = this.jdqlData.qlqsrq;
				data.jd_ql.syq.gyqk = "单独所有";

					//将登房
				data.jd_f = {};
				data.jd_f.zhlist = [];
				return;

				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.modulesData.ldgh = this.ldgh;
				}
				console.log(999888,this.modulesData)
				await this.$api.saveData(this.modulesData).then(async res => {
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
				})
				.catch(async err => {});
		},
		//分享二维码给购房人
		async shareFn(str) {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					let shareConfig = {
						config1: '坐落:',
						config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
						config11: '业务编号:',
						config22: this.ywbh,
						config3: `请${str}使用APP应用扫描此二维码`
					};
					let sessionId = 'shareConfig_' + this.$bit.uuid();
					await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
					await this.$loading.hide();
					this.$bit.router.replace('/share', {
						share: encodeURIComponent(`bitscan/validatecode?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//分享二维码给银行
		async shareToBankFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//保存
				await this.saveFn(async () => {
					let shareConfig = {
						config1: '坐落:',
						config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
						config11: '业务编号:',
						config22: this.ywbh,
						config3: '请银行使用APP应用扫描此二维码'
					};
					let sessionId = 'shareConfig_' + this.$bit.uuid();
					await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
					await this.$loading.hide();
					this.$bit.router.replace('/share', {
						share: encodeURIComponent(`bitscan/examine?ywbh=${this.ywbh}&ywxh=${this.ywxh}`),
						shareType: sessionId
					});
				}).catch(async err=>{
					await this.$loading.hide();
				});
			} else {
				await this.$bit.scrollToErr();
			}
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
