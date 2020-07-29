<template>
	<div class="page-validatecode pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			
			<!-- 活动 -->
			<template v-if="showData">
				<hd :title="showData.hd.name" :data="modulesData.hd" :ywdy="ywdy" :ywbh="ywbh"></hd>
			</template>
			
			
			<!-- 将登人 -->
			<template v-if="showData">
				<gr :title="showData.jd_gr.name" :data="modulesData.jd_gr" :ywdy="ywdy"></gr>
			</template>
			
			<!-- 已登人 -->
			<template v-if="showData">
				<gr :title="showData.yd_gr.name" :data="modulesData.yd_gr" :ywdy="ywdy"></gr>
			</template>
			
			
			<!-- 将登房 -->
			<template v-if="showData">
				<f :title="showData.jd_f.name" :data="modulesData.jd_f" :ywdy="ywdy"></f>
			</template>
			
			<!-- 已登房 -->
			<template v-if="showData">
				<f :title="showData.yd_f.name" :data="modulesData.yd_f" :ywdy="ywdy"></f>
			</template>
			
		
			<!-- 将登权 -->
			<template v-if="showData">
				<ql title="将登权" :data="modulesData.jd_ql" :showData="showData.jd_ql" :grData="modulesData.jd_gr" :ywdy="ywdy"></ql>
			</template>
			
			<!-- 已登权 -->
			<template v-if="showData">
				<ql title="已登权" :data="modulesData.yd_ql" :showData="showData.yd_ql" :grData="modulesData.yd_gr" :ywdy="ywdy"></ql>
			</template>


			<!-- 合同 -->
			<template v-if="showData && htyl">
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="合同预览"></bit-title>
					</div>
				</div>
				<div class="modules-content">
					<v-btn class="px-0 pr-3" v-for="(ht,index) in htyl" :key="index"  depressed text color="primary" @click="goContractFn(ht)"><span style="line-height: 20px;">{{ht.mc}}</span></v-btn>
				</div>
			</template>

			<!-- 上传资料 -->
			<template v-if="showData && zjlbData.length > 0">
				<div class="modules-div">
					<!-- <up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load> -->
				</div>
			</template>

			<!-- 按钮 -->
			<template v-if="showData">
				<div class="modules-div">
					<div class="btn-div">
						<v-row justify="center">
							<v-col cols="12" sm="8" md="4" lg="2">
								<bit-tip tip="请仔细核对以上填写的信息及合同信息真实有效" center nowrap></bit-tip>
								<v-btn class="mt-3" x-large block color="primary" @click="saveFn">已确认,保存</v-btn>
							</v-col>
						</v-row>
					</div>
				</div>
			</template>
			
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import baseUrl from '@/common/baseurl.js';
import hd from '@/components/modules/hd.vue';
import gr from '@/components/modules/gr.vue';
import f from '@/components/modules/f.vue';
import ql from '@/components/modules/ql.vue';
export default {
	components: { hd,gr,f,ql },
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			formRules,
			isLoad: true,
			isErr: false,
			ywdy: null,
			hdjdydm: '',
			ywxh: '',
			ywbh: '',
			modulesData: {},
			showData: null,
			gyqkOpts: [],
			zjlbData: [],
			htyl:null
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		//必须得登录
		if (!this.$bit.storage.getItem('isToken')) {
			this.$confirm('你还没有登陆,请先登录!', [{ text: '知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			return false;
		} else {
			if (this.$route.query.ywbh && this.$route.query.ywxh) {
				let validatecode = await this.$bit.session.getItem('validatecode');
				if (validatecode != 'NoRefresh'||grInfo.zjhm != this.grInfo.zjhm || this.ywbh + '' != this.$route.query.ywbh + '' || this.ywxh + '' != this.$route.query.ywxh + '') {
					this.grInfo = grInfo;
					this.init();
				}
			} else {
				this.$confirm('参数错误!', [{ text: '知道了',onPress:()=>{this.$bit.router.replace('/index')}}]);
			}
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (to.path.indexOf('/ctt/ht')!=-1||to.path.indexOf('/pdf-view')!=-1) {
			await this.$bit.session.setItem('validatecode','NoRefresh');
		}else{
			await this.$bit.session.removeItem('validatecode');
			if(this.$refs.form){
				this.$refs.form.resetValidation();
			}
		}
		next();
	},
	methods: {
		//初始化
		async init() {
			this.ywbh = this.$route.query.ywbh;
			this.ywxh = this.$route.query.ywxh;
			this.hd = {};
			this.modulesData = {};
			this.zjlbData = {};
			this.gyqkOpts = [];
			this.isLoad = true;
			this.isErr = false;
			await this.getDetailDataFn();
		},
		//根据ywbh获取详情
		async getDetailDataFn() {
			await this.$loading.show();
			await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				await this.queryhtpageFn();
				await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res1 => {
						this.ywxh = res1.ywxh;
						this.ywbh = res1.ywbh;
						let moduleConfig =  this.$bit.moduleConfig(this.ywdy.hddy,res1)
						this.showData = moduleConfig.returnShowData;
						this.modulesData = moduleConfig.returnModuleData;
						this.modulesData.jd_ql.syq.cjjg = this.modulesData.hd.cjjg;
						console.log('模块展示:', this.showData);
						console.log('数据:', this.modulesData);
						//添加将登
						this.setGrToJdFn();
						//共有情况 设置
						this.setGyqkOptsFn();
						
						//获取资料
						await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
								this.zjlbData = res.total;
								this.isLoad = false;
								this.isErr = false;
								console.log('数据:', this.modulesData);
								await this.$loading.hide();
							}).catch(async err => {});
					}).catch(async err => {
						this.isLoad = false;
						this.isErr = true;
						await this.$loading.hide();
					});
				
			});
		},
		//将当前人添加到将登人
		setGrToJdFn(){
			if(this.modulesData.jd_gr.length>0){
				let isExist = false;
				this.modulesData.jd_gr.forEach(val=>{
					if(val.zjhm == this.grInfo.zjhm){
						isExist = true;
					}
				});
				if(!isExist){
					this.modulesData.jd_gr.push({
						grlb:this.ywdy.hddy.hdczqllb=='所有权抵押权'?'所有权':this.ywdy.hddy.hdczqllb,
						grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
						zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
						zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
						lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
						hj:this.grInfo.dwinfo?this.grInfo.dwinfo.hj:this.grInfo.hj,
						wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
						dz:this.grInfo.dwinfo?this.grInfo.dwinfo.dz:this.grInfo.dz,
						mz:this.grInfo.dwinfo?this.grInfo.dwinfo.mz:this.grInfo.mz,
						gj:this.grInfo.dwinfo?this.grInfo.dwinfo.gj:this.grInfo.gj,
						sshy:this.grInfo.dwinfo?this.grInfo.dwinfo.sshy:this.grInfo.sshy,
						fzjg:this.grInfo.dwinfo?this.grInfo.dwinfo.fzjg:this.grInfo.fzjg,
						sfyx:'1'
					});
				}
			}else{
				this.modulesData.jd_gr.push({
					grlb:this.ywdy.hddy.hdczqllb=='所有权抵押权'?'所有权':this.ywdy.hddy.hdczqllb,
					grqch:this.grInfo.dwinfo?this.grInfo.dwinfo.dwqch:this.grInfo.grqch,
					zjlb:this.grInfo.dwinfo?this.grInfo.dwinfo.zjlb:this.grInfo.zjlb,
					zjhm:this.grInfo.dwinfo?this.grInfo.dwinfo.zjhm:this.grInfo.zjhm,
					lxdh:this.grInfo.dwinfo?this.grInfo.dwinfo.lxdh:this.grInfo.lxdh,
					hj:this.grInfo.dwinfo?this.grInfo.dwinfo.hj:this.grInfo.hj,
					wxno:this.grInfo.dwinfo?this.grInfo.dwinfo.wxno:this.grInfo.wxno,
					dz:this.grInfo.dwinfo?this.grInfo.dwinfo.dz:this.grInfo.dz,
					mz:this.grInfo.dwinfo?this.grInfo.dwinfo.mz:this.grInfo.mz,
					gj:this.grInfo.dwinfo?this.grInfo.dwinfo.gj:this.grInfo.gj,
					sshy:this.grInfo.dwinfo?this.grInfo.dwinfo.sshy:this.grInfo.sshy,
					fzjg:this.grInfo.dwinfo?this.grInfo.dwinfo.fzjg:this.grInfo.fzjg,
					sfyx:'1'
				});
			}
		},
		//当前登录人是否为将登
		async isJDFn(){
			let isJD = false;
			if(this.modulesData.jd_gr.length>0){
				this.modulesData.jd_gr.forEach(val=>{
					if(val.zjhm == this.grInfo.zjhm){
						isJD = true;
					}
				})
			}
			if(!isJD){
				console.log(123)
				await this.$loading.hide();
				await this.$bit.router.replace('/index');
			}
		},
		//共有情况 设置
		setGyqkOptsFn() {
			//共有情况 gyqkOpts
			if(this.modulesData.jd_gr.length==0){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				this.modulesData.jd_ql.syq.gyqk='';
			}else if(this.modulesData.jd_gr.length==1){
				this.gyqkOpts = [{text:'单独所有',value:'单独所有'},{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				this.modulesData.jd_ql.syq.gyqk='单独所有';
			}else if(this.modulesData.jd_gr.length>1){
				this.gyqkOpts =  [{text:'共同共有',value:'共同共有'},{text:'按份共有',value:'按份共有'}];
				if(this.modulesData.jd_ql.syq.gyqk=='单独所有'){
					this.modulesData.jd_ql.syq.gyqk = '共同共有';
				}
			}
		},
		//根据ywbh获取合同
		async queryhtpageFn(){
			let dqwqlb = '';
			if(this.ywdy.hddy.hdczqllb=='所有权抵押权'){
				dqwqlb = '所有权';
			}else{
				dqwqlb = this.ywdy.hddy.hdczqllb;
			}
			await this.$api.queryhtpage({ ywbh: `${this.ywbh}`,dqwqlb}).then(async res=>{
				this.htyl = res.htyl.length>0?res.htyl:null
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//预览合同
		goContractFn(ht){
			this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(baseUrl.baseUrl + ht.lj)});
		},
		//保存业务
		async saveFn() {
			await document.activeElement.blur();
			if (this.$refs.form.validate()) {
				await this.$loading.show();
				//组装数据
				this.modulesData.ywxh = this.ywxh;
				this.modulesData.ywbh = this.ywbh;
				await this.$api.saveData(this.modulesData).then(async res => {
						this.ywbh = res;
						await this.$loading.hide();
						this.$message.success('保存成功');
						this.$bit.router.replace('/index');
					}).catch(async err => {});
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
</style>
