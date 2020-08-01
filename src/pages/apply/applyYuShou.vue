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
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务大类" v-model="ywdy.ywdy.hdmc"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select v-model="selectYwxl" label="业务细类" :items="ywdy.ywxl" item-text="hdmc" item-value="ywdyxh"></bit-select></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

			<!-- 将登人 -->
			<template v-if="jdrData2.length > 0">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="将登人(所有权)">
							<template slot="btn">
								<v-btn class="add-btn" depressed text color="primary" @click="addGrFn">
									<v-icon size="36">mdi-plus-circle</v-icon>
								</v-btn>
							</template>
						</bit-title>
					</div>
					<div class="modules-content" v-for="(gr, index) in jdrData2" :key="'index2_' + index">
						<v-card outlined>
							<v-btn v-if="jdrData2.length > 1" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="全称" :rules="formRules.NOEmpty" v-model="gr.grqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件名称" :rules="formRules.NOEmpty" v-model="gr.zjlb"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="证件号码" :rules="formRules.NOEmpty" v-model="gr.zjhm"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="联系电话" v-model="gr.lxdh"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>

		<!--<template v-if="jdrData.dwinfo">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人(所有权)"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="单位名称" v-model="jdrData.dwinfo.dwqch"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow :label="jdrData.dwinfo.zjlb" v-model="jdrData.dwinfo.zjhm"></bit-input></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	 -->

			<!-- 将登人（当无将登单位的时候） -->
		<!--<template v-if="!jdrData.dwinfo && jdrData.userinfo">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登人1"></bit-title></div>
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
			</template>	 -->

			<!-- 将登房 -->
			<template v-if="zhlist && zhlist.length > 0">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登房"></bit-title></div>
					<div class="modules-content">
						<v-row class="pa-0 ma-0">
							<v-expansion-panels>
								<v-expansion-panel v-for="(item,i) in zhlist" :key="i">
								<v-expansion-panel-header>
									<v-row>
										<v-col class="pa-1 px-2" cols="12">
											{{item.xmmc}}({{item.lh}})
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
			<template>
				<div class="modules-div">
					<div class="bit-title"><bit-title title="将登权利(所有权)"></bit-title></div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="共有情况" :items="jdqlData.gyqkArr" v-model="jdqlData.gyqk"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利性质" :items="qlxzData" v-model="qlxzValue" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="权利类型" :items="qllxData" v-model="qllxValue" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="起始日期" v-model="jdqlData.qlqsrq" :max="jdqlData.qljsrq" :rules="formRules.NOEmpty"></bit-date></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="结束日期" :min="jdqlData.qlqsrq" :rules="formRules.NOEmpty" v-model="jdqlData.qljsrq" ></bit-date></v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>	

			<!-- 下一步 填写合同-->
			<template v-if="this.ywbh == '' || zjlbLoadSt != 'success'">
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
						<bit-title title="填写合同"></bit-title>
						<div class="modules-content">
							<v-btn class="px-0 pr-3" v-for="(ht,index) in htwh" :key="index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
						</div>
					</div>
				</div>
				<!-- 上传资料 拉取-->
				<div class="modules-div" v-if="zjlbLoadSt == 'success'">
					<div class="bit-title"><bit-title title="附件资料"></bit-title></div>
					<template>
						<div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
							<div class="zj-title">
								<span>{{ up.wjmc }}:</span>
							</div>
							<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></up-load>
						</div>
					</template>
				</div>

				<!-- 按钮 -->
				<div class="modules-div" v-if="zjlbLoadSt == 'success'">
					<div class="btn-div">
						<v-row justify="center">
							<template>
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

		<!-- 未获取到或匹配到数据 start -->
		<template v-else>
			<bit-empty tip="未获取到数据">
				<template v-slot:btn>
					<v-btn depressed small @click="init1" color="primary">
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
import upLoad from '@/components/uploads/index';
export default {
	components: { upLoad },
	data() {
		return {
			grlbOpts:[],
			ifShow:false,
			selectYwxl:null,
			qllxData: [],
			qlxzData: [],
			zhlist: JSON.parse(this.$bit.storage.getItem('_choosedArr')),
			qllxValue:"",
			qlxzValue:"",
			jdqlData:{
				"gyqkArr":["单独所有"],
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
			},
			jdrData:{},
			jdrData2:[],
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
			htwh:null,
			isgetList:true
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		let apply = await this.$bit.session.getItem('apply');
		if ((apply != 'NoRefresh')||(grInfo.zjhm != this.grInfo.zjhm) || (this.ywxh + '' != this.$route.query.ywxh + '')) {
			this.grInfo = grInfo;
			await this.init1();
		}else if(this.ywbh){
			this.getZjlbFn();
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
		async init1() {
			this.ywxh = this.$route.query.ywxh;
			this.htwh = null;
			this.ywbh = '';
			this.jdrData = {};
			this.zjlbData = [];
			this.jdqlData = {
				"gyqkArr":["单独所有"],
				"gyqk":"单独所有",
				"qlqsrq":null,
				"qljsrq":null,
			};

			if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
				this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
				this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
			}

			this.zhlist = JSON.parse(this.$bit.storage.getItem('_choosedArr'));

			//必须得登录
			if(!this.$bit.storage.getItem('isToken')){
				this.$confirm('你还没有登陆,请先登录!',[{text:'知道了'}])
				return false;
			}

			//获取将登人
			await this.$http.post("/v2/business/ysxk/cxkfs", {kfdwmc: this.$route.query.kfdwmc}).then(res => {
				console.log("=====");
				console.log(res);
				if(res.jd_gr && res.jd_gr.length > 0){
					this.jdrData2 = res.jd_gr;
					this.init();
				}
			}).catch(err=>{
				console.log(err);
			});

			// await this.$http.get("/v1/user/getSession").then(res => {
			// 	console.log("getSession");
			// 	console.log(res);
			// }).catch(err=>{
			// 	console.log(err);
			// });

			//获取将登人从getSession
			if(this.jdrData2.length > 0){
				await this.$http.get("/v1/user/getSession").then(res => {
					console.log("res");
					console.log(res);
					this.jdrData = res;
					this.init();
				}).catch(err=>{
					console.log(err);
				});
			}

			

		},
		//初始化
		async init() {
			this.ywxh = this.$route.query.ywxh;
			this.htwh = null;
			this.ywbh = '';
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.ywdy);
						this.ifShow = true;
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});

			//获取角色数据
			let data = {};
			data.qllb = '所有权';
			await this.$api.getGrlbDic(data).then(res=>{
				this.grlbOpts = res;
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
				data.ywbh = this.ywbh;
				data.ywxh = this.ywxh;
					//活动
				data.hd = {};
				data.hd.ywxlxh = this.selectYwxl;  //业务序号细类
					//将登人
				data.jd_gr = [];
				for(let i = 0;this.jdrData2.length > i; i++){
					let aaa = {};
					// data.jd_gr.qllb = this.ywdy.hddy.hdczqllb;//"所有权"
					aaa.qllb = "所有权";//"所有权"
					aaa.grlb = this.jdrData2[i].grlb;//单位类别
					aaa.grqch = this.jdrData2[i].grqch;//单位全称
					aaa.zjlb = this.jdrData2[i].zjlb;//证件类别
					aaa.zjhm = this.jdrData2[i].zjhm;//证件号码
					aaa.lxdh = this.jdrData2[i].lxdh;//联系电话
					// if(this.grInfo.dwinfo){
					// 	aaa.grlb = "受让方";//单位类别
					// 	// aaa.grlb = this.grInfo.dwinfo.dwlb;//单位类别
					// 	aaa.grqch = this.grInfo.dwinfo.dwqch;//单位全称
					// 	aaa.zjlb = this.grInfo.dwinfo.zjlb;//证件类别
					// 	aaa.zjhm = this.grInfo.dwinfo.zjhm;//证件号码
					// 	aaa.lxdh = this.grInfo.dwinfo.lxdh;//联系电话
					// }else{
					// 	aaa.grlb = "受让方";
					// 	// aaa.grlb = "个人";//个人
					// 	aaa.grqch = this.grInfo.grqch;//单位全称
					// 	aaa.zjlb = this.grInfo.zjlb;//证件类别
					// 	aaa.zjhm = this.grInfo.zjhm;//证件号码
					// 	aaa.lxdh = this.grInfo.lxdh;//联系电话
					// }
					data.jd_gr.push(aaa);
				}

					//将登权利
				data.jd_ql = {};
				data.jd_ql.syq = {};
				data.jd_ql.syq.qllx = this.qllxValue;
				data.jd_ql.syq.qlxz = this.qlxzValue;
				data.jd_ql.syq.qllb = "所有权";
				data.jd_ql.syq.qljsrq = this.jdqlData.qljsrq;
				data.jd_ql.syq.qlqsrq = this.jdqlData.qlqsrq;
				data.jd_ql.syq.gyqk = "单独所有";

					//将登房
				data.jd_f = {};
				data.jd_f.zhlist = this.zhlist;
				console.log("data----")
				console.log(data)
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						callback();
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$bit.scrollToErr();
			}
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push(`${ht.lj}`);
		},
		async goNextFn() {
			//保存数据后再跳转
			await this.saveFn(async () => {
				await this.queryhtpageFn(async ()=>{
					if(this.htwh){
						this.$bit.router.push(`${this.htwh[0].lj}`);
					}else{
						console.log(123)
						this.getZjlbFn();
					}
				});
			});
		},
		//根据ywbh获取合同
		async queryhtpageFn(callback){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb }).then(async res=>{
				if(res.htwh){
					this.htwh = res.htwh?res.htwh:null;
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
				console.log(78999,res)
					this.zjlbData = res.total;
					this.zjlbLoadSt = 'success';
					await this.$loading.hide();
				})
				.catch(async err => {});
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
		//添加人
		async addGrFn(){
			await this.$loading.show();
			let rObj = {
				grlb:'',
				grqch:'',
				zjlb:'',
				zjhm:'',
				lxdh:'',
				sfyx:'1'
			}
			this.jdrData2.unshift(rObj);
			await this.$loading.hide();
		},
		//删除人
		async delGrFn(gr){
			await this.$loading.show();
			gr.sfyx = '0';
			this.jdrData2.splice(this.jdrData2.findIndex(val => val.sfyx&&val.sfyx==='0'), 1);
			await this.$loading.hide();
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
