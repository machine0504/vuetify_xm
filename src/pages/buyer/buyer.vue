<template>
    <div class="page-seller pa-3" v-if="!isload">
		<v-form ref="form" lazy-validation>
		<!-- 房屋信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="房屋信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="house-div mb-3">
					<v-card>
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<bit-input disabled auto-grow :value="' 地址: '+house.zl+'; 面积: '+house.jzmj+'㎡'"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 卖方信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="卖方信息"></bit-title>
			</div>
			<div class="seller-content">
				<div class="person-div mb-3" v-for="(yd,index) in yideng" :key="index">
					<v-card class="pt-2">
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="姓名/身份证号" :value="yd.grqch+' :  '+yd.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="手机" :value="yd.lxdh"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 合同信息 已填写 -->
		<template>
			<div class="bit-title">
				<bit-title title="合同信息(已填写)"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="成交金额" :value="bussinfo.cjjg+''" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="bussinfo.sfxydk=='是'">
									<bit-input disabled label="首付款" :value="bussinfo.ht_dk_sfk+''" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="收款方姓名" :value="bussinfo.sk_skryhzh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="收款方银行卡号" :value="bussinfo.sk_skryhzh+''"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="收款方银行开户行" auto-grow :value="bussinfo.sk_skrkhh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="资金监管金额" :value="bussinfo.ht_zjjg_jgje+''" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="资金监管银行名称" :value="bussinfo.sk_skryhzh"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 业务信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="业务信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="业务编号" :value="ywbh+''"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<template v-if="jiangdeng.length==1">
										<bit-select label="共有方式" v-model="bussinfo.gyqk" :items="gyqkOptions1"></bit-select>
									</template>
									<template v-if="jiangdeng.length>1">
										<bit-select label="共有方式" v-model="bussinfo.gyqk" :items="gyqkOptions2"></bit-select>
									</template>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="领证方式" v-model="bussinfo.lzfs" :items="lzfsOptions"></bit-select>
								</v-col>
								<template v-if="bussinfo.lzfs=='EMS快递'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="收件人姓名" v-model="kdxx.grqch" :items="fkfOptions"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="收件人手机" v-model="kdxx.yddhhm" :rules="formRules.mobileRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="收件人地址" v-model="kdxx.lxxxdz" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</template>
								<template v-if="bussinfo.lzfs=='自行领取'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="自行领取地址" value="铜陵市政务服务中心办事大厅一体化窗口"></bit-input>
									</v-col>
								</template>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 买方信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="买方信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="person-div mb-3" v-for="(jd,index) in jiangdeng" :key="index">
					<v-card class="pt-2">
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="姓名/身份证号" :value="jd.grqch+' :  '+jd.zjhm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input v-if="jd.zjhm==grInfo.zjhm" label="手机" v-model="jd.lxdh" :rules="formRules.mobileRules"></bit-input>
									<bit-input v-if="jd.zjhm!=grInfo.zjhm" disabled label="手机" v-model="jd.lxdh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input v-if="jd.zjhm==grInfo.zjhm" auto-grow label="地址" v-model="jd.dz" :rules="formRules.NOEmpty"></bit-input>
									<bit-input v-if="jd.zjhm!=grInfo.zjhm" disabled auto-grow label="地址" v-model="jd.dz"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 家庭成员 -->
		<template>
			<div class="bit-title">
				<bit-title title="配偶及未满18周岁子女信息">
					<template slot="btn">
						<v-btn fab dark color="indigo" style="width: 32px;height: 32px;" @click="addJtcyFn">
							<v-icon dark>mdi-plus</v-icon>
						</v-btn>
					</template>
				</bit-title>
				<bit-tip tip="据税务要求,不动产交易需统计买卖双方的配偶及未满18周岁子女信息。请如实填写！"></bit-tip>
			</div>
			<div class="buyer-content">
				<div class="person-div mb-3" v-for="(jt,index) in jtcy" :key="index">
					<v-card class="pt-2">
						<div class="btn mb-1 px-2" style="display: flex;justify-content: flex-end;align-items: center;"><v-btn fab dark color="pink" style="width: 32px;height: 32px;" @click="delJtcyFn(jt)"><v-icon dark>mdi-minus</v-icon></v-btn></div>
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="关系" v-model="jt.grlb" :items="[{value:'配偶',text:'配偶'},{value:'未成年子女',text:'未成年子女'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="姓名" v-model="jt.grqch" :rules="formRules.nameRules"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="身份证号" v-model="jt.zjhm" :rules="formRules.IDRules"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 合同信息 买方填写-->
		<template>
			<div class="bit-title">
				<bit-title title="合同信息(买方填写)"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="付款方姓名" v-model="bussinfo.fk_fkr" :items="fkfOptions"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="付款方银行卡号" v-model="bussinfo.fk_fkryhzh" :rules="formRules.bankRules"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="付款方银行开户行" v-model="bussinfo.fk_fkrkhh" :rules="formRules.NOEmpty"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select v-if="ywmc.indexOf('含抵押') != -1" label="付款方式" v-model="bussinfo.fkfs" :items="fkfsOptions2"></bit-select>
									<bit-select v-if="ywmc.indexOf('含抵押') == -1" label="付款方式" v-model="bussinfo.fkfs" :items="fkfsOptions1"></bit-select>
								</v-col>
								<!-- 贷款方式付款 -->
								<template v-if="bussinfo.fkfs=='贷款方式付款'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="贷款金额(总)" v-model="bussinfo.ht_dk_dkje" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="公积金贷款金额" v-model="bussinfo.ht_dk_dkje_gjjdk" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="商业贷款金额" v-model="bussinfo.ht_dk_dkje_sydk" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
								</template>
								<!-- 一次性付款 -->
								<template v-if="bussinfo.fkfs=='一次性付款'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款时间" v-model="bussinfo.ht_ycxfk_fksj" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</template>
								<!-- 分期付款 -->
								<template v-if="bussinfo.fkfs=='分期付款'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款时间(第1期)" v-model="bussinfo.ht_fqfk_fksj1" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款金额(第1期)" v-model="bussinfo.ht_fqfk_fkje1" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款时间(第2期)" v-model="bussinfo.ht_fqfk_fksj2" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款金额(第2期)" v-model="bussinfo.ht_fqfk_fkje2" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款时间(第3期)" v-model="bussinfo.ht_fqfk_fksj3" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="合同约定付款金额(第3期)" v-model="bussinfo.ht_fqfk_fkje3" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其余付款(描述)" v-model="bussinfo.ht_fqfk_qt" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</template>
								<!-- 其他方式 -->
								<template v-if="bussinfo.fkfs=='其他方式'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他付款方式(描述)" v-model="bussinfo.ht_fkfs_qtfs" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
								</template>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 水、电、气、有线电视 过户 -->
		<template>
			<div class="bit-title">
				<bit-title title="水、电、气、有线电视联动过户"></bit-title>
				<bit-tip tip="线上过户时需填写,如果不需要线上过户请勿填写！"></bit-tip>
			</div>
			<div class="seller-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<template v-if="ldgh.shh&&ldgh.shh!=''">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="自来水用户号" :value="ldgh.shh"></bit-input>
									</v-col>
								</template>
								<template v-if="ldgh.dhh&&ldgh.dhh!=''">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="供电用户号" :value="ldgh.dhh"></bit-input>
									</v-col>
								</template>
								<template v-if="ldgh.qhh&&ldgh.qhh!=''">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="燃气用户号" :value="ldgh.qhh"></bit-input>
									</v-col>
								</template>
								<template v-if="ldgh.yxdshh&&ldgh.yxdshh!=''">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="有线电视用户号" :value="ldgh.yxdshh"></bit-input>
									</v-col>
								</template>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 上传资料 -->
		<template>
			<div class="bit-title">
				<bit-title title="上传资料"></bit-title>
				<bit-tip tip="温馨提示: 因资料数据需从证件库拉取,请耐心等待!在提交登记交易管理部门审核前,申请人可在详情页面补传或更改相关资料!"></bit-tip>
			</div>
		</template>
		<!-- 按钮 -->
		<template>
			<div class="btn-div">
				<v-row justify="center">
					<v-col cols="12" sm="8" md="4" lg="2">
						<v-btn x-large block color="primary"  @click="saveFn">已确认,保存</v-btn>
					</v-col>
				</v-row>
			</div>
		</template>
		</v-form>
	</div>
</template>
<script>
import {formRules} from '@/common/validate-rules.js';
export default {
	name:'buyer',
	components:{},
	data(){
	    return{
			grInfo:{},
			paramId:'',
			paramData:null,
			formRules,
			isload:true,
			ywxh:'',
			ywbh:'',
			ywmc:'',
			c:null,
			zh:null,
			zd:null,
			house:null,
			yideng:null,
			jiangdeng:null,
			bussinfo:null,
			ldgh:{},
			fkfOptions:[],
			gyqkOptions1:[{value:'单独所有',text:'单独所有'}],
			gyqkOptions2:[{value:'共同共有',text:'共同共有'},{value:'按份共有',text:'按份共有'}],
			lzfsOptions:[{value:'EMS快递',text:'EMS快递'},{value:'自行领取',text:'自行领取'}],
			fkfsOptions1:[{value:'一次性付款',text:'一次性付款'},{value:'分期付款',text:'分期付款'},{value:'其他方式',text:'其他方式'}],
			fkfsOptions2:[{value:'贷款方式付款',text:'贷款方式付款'}],
			kdxx:{
				grqch:'',
				yddhhm:'',
				lxxxdz:''
			},
			jtcy:[
				{
					grlb: '配偶',
					grqch: '',
					zjlb: '居民身份证',
					zjhm: '',
					sfyx: '1'
				}
			]
	    }
	},
	async mounted() {
		await this.getGrInfoFn();
		await this.getBusinessDataFn();
	},
	methods:{
		//根据code获取信息
		async getBusinessDataFn(){
			let code = localStorage.getItem('cscode');
			if(!code){
				this.$message.show('code不存在');
				return false
			}
			await this.$loading.show();
			await this.$api.validateQRCode({code:code}).then(async res=>{
				this.ywxh = res.ywxh,
				this.ywbh = res.ywbh,
				this.ywmc = res.ywmc,
				this.house = res.house;
				this.yideng = res.yideng;
				this.jiangdeng = res.jiangdeng;
				this.bussinfo = res.bussinfo;
				this.ldgh = res.ldgh;
				if(res.kdxx&&res.kdxx.length>0){this.kdxx = res.kdxx[0];}
				this.c = res.c;
				this.zh = res.zh;
				this.zd = res.zd;
				let jdIsExist = false;
				//将登默认填入当前登录人
				this.jiangdeng.forEach(val=>{
					if(val.zjhm == this.grInfo.zjhm){
						jdIsExist = true;
						this.jtcy = val.jtcy;
					}
				});
				if(!jdIsExist){
					this.jiangdeng.push({
						grqch:this.grInfo.grqch,
						zjlb:'居民身份证',
						zjhm:this.grInfo.zjhm,
						lxdh:this.grInfo.lxdh,
					})
				}
				await this.fkfOptionsFn();
				this.jtcy.forEach(val=>{
					this.$set(val,'sfyx','1');
				})
				this.isload = false;
				await this.$loading.hide();
				//快递信息默认值
				let time = setTimeout(()=>{
					if(!this.kdxx.grqch||!this.kdxx.yddhhm){
						this.kdxx.grqch = this.grInfo.grqch;
						this.kdxx.yddhhm = this.grInfo.lxdh;
					}
					console.log(this.kdxx)
				},0)
			})
		},
		//获取个人信息
		async getGrInfoFn(){
			this.$api.getGrInfo().then(res=>{
				this.grInfo.grqch = res.userinfo.grqch;
				this.grInfo.zjlb = '居民身份证';
				this.grInfo.zjhm = res.userinfo.zjhm;
				this.grInfo.lxdh = res.userinfo.lxdh;
				this.grInfo.dz = res.userinfo.dz;
			}).catch(async err=>{
				// this.$message.error('个人信息获取失败,正在重新获取!');
				// await this.getGrInfoFn();
			})
		},
		//付款方 收件人 选项
		fkfOptionsFn(){
			this.jiangdeng.forEach(val=>{
				let lsObj = {
					value:val.grqch,
					text:val.grqch
				};
				this.fkfOptions.push(lsObj);
			})
		},
		//添加家庭成员
		addJtcyFn(){
			let canAdd = true;
			if(this.jtcy.length>0){
				this.jtcy.forEach(val=>{
					if(+val.sfyx==1){
						if(val.grqch==''||val.zjhm==''){
							canAdd = false;
						}
					}
				})
			}
			if(canAdd){
				this.jtcy.push({
					grlb: '未成年子女',
					grqch: '',
					zjlb: '居民身份证',
					zjhm: '',
					sfyx: '1'
				})
				this.$forceUpdate()
			}else{
				this.$message.error('请先完善已添加家庭成员信息!');
			}
		},
		//删除家庭成员
		async delJtcyFn(jt){
			await this.$loading.show();
			jt.sfyx='0';
			let lsArr = [];
			this.jtcy.forEach(val=>{
				if(+val.sfyx==1){
					lsArr.push(Object.assign({},val));
				}
			})
			this.jtcy = [];
			let timer = setTimeout(()=>{
				this.jtcy = [...lsArr];
				clearTimeout(timer);
				this.$forceUpdate();
				let timer1 = setTimeout(()=>{
					this.$loading.hide();
				},250)
			},50)
		},
		//保存
		async saveFn(){
			await document.activeElement.blur();
			if(this.$refs.form.validate()){
				await this.$loading.show();
				let postData = {};
				//处理家庭成员
				this.jiangdeng.forEach(val=>{
					if(val.zjhm==this.grInfo.zjhm){
						val.jtcy = this.jtcy;
					}
				});
				//业务编号
				postData['ywbh'] = this.ywbh;
				//业务序号
				postData['ywxh'] = this.ywxh;
				//房屋信息
				postData['house'] = this.house;
				//已登
				postData['yideng'] = this.yideng;
				//将登
				postData['jiangdeng'] = this.jiangdeng;
				//交易信息
				postData['bussinfo'] = this.bussinfo;
				//联动过户
				postData['ldgh'] = this.ldgh;
				//抵押权人组装
				if(this.ywmc.indexOf('含抵押') != -1){
					postData['dyqr'] = {
						grqch:this.bussinfo.ht_zjjg_khyh,
						grlb:'企业',
						zjlb:'营业执照',
						zjhm:'-1'
					}
				}
				//快递信息
				if(this.bussinfo.lzfs=='EMS快递'){
					postData['kdxx'] = this.kdxx;
				}
				//层 宗地 幢
				postData['c'] = this.c;
				postData['zd'] = this.zd;
				postData['zh'] = this.zh;
				console.log('提交的数据:', postData);
				await this.$api.buyerSubmit(postData).then(async res=>{
					console.log(res)
					await this.$loading.hide()
				})
			}else{
				setTimeout(()=>{
					let el = document.querySelector('.bit-input-com.error--text');
					let h = window.screen.availHeight
					let scrollTop1 = el.parentElement.parentElement.parentElement.parentElement.parentElement.offsetTop;
					let scrollTop2 = el.parentElement.parentElement.offsetTop;
					window.scrollTo(0,scrollTop1+scrollTop2 - Math.ceil(h/5))
				},0)
			}
		}
	}	
	
	
}
</script>
<style lang="scss" scoped>
    
</style>
