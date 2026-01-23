<template>
	<!-- 资金监管 -->
	<div class="modules-div" v-if="show">
		
		<v-form ref="form_zjjg" lazy-validation>
			<div class="bit-title">
				<bit-title v-if="!notitle" :title="title"></bit-title>
				<!-- <span  class="tip-span" style="color:#B71C1C">主动放弃资金监管,产生的资金纠纷,需要自行承担。为了您的资金安全,请进行资金监管。</span> -->
			</div>
			<!-- <v-btn v-if="zjjgxz && (data.zjjg && data.zjjg.zjjgywbh) &&versionType.indexOf('重庆')<0" style="margin-top: 4%;float: right;position: relative;left: 0%;" @click="printHt" fixed  bottom right dark  color="green">
				监管协议预览
			</v-btn> -->
			<v-btn v-if="(versionType.indexOf('北海')>=0 || versionType.indexOf('邢台')>=0) && zjjgxz && sfAppearZjjgxy" style="margin-top: 4%;float: right;position: relative;left: 0.2%;" @click="printJkgzd" fixed  bottom right dark  color="green">
				缴款告知单
			</v-btn>
			<v-btn v-if="zjjgxz && sfAppearZjjgxy" style="margin-top: 4%;float: right;position: relative;left: 0%;" @click="printHt" fixed  bottom right dark  color="green">
				监管协议预览
			</v-btn>
			<div style="margin-left:13px;color:#ff5252;font-weight:bold">是否自愿接受资金监管</div>
			<v-radio-group v-model="firstval" @change="selectType(firstval)" :disabled="!canEdit('select')" dense style="margin-left:26px">
				<v-radio :value="item.value" v-for="(item,i) in zyzjjg" :key="i" color="red">
					<template v-slot:label>
						<div><strong class="error--text">{{item.text}}</strong></div>
					</template>
				</v-radio>
			</v-radio-group>
			<template v-if="zjjgxz">
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-1 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<template>
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										 <v-autocomplete
										    class="autocomplete"
											:items="csdm"
											itemText="dicvalue"
											itemValue="dickey"
											dense
											chips
											clearable
											no-data-text='搜索不到相关数据'
											label="开户行所在地:" 
											placeholder="请输入关键字查找"
											:disabled='!canEdit'
											:rules="required?formRules.NOEmpty:[]"
											v-model="dq"
										></v-autocomplete>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input
												:disabled="!canEdit()"
												:required="required"
												auto-grow 
												label="总行名称" 
												v-model="zhmc"
												:rules="required?formRules.NOEmpty:[]"
												@blur="bankFn"
											></bit-input>
									</v-col> -->
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											label="监管银行" 
											v-model="data.zjjg.jgxx.dwxh"
											:items="jgyhData"
											itemText="dwqch"
											itemValue="dwxh"
											:rules="required?formRules.NOEmpty:[]"
											:noDefault='true'
											@change="yhChange"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<template v-if="isStaff==='是'&&$bitconfig.showWY()">
											<bit-input-2
												:disabled="!canEdit('jgje')"
												:required="required"
												auto-grow 
												uppercase
												label="监管金额" 
												suffix="万元"
												v-model="data.zjjg.jgxx.cjjg"
												:rules="required?formRules.moneyRules:[]"
												@blur="jgpd"
											></bit-input-2>
										</template>
										<template v-else>
											<bit-input
												:disabled="!canEdit('jgje')"
												:required="required"
												auto-grow 
												uppercase
												label="监管金额" 
												suffix="元"
												v-model="data.zjjg.jgxx.cjjg"
												:rules="required?formRules.moneyRules:[]"
												@blur="jgpd"
											></bit-input>
										</template>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="监管子账号户名" 
											v-model="data.zjjg.jgzhmc"
											auto-grow
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="监管子账号" 
											v-model="data.zjjg.jgzzh"
											auto-grow
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="监管子账号余额" 
											v-model="data.zjjg.zzhye"
											auto-grow 
											uppercase
											suffix="元"
										></bit-input>
									</v-col>
									<v-col v-if="versionType.indexOf('邢台')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="true"
											label="利息金额" 
											v-model="data.zjjg.lxje"
											auto-grow 
											uppercase
											suffix="元"
										></bit-input>
									</v-col>
								</template>
								<v-col v-if="versionType.indexOf('北海')>=0&&lb.indexOf('测试')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input  disabled label="自有资金"  v-model="zyzj" ></bit-input>
								</v-col>
								<!-- 莫可衡20220429-005 -->
								<template v-if="yd_gr_data.length>0&&(confirm.isYD=='是'||confirm.isStaff=='是'||confirm.isJJr=='是'||gzry||showInfo)">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!canEdit()"
											:required="required"
											label="出卖人开户名称" 
											v-model="data.zjjg.ydzhxx.grqch"
											:items="yd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="required?formRules.maxLength(20):[]"
											noDefault
											@change="ydChange"
										></bit-select>
									</v-col>
									<!-- 邢台去除联行号选择 -->
									<v-col v-if="versionType.indexOf('北海')<0" class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											label="出卖人开户银行"  
											v-model="data.zjjg.ydzhxx.khyh"
											:rules="required?formRules.maxLength(50):[]"
											:append-icon="($bit.deviceType=='PC'&&grInfo.dqdwlb.indexOf('资规') == -1&&grInfo.dqdwlb.indexOf('住建') == -1)?'':'mdi-camera'"
											@click:append="ydBank"
											:hint="'此结算账户用于卖方在资金监管业务正常完结时收取监管资金'"
										></bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											v-if="versionType.indexOf('北海')<0"
											label="出卖人银行账号"  
											v-model="data.zjjg.ydzhxx.yhzh"
											:rules="required?formRules.maxLength(20):[]"
										></bit-input>
										<bit-input 
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											v-if="versionType.indexOf('北海')>=0"
											label="出卖人银行账号"  
											v-model="data.zjjg.ydzhxx.yhzh"
											:rules="sellerRulers"
											@input="changeng('seller')"
											:loading='!loading_seller'
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" v-if="versionType.indexOf('北海')>=0" @click="showbankdialogFn('seller')" cols="12" sm="12" md="6" lg="4">
										<bit-input
											:disabled="!canEdit()"
											:required="required"
											auto-grow 
											readonly
											label="出卖人开户银行"  
											v-model="data.zjjg.ydzhxx.khyh"
											:rules="sellerRulers"
											:loading='!loading_seller'
											@click:append="ydBank"
											:hint="'此结算账户用于卖方在资金监管业务正常完结时收取监管资金'"
										></bit-input>
									</v-col>
                                    <v-col class="pa-0 px-2" v-if="false&&versionType.indexOf('邢台')>=0"  cols="12" sm="12" md="6" lg="4">
										<bit-input
											:required="required"
											auto-grow 
											:disabled="!canEdit()"
											label="出卖人开户银行联行号"  
											v-model="data.hd.clfzjjgYhkhYdLianHangHao"
										></bit-input>
									</v-col>
								</template>
								<template v-if="jd_gr_data.length>0&&(confirm.isJD=='是'||confirm.isStaff=='是'||confirm.isJJr=='是'||gzry||showInfo)">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											label="买受人开户名称"
											v-model="data.zjjg.jdzhxx.grqch"
											:items="jd_gr_data"
											itemText="grqch"
											itemValue="grqch"
											:rules="required?formRules.maxLength(20):[]"
											noDefault
											@change="jdChange"
										></bit-select>
									</v-col>
									<v-col  v-if="versionType.indexOf('北海')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											auto-grow 
											label="买受人开户银行"
											v-model="data.zjjg.jdzhxx.khyh"
											:rules="required?formRules.maxLength(50):[]"
											:append-icon="($bit.deviceType=='PC'&&grInfo.dqdwlb.indexOf('资规') == -1&&grInfo.dqdwlb.indexOf('住建') == -1)?'':'mdi-camera'"
											@click:append="jdBank"
											:hint="'此结算账户用于买方向监管账户划付监管资金,以及监管中止或撤销时接收回退的监管资金'"
										>
										</bit-input>
									</v-col>
									
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
										    v-if="versionType.indexOf('北海')<0"
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											auto-grow 
											label="买受人银行账号"
											v-model="data.zjjg.jdzhxx.yhzh"
											:rules="required?formRules.maxLength(20):[]"
										></bit-input>
										<bit-input 
											:disabled="!(canEditJD()||canEdit())"
											v-if="versionType.indexOf('北海')>=0"
											:required="required"
											auto-grow 
											label="买受人银行账号"
											v-model="data.zjjg.jdzhxx.yhzh"
											:rules="buyersRulers"
											@input="changeng('buy')"
											:loading='!loding_Buyers'
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" v-if="versionType.indexOf('北海')>=0" @click="showbankdialogFn('buy')" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											:disabled="!(canEditJD()||canEdit())"
											:required="required"
											auto-grow 
											readonly
											label="买受人开户银行"
											v-model="data.zjjg.jdzhxx.khyh"
											:rules="buyersRulers"
											:loading='!loding_Buyers'
											@click:append="jdBank"
											:hint="'此结算账户用于买方向监管账户划付监管资金,以及监管中止或撤销时接收回退的监管资金'"
										>
										</bit-input>
									</v-col>
									<v-col class="pa-0 px-2" v-if="false&&versionType.indexOf('邢台')>=0"  cols="12" sm="12" md="6" lg="4">
										<bit-input
										    :disabled="!(canEditJD()||canEdit())"
											:required="required"
											auto-grow 
											label="买受人开户银行联行号"  
											v-model="data.hd.clfzjjgYhkhJdLianHangHao"
										></bit-input>
									</v-col>
								</template>	
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
			<template v-if="!zjjgxz && (versionType.indexOf('连云港')!=-1 || versionType.indexOf('邢台')!=-1 || versionType.indexOf('北海')!=-1)">
				<div class="modules-content">
					<template v-if="htlj.indexOf('editContractCol') != -1">
						<htcol :isComponent="true" :urlStr="htlj" ></htcol>
					</template>
					<template v-else-if="htlj.indexOf('editContract') != -1">
						<htwh :isComponent="true" :urlStr="htlj" ></htwh>
					</template>
					<template v-else>
						<htyl :isComponent="true" :urlStr="htlj"></htyl>
					</template>
				</div>
			</template>
		</v-form>
		  <v-row justify="center">
    <v-dialog
      v-model="dialog"
      width="600px"
	  persistent
    >
      <v-card>
        <v-card-title>
          <span class="text-h5">放弃资金监管-风险提示</span>
        </v-card-title>
        <v-card-text>
          <p style="text-indent:28px">房屋交易、资金监管的常规程序是：买方将足额交易资金存入监管账户→交易双方办理过户登记→转移登记完成→交易保证机构向卖方划付房款。</p>
		  <p style="text-indent:28px">若交易双方不按照常规程序进行过户交易和资金划付，将自行承担以下风险责任：</p>
		  <p style="text-indent:28px">（一）先过户再存入交易资金：若交易双方先办理产权过户再存入交易资金，有可能导致卖方无法收取房款；所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p style="text-indent:28px">（二）买方办理贷款：买方办理贷款的，需办妥产权过户及抵押登记后银行方可发放贷款。卖方自愿先行办理过户，由买方办理贷款抵押手续，若买方不办理贷款或贷款因故无法办理，导致卖方无法收取尾款，由此产生的责任或风险由交易双方自行承担。</p>
		  <p style="text-indent:28px">（三）买方自行付款给卖方再办理过户：买方自行支付房款给卖方后再办理过户，如果特殊原因导致过户无法完成，所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p style="text-indent:28px">（四）签订“阴阳合同”：交易双方若以签订“阴阳合同”的方式，将与实际成交价不符的买卖合同进行网签备案登记，卖方或买方可能会以备案登记的合同价格作为交易价格主张权利，因此可能导致卖方无法收取实际成交价的售房尾款、或卖方要求买方支付高于实际成交价的房款。由此所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p v-if="versionType.indexOf('连云港')!=-1 || versionType.indexOf('邢台')!=-1" style="text-indent:28px;color: red;">（五）为了您的资金安全，请进行资金监管。主动放弃资金监管，产生的资金纠纷，需要自行承担，并且按要求填写交易资金免监管承诺书。</p>
		</v-card-text>
		<div class="wrap_btn">
			<template v-if="!zjtg_jd_agree">
				<div class="wrap_refuse">
					<template v-if="time>0">
						<v-btn
							color="error"
							@click="btnRefuse"
							disabled
						>
							我已知晓同意{{time}}s
						</v-btn>
					</template>
					<template v-else>
						<v-btn
							color="error"
							@click="btnRefuse"
							dark
						>
							我已知晓同意
						</v-btn>
					</template>
				</div>
				<div class="wrap_agree">
					<v-btn
						color="success"
						@click="btnAgree"
						dark
					>
						选择资金监管
					</v-btn>
				</div>
			</template>
			<template v-else>
				<div class="wrap_refuse">
					<v-btn
						color="success"
						@click="btnRefuseJD"
						dark
					>
						我已知晓
					</v-btn>
				</div>
			</template>
		</div>
      </v-card>
    </v-dialog>
  </v-row>
   <bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect> 
</div>
</template>
<script>
/*eslint-disable*/
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import { formRules ,checkIdNumberValid} from '@/common/validate-rules.js';
import { http_no_response } from '@/common/http';
import { nameExit } from '@/pages/apply/name';
 import bankselect from '../../pages/cq_clf/components/bankselect.vue'

export default {
	name: 'zjjg',
	props: {
		config: {
			type: Object,
			default: () => {
				return {};
			}
		},
		configName:{
			type: Object,
			default: () => {
				return {};
			}
		},
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		htwh: {
		  type: Array,
		  default: () => {
		    return [];
		  },
		},
		htyl: {
		  type: Array,
		  default: () => {
		    return [];
		  },
		},
		confirm: {
			type: Object,
			default: () => {
				return {};
			}
		},
		title: {
			type: String,
			default: ''
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		},
		notitle: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		},
		forceNoChange:{
			type: Boolean,
			default: false
		},
		showInfo:{
			type: Boolean,
			default: false
		},
	},
	components: {htcol,htwh,htyl,bankselect},
	data() {
		return {
			//北海资金监管默认要选择方式
			zjjgxz:true,
			//
			show:false,
			formRules,
			nameExit,
			sfAppearZjjgxy:false,
			jgyhData:[],
			yd_gr_data:[],
			jd_gr_data:[],
			required:true,
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy),
			// 9.26
			zyzjjg:[{ text: '自愿接受资金监管', value: '自愿接受资金监管' }, { text: '自愿放弃资金监管', value: '自愿放弃资金监管' }],
			firstval:'',
			htlj:'',
			//工作人员可以查看 买卖双方信息
			gzry:false,
			dialog:false,
			time:5,
			zjtg_jd_agree:false,//买方查看资金监管提示
			origin_data_zjjg:null,
			externalDevices:null,
			cordova:true,
			versionType: window.baseConfig.versionType,  
			grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
			csdm:JSON.parse(localStorage.getItem('tempSelectList')).csdm,
			dq:'',
			zhmc:'',

			showbankdialog:false,
			buyOrSeller:'',
			titleString:'',

			loading_seller:true,
			selle_ruler:true,
			Buyers_ruler:true,
			loding_Buyers:true,
			sellerRulers:[
				v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',v=>this.selle_ruler||'请输入正确的银行卡号和对应的开卡银行名称',
				    v=>this.loading_seller||'正在校验中',
				],
			buyersRulers:[
				v => !!( v + '' ) || '不能为空',v => !!( v ) || '不能为空',v=>this.Buyers_ruler||'请输入正确的银行卡号和对应的开卡银行名称',
				    v=>this.loding_Buyers||'正在校验中',
				],
			sellerCheckJszh:true,
			buyCheckJszh:true,
			zjjgSelecte:false,

			zyzj:'',
			lb:window.baseConfig.lb,
		};
	},
	async created() {
		console.log(5455111,this.confirm)
		this.cordova = this.$app();
		if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}
		//深拷贝
		this.origin_data_zjjg=JSON.parse(JSON.stringify(this.data.zjjg))
		this.firstval=this.zyzjjg[0].value
		let dqdwlb=JSON.parse(localStorage.getItem('_userinfo')).dqdwlb
		if(dqdwlb.indexOf('住建')!=-1||dqdwlb.indexOf('资规')!=-1){
			this.gzry=true
		}

		try {
			this.zyzj = parseFloat(this.data.jd_ql.syq[0].cjjg ) - 	parseFloat(this.data.hd.dkje)
		} catch (error) {
			this.zyzj = ''
		}
		//20230818判断监管协议输出是否显示
		if(this.versionType.indexOf('北海')!=-1){
		    if(window.baseConfig.lb.indexOf('测试')!=-1&&this.data.zjjg&&this.data.zjjg.jgxx&&this.data.zjjg.jgxx.cjjg&&(this.data.zjjg.jgxx.cjjg == null||this.data.zjjg.jgxx.cjjg==undefined||this.data.zjjg.jgxx.cjjg=='')){
				try {
					this.data.zjjg.jgxx.cjjg = this.data.yd_ql.syq[0].cjjg
					this.$nextTick(()=>{
						this.$forceUpdate()
					})
				} catch (error) {
					
				}
			}
			this.sfAppearZjjgxy=true;
			try {
				this.data.zjr.forEach(item=>{
					if(item.dwlb.indexOf('经纪企业')>=0){
						this.zjjgSelecte = true
					}
				})
			} catch (error) {
				
			}
		}else{
			if(this.zjjgxz && (this.data.zjjg && this.data.zjjg.zjjgywbh) &&versionType.indexOf('重庆')<0){
				this.sfAppearZjjgxy=true;
			}else{
				this.sfAppearZjjgxy=false;
			}
		}
		if(this.data.zjjg.jgxx.cjjg){//判断用户是否已经填了监管信息 如若填了 则不展示下拉框选项 9.26 李祥 北海需求
			this.firstval='自愿接受资金监管'
		}else{
			//添加延安判断 
			if(!this.canEdit()&&this.versionType.indexOf('延安')<0){
				this.zjjgxz=false
				this.firstval='自愿放弃资金监管'
				this.dialog=true
				this.zjtg_jd_agree=true
			}
		}
		//接收父组件合同信息传参赋值
		if(this.htwh){
			for(let i = 0; this.htwh.length > i; i++){
				if(this.htwh[i].mc.indexOf('放弃资管')!=-1){
					this.htlj=this.htwh[i].lj;
				}
			}
		}
		if(this.htyl){
			for(let i = 0; this.htyl.length > i; i++){
				if(this.htyl[i].mc.indexOf('放弃资管')!=-1){
					this.htlj=this.htyl[i].lj;
				}
			}
		}
		await this.getDwListByDwlb();
		//await this.yhDataFn();
		await this.ydDataFn();
		await this.jdDataFn();
		console.log('资金监管可编辑:',this.canEdit(),this.canEditYD(),this.canEditJD())
	},
	watch:{
		'data.jd_gr':{
			deep: true,
			handler(nVal, oVal){
				this.jdDataFn()
			}
		},
		'data.zjr':{
			deep: true,
			handler(nVal, oVal){
				this.jdDataFn()
				this.ydDataFn()
			}
		},
		'data.yd_ql.syq':{
			deep: true,
			handler(nVal, oVal){
				try {
					if(window.baseConfig.lb.indexOf('测试')!=-1){
						this.data.zjjg.jgxx.cjjg = this.data.yd_ql.syq[0].cjjg
						this.$nextTick(()=>{
							this.$forceUpdate()
						})
					}
					
				} catch (error) {
					
				}
				
			}
		}
	},
	mounted() {},
	methods: {
		//北海银行卡号去掉空格
		changeng(str){
			if(str=='buy'){
				console.log('1111')
                let yhzh = this.data.zjjg.jdzhxx.yhzh.replace(/\s+/g,'')
				this.$nextTick(()=>{
					this.data.zjjg.jdzhxx.yhzh = yhzh
				})
			}else{
                let yhzh = this.data.zjjg.ydzhxx.yhzh.replace(/\s+/g,'')
				this.$nextTick(()=>{
					this.data.zjjg.ydzhxx.yhzh = yhzh
				})
			}
		},
		//接受开户银行的信息
		khyhFn(obj){
			console.log(this.buyOrSeller)
			if(this.buyOrSeller=='buy'){
                this.data.zjjg.jdzhxx.khyh = obj.yhmc
				this.data.hd.clfzjjgYhkhJdLianHangHao = obj.lhh
				this.validataBuyersFn()
			}else if(this.buyOrSeller=='seller'){
                this.data.zjjg.ydzhxx.khyh = obj.yhmc
				this.data.hd.clfzjjgYhkhYdLianHangHao = obj.lhh
				this.validataSellerFn()
			}
		},
		//校验卖方的账号信息
        validataSellerFn(e){
			if(this.data.zjjg.ydzhxx.khyh==''||this.data.zjjg.ydzhxx.yhzh==''){
                return false
			}
			if(!this.sellerCheckJszh ){
				return false
			}
			this.sellerCheckJszh = false
			this.loading_seller = false
			this.$refs.form_zjjg.validate()
			//校验卖方账号信息
			let obj = {
                ckrxm:this.data.zjjg.ydzhxx.grqch,
				ckrsfzhm:'',
				khyh:this.data.zjjg.jgxx.dwqch,
				yhkh:this.data.zjjg.ydzhxx.yhzh,
				zjlx:"",
				yhlhh :this.data.hd.clfzjjgYhkhYdLianHangHao,
				yhmc:''
			}
			this.yd_gr_data.forEach(item=>{
				if(item.grqch==this.data.zjjg.ydzhxx.grqch){
                    obj.ckrsfzhm=item.zjhm
					obj.zjlx = item.zjlb
					
				}
			})
			this.jgyhData.forEach(item=>{
				if(this.data.zjjg.jgxx&&this.data.zjjg.jgxx&&this.data.zjjg.jgxx.dwxh&&item.dwxh==this.data.zjjg.jgxx.dwxh){
					obj.yhmc = item.dwqch
				}
			})
			try{
				http_no_response.post('/clfzjjg/checkJszh',{...obj}).then(res=>{
					this.loading_seller=true
					this.sellerCheckJszh = true
					if(res.data.type=='success'){
						this.selle_ruler = true
						if(res.data.data.state!='1'){
                            this.$confirm(`请确认开卡银行为:${obj.khyh},银行卡号为:${obj.yhkh}信息正确、可正常使用`,[
								{text:'确定',onPress:async ()=>{}},
							])
						}
					}else{
						this.selle_ruler = false
						this.$confirm(`您的银行卡号有误或银行名称信息选择有误,请您确认相关信息是否正确!`,[
							{text:'确定',onPress:async ()=>{
                                this.data.zjjg.ydzhxx.khyh = ''
							}},
						])
					}
					this.$refs.form_zjjg.validate()
				})
			}catch(e){
				this.selle_ruler = true
				this.loading_seller=true
				this.$refs.form_zjjg.validate()
			}
        },
		//校验买方的账号信息
		validataBuyersFn(){
			if(this.data.zjjg.jdzhxx.khyh==''||this.data.zjjg.jdzhxx.yhzh==''){
                return false
			}
			if(!this.buyCheckJszh ){
				return false
			}
			this.buyCheckJszh = false
			this.loding_Buyers = false
			this.$refs.form_zjjg.validate()
			let obj = {
                ckrxm:this.data.zjjg.jdzhxx.grqch,
				ckrsfzhm:'',
				khyh:this.data.zjjg.jgxx.dwqch,
				yhkh:this.data.zjjg.jdzhxx.yhzh,
				zjlx:"",
				yhlhh :this.data.hd.clfzjjgYhkhJdLianHangHao,
				yhmc:''
			}
			this.jd_gr_data.forEach(item=>{
				if(item.grqch==this.data.zjjg.jdzhxx.grqch){
                    obj.ckrsfzhm=item.zjhm
					obj.zjlx = item.zjlb
				}
			})
			this.jgyhData.forEach(item=>{
				if(this.data.zjjg.jgxx&&this.data.zjjg.jgxx&&this.data.zjjg.jgxx.dwxh&&item.dwxh==this.data.zjjg.jgxx.dwxh){
					obj.yhmc = item.dwqch
				}
			})
			try{
				http_no_response.post('/clfzjjg/checkJszh',{...obj}).then(res=>{
					this.loding_Buyers = true
					this.buyCheckJszh = true
					if(res.data.type=='success'){
                        this.Buyers_ruler = true
						if(res.data.data.state!='1'){
                            this.$confirm(`请确认开卡银行为:${obj.khyh},银行卡号为:${obj.yhkh}信息正确、可正常使用`,[
								{text:'确定',onPress:async ()=>{}},
							])
						}
					}else{
						this.Buyers_ruler = false
						this.$confirm(`您的银行卡号有误或银行名称信息选择有误,请您确认相关信息是否正确!`,[
							{text:'确定',onPress:async ()=>{
                                this.data.zjjg.jdzhxx.khyh = ''
							}},
						])
					}
					this.$refs.form_zjjg.validate()
				})
			}catch(e){
				this.Buyers_ruler = true
				this.loding_Buyers = true
				this.$refs.form_zjjg.validate()
			}
			
		},
		showbankdialogFn(string){
			if(this.data&&this.data.zjjg&&this.data.zjjg.jgzhmc){
				return false
			}
			if(!this.canEdit()&&(!this.canEditJD()||string!='buy')){
				return false
			}
			if(this.data.zjjg.jgxx.dwqch==''||this.data.zjjg.jgxx.dwqch==null||this.data.zjjg.jgxx.dwqch==undefined){
				this.$message.error('请先选择监管银行')
				return false
			}
			if(string=='buy'){
				if(this.data.zjjg.jdzhxx.yhzh==''||this.data.zjjg.jdzhxx.yhzh==null||this.data.zjjg.jdzhxx.yhzh==undefined){
					this.$message.error('请先填写买受人银行账号')
					return false
				}else{
                    this.showbankdialog=true
			    	this.buyOrSeller='buy'
					this.titleString = '买受人'
				}
			}else if(string=='seller'){
				if(this.data.zjjg.ydzhxx.yhzh==''||this.data.zjjg.ydzhxx.yhzh==null||this.data.zjjg.ydzhxx.yhzh==undefined){
					this.$message.error('请先填写出卖人银行账号')
					return false
				}else{
					this.showbankdialog=true
					this.buyOrSeller='seller'
					this.titleString = '出卖人'
				}
			}
		},
		//radio选择值
		selectType(e){
			if(e=='自愿接受资金监管'){
				this.zjjgxz=true
				this.$emit('giveup',false)
			}
			else if(e=='自愿放弃资金监管'){
				//如果是住建/资规线下办理业务 放弃资金监管提示需要给到消费者
				let data={
					uuid:this.$bit.uuid(),
					name:'zjjgNotice'
				}
				if((this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('合浦')!=-1)&&this.grInfo.dqdwlb.indexOf('住建')!=-1){
					this.externalDevices.zjjgNotice(data).then(res=>{
						if(res.agree=='1'){
							this.btnAgree()
						}else if(res.agree=='0'){
							this.btnRefuse()
						}
					})
				}
				this.dialog=true
				let timer=setInterval(() => {
					if(this.time==0){
						clearInterval(timer)
					}
					this.time=this.time-1
				}, 1000);
				//this.zjjgxz=false
			}
		},
		btnRefuse(){
			this.zjjgxz=false
			this.dialog=false
			this.data.zjjg=this.origin_data_zjjg
			try{this.data.zjjg.jgxx.cjjg = null}catch(e){}
			this.$emit('giveup',false)
		},
		btnRefuseJD(){
			this.dialog=false
			this.$emit('giveup',false)
		},
		btnAgree(){
			this.dialog=false
			this.firstval=this.zyzjjg[0].value
			this.$emit('giveup',false)
		},
		//读取已登银行卡信息
		ydBank(){
			this.cameraFunc('yd')
		},
		//读取将登银行卡信息
		jdBank(){
			this.cameraFunc('jd')
		},
		//拍照事件
	    cameraFunc(type){
			//小程序环境
			if(window.__wxjs_environment == 'miniprogram'){
				window.bitPlugins.wxChooseImage().then(data=>{
				console.log('wxChooseImage',data)
					this.$bit.dealImage( data,1400,
					(dataurl) => {
						this.bankOcr(dataurl,type)
					}
					);
				})
			}else{
				//判断是否是盐城app
				if (
					window.baseConfig.versionType.indexOf("盐城") != -1 &&
					this.$bit.deviceType == "Mobile" &&
					!this.cordova
				) {
					window.bitPlugins.uploadFile().then((data) => {
						data.forEach(async (v) => {
							await this.$bit.dealImage(
								"data:image/jpeg;base64," + v,
								1400,
								(dataurl) => {
									this.bankOcr(dataurl,type)
								}
							);
						});
					});
				} else if (
					window.baseConfig.versionType.indexOf("北海") != -1 &&
					this.$bit.deviceType == "Mobile" &&
					!this.cordova
				) {
					//调用北海app原生相机方法
					window.bitPlugins.camera().then(async (res) => {
						res.forEach(async (v) => {
							await this.$bit.dealImage( v.file,1400,
								(dataurl) => {
									this.bankOcr(dataurl,type)
								}
							);
						});
					});
				} else {
					//盐城一体机高拍仪
					if (
						window.baseConfig.versionType.indexOf("盐城") != -1 &&
						this.$bit.deviceType == "PC" &&
						this.grInfo.dqdwlb.indexOf("资规") != -1
					) {
						let data = {
							uuid: this.$bit.uuid(),
						};
						this.externalDevices
							.gpyRequest(data)
							.then((res) => {
								res.forEach(async (v) => {
									await this.$bit.dealImage(
									"data:image/jpeg;base64," + v,
									1400,
									(dataurl) => {
										this.bankOcr(dataurl,type)
									}
									);
								});
							})
							.catch((err) => {
								this.$message.error(err);
							});
					} else {
						//非盐城线下住建、资规代办业务
						if (
						window.baseConfig.versionType.indexOf("盐城") == -1 &&
						this.$bit.deviceType == "PC" &&
						(this.grInfo.dqdwlb.indexOf("住建") != -1||this.grInfo.dqdwlb.indexOf("资规") != -1)
						) {
							let params = {
							name:'bankcardOCR',
							uuid:this.$bit.uuid()
							}
							this.externalDevices.cardOCR(params).then(res=>{
								console.log('返回的数据1:',res)
								if(type=='yd'){
									this.data.zjjg.ydzhxx.khyh=res.value.bank
									this.data.zjjg.ydzhxx.yhzh=res.value.number
									if(this.versionType.indexOf('北海')>=0){
										this.data.zjjg.ydzhxx.yhzh = this.data.zjjg.ydzhxx.yhzh+''
										this.data.zjjg.ydzhxx.yhzh = this.data.zjjg.ydzhxx.yhzh.replace(/\s+/g,'')
									}
									this.$forceUpdate()
								}else{
									this.data.zjjg.jdzhxx.khyh=res.value.bank
									this.data.zjjg.jdzhxx.yhzh=res.value.number
									if(this.versionType.indexOf('北海')>=0){
										this.data.zjjg.jdzhxx.yhzh = this.data.zjjg.jdzhxx.yhzh+''
										this.data.zjjg.jdzhxx.yhzh = this.data.zjjg.jdzhxx.yhzh.replace(/\s+/g,'')
									}
									
									this.$forceUpdate()
								}
							}).catch(err=>{
								this.$message.error(err);
							})
						} else {
							//一体化app
							let cordova = window.cordova;
							const that = this;
							if (cordova) {
								navigator.camera.getPicture(takeSuccess, onFail, {
								quality: 50, //像素质量[0,100]
								destinationType: Camera.DestinationType.DATA_URL,
								});
								//成功回调
								function takeSuccess(imageData) {
									that.$bit.dealImage(
										"data:image/jpeg;base64," + imageData,
										1400,
										(dataurl) => {
											that.bankOcr(dataurl,type)
										}
									);
								}
								//失败回调
								function onFail(message) {
									that.$message.error("拍照失败.014MDX");
								}
							} else {
								that.$message.error("请在app中进行操作.014MDX");
							}
						}
					}
				}
			}
		},
		bankFn(){
			if(this.dq&&this.zhmc){
				alert(55)
			}else{
				if(!this.dq){
					this.$confirm('请填入所在地区!',[{
						text:'知道了'
					}])
				}else{
					if(!this.zhmc){
						this.$confirm('请填入总行名称!',[{
							text:'知道了'
						}])
					}
				}
			}
		},
		//9.26 zjjg选择
		jgpd(){
			if(this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵(买卖)')!=-1&&window.baseConfig.versionType.indexOf("盐城") != -1){
				//王剑峰20220408-002 增加校验：监管金额要大于等于贷款金额 目前只针对盐城
				if(Number(this.data.zjjg.jgxx.cjjg)<Number(this.$parent.$parent.$children[4].$children[0].htnr.dkje.ycsjz)){
					this.$confirm('监管金额需大于等于贷款价格!',[
						{
							text:'知道了',
							onPress:()=>{
								this.data.zjjg.jgxx.cjjg=''
							}
						}
					])
				}
			}else{
				if(this.data.yd_f.zhlist[0].hlist.length>1&&this.versionType.indexOf('北海')==-1){
					const total = this.sumSpecifiedKeyInObjects(this.data.yd_f.zhlist[0].hlist,'cjjg')
					if(Number(this.data.zjjg.jgxx.cjjg)>total){
						this.$confirm('监管金额不能大于成交价格!',[
							{
								text:'知道了',
								onPress:()=>{
									this.data.zjjg.jgxx.cjjg=''
								}
							}
						])
					}
				}
				else if(Number(this.data.zjjg.jgxx.cjjg)>Number(this.data.yd_ql.syq[0].cjjg)){
					this.$confirm('监管金额不能大于成交价格!',[
						{
							text:'知道了',
							onPress:()=>{
								this.data.zjjg.jgxx.cjjg=''
							}
						}
					])
				}
			}
		},
		//邢台的多套房校验
		sumSpecifiedKeyInObjects(objArr, targetKey) {
			// 边界1：传入的不是数组 → 返回0
			if (!Array.isArray(objArr)) {
				return 0;
			}

			// 初始化总和
			let total = 0;

			// 遍历每个对象
			objArr.forEach((obj) => {
				// 边界2：当前项不是有效对象（null/基本类型）→ 取0
				if (typeof obj !== 'object' || obj === null) {
				return;
				}

				// 获取当前对象的目标key值
				const value = obj[targetKey];
				// 转换为数字（Number规则：null→0，true→1，false→0，非数字字符串→NaN）
				const numValue = Number(value);
				// 转换失败（NaN）则取0，否则取转换后的值
				total += isNaN(numValue) ? 0 : numValue;
			});

			return total;
		},
		//调用OCR-银行卡接口
		async bankOcr(dataurl,type){
			await this.$http.post("/idcardorc/backCardOrc", {
				backCard: dataurl,
			}).then(res=>{
				if(type=='yd'){
					this.data.zjjg.ydzhxx.khyh=res.bank
					this.data.zjjg.ydzhxx.yhzh=res.number
				}else{
					this.data.zjjg.jdzhxx.khyh=res.bank
					this.data.zjjg.jdzhxx.yhzh=res.number
				}
			})
		},
		//11.25增加资金监管协议预览
		async printHt(){
			let pdfUrl=`${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=5721&id=52120&ywbh=${this.data.zjjg.zjjgywbh}`;
			if(window.baseConfig.versionType.indexOf('北海') !=-1 || window.baseConfig.versionType.indexOf('邢台') !=-1){
				if(this.data.zjjg.zjjgywbh ==undefined || this.data.zjjg.zjjgywbh ==null || this.data.zjjg.zjjgywbh ==''){
					pdfUrl = `/export/file/download?id=52120&ywbh=${this.ywbh}`
				}else{
					if(this.data.zjjg.zjjgywbh !='' && this.data.zjjg.zjjgywbh !=null){
						await this.$http.post('v1/business/queryPdfForWorkflow', { ywbh: this.data.zjjg.zjjgywbh }).then(async res => {
							let processHtData = res;
							if(processHtData.length>0){
								for(let i = 0; processHtData.length > i; i++) {
									for (let j = 0; processHtData[i].wj.length > j; j++) {
										if(processHtData[i].wj[j].mc=='资金委托协议'){
											pdfUrl=processHtData[i].wj[j].lj;
										}
									}
								}
							}
						});
					}else{
						that.$message.error("存量房资金监管业务编号不存在.00ZYX");
					}
				}
				pdfUrl = window.baseConfig.baseUrl + pdfUrl;
			}else{
				pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=17&id=52120&ywbh=${this.ywbh}`
			}
			const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
			console.log(allUrl)
			//资规-住建局展示合同给用户 一体机、ipad
            if(this.$bit.deviceType == 'PC'&&(JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('资规')!=-1||JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('住建')!=-1)&&window.baseConfig.versionType.indexOf('济源')==-1){
				console.log(this.$root.$children[0].$refs.externalDevices)
                if(this.$root.$children[0].$refs.externalDevices){
                    let externalDevices = this.$root.$children[0].$refs.externalDevices;
                    let data={
                        url:allUrl,
                        uuid:this.$bit.uuid(),
                        name:'ht'
                    }
                    externalDevices.seeHtorSqb(data).then(res=>{
                        console.log(res)
                    })
                }
			}
			this.$router.push(allUrl) 
		},
		//20250517增加缴款告知单按钮
		async printJkgzd(){
			let pdfUrl=`/export/file/download?id=90&ywbh=${this.data.zjjg.zjjgywbh}`;
			if(this.data.zjjg.zjjgywbh ==undefined || this.data.zjjg.zjjgywbh ==null || this.data.zjjg.zjjgywbh ==''){
				pdfUrl = `/export/file/download?id=90&ywbh=${this.ywbh}`
			}
			pdfUrl = window.baseConfig.baseUrl + pdfUrl;
			const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
			console.log(allUrl)
			//资规-住建局展示合同给用户 一体机、ipad
		    if(this.$bit.deviceType == 'PC'&&(JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('资规')!=-1||JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('住建')!=-1)&&window.baseConfig.versionType.indexOf('济源')==-1){
				console.log(this.$root.$children[0].$refs.externalDevices)
		        if(this.$root.$children[0].$refs.externalDevices){
		            let externalDevices = this.$root.$children[0].$refs.externalDevices;
		            let data={
		                url:allUrl,
		                uuid:this.$bit.uuid(),
		                name:'ht'
		            }
		            externalDevices.seeHtorSqb(data).then(res=>{
		                console.log(res)
		            })
		        }
			}
			this.$router.push(allUrl) 
		},
		//获取资金监管银行
		async getDwListByDwlb(){
			await this.$loading.show();
			await this.$api.queryDwListInfoByDwlb({dwlb:'监管银行',js:"存量房监管账户"}).then(async res=>{
				if(window.baseConfig.versionType.indexOf('重庆')<0){
                    this.jgyhData = [{dwqch:'请选择监管银行',khyh:'请选择监管银行',dwxh:''},...res];
				}else{
					this.jgyhData = res
				}
				this.show = true;
				await this.$loading.hide();
			})
		},
		reset() {
			this.$refs.form_zjjg.reset();
		},
		validate() {
			return this.$refs.form_zjjg.validate();
		},
		async yhDataFn(){
			if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
				this.jgyhData = JSON.parse(window.localStorage.getItem('tempSelectList')).clfzjjg;
			}
		},
		async ydDataFn(){
			this.yd_gr_data = []
			this.yd_gr_data =  this.data.yd_gr.filter(val=>{
				if(val.qllb==this.ywdy.hddy.hdczqllb&&((val.qllb=='所有权'&&val.grlb=='出让方')||(val.qllb=='抵押权'&&val.grlb=='抵押人'))){
					return val;
				}
			})
			this.data.zjr.forEach(item=>{
				if(item.grlb=='出让方法定代理'){
                    this.yd_gr_data.push(item)
				}
			})
			console.log( this.yd_gr_data)
		},
		async jdDataFn(){
			this.jd_gr_data = []
			this.jd_gr_data =  this.data.jd_gr.filter(val=>{
				if(val.qllb==this.ywdy.hddy.hdczqllb&&((val.qllb=='所有权'&&val.grlb=='受让方')||(val.qllb=='抵押权'&&val.grlb=='抵押权人'))){
					return val;
				}
			})
			this.data.zjr.forEach(item=>{
				if(item.grlb=='受让方法定代理'){
                    this.jd_gr_data.push(item)
				}
			})
		},
		yhChange(e){
			console.log(e)
			if(e){
				this.jgyhData.forEach(val=>{
					if(val.dwxh==e){
						this.required = true;
						this.data.zjjg.jgxx.dwxh=val.dwxh;
						this.data.zjjg.jgxx.dwqch=val.dwqch;
					}
				})
			}else{
				this.required = false;
				this.data.zjjg.jgxx = {};
				this.data.zjjg.ydzhxx = {};
				this.data.zjjg.jdzhxx = {};
			}
			try {
				if(this.versionType.indexOf('北海')>=0&&window.baseConfig.lb.indexOf('测试')!=-1){
					this.data.zjjg.jgxx.cjjg = this.data.yd_ql.syq[0].cjjg
				}
				this.$nextTick(()=>{
						this.$forceUpdate()
					})
			} catch (error) {
				
			}
		},
		ydChange(e){
			if(e){
				this.yd_gr_data.forEach(val=>{
					if(val.grqch==e){
						this.data.zjjg.ydzhxx.grqch=val.grqch;
						this.data.zjjg.ydzhxx.zjhm=val.zjhm;
						this.data.zjjg.ydzhxx.zjlb=val.zjlb;
						this.data.zjjg.ydzhxx.grxh=val.grxh;
					}
				})
			}else{
				this.data.zjjg.ydzhxx.grqch='';
				this.data.zjjg.ydzhxx.zjhm='';
				this.data.zjjg.ydzhxx.zjlb='';
			}
		},
		jdChange(e){
			if(e){
				this.jd_gr_data.forEach(val=>{
					if(val.grqch==e){
						if(val.zjhm==''||val.zjhm==null||val.zjhm==undefined){
							this.$message.error('选择的买受人证件号码有误!')
							this.data.zjjg.jdzhxx.grqch=''
							this.data.zjjg.jdzhxx.zjhm=''
							this.data.zjjg.jdzhxx.zjlb=''
							this.data.zjjg.jdzhxx.grxh=''
						}else{
							this.data.zjjg.jdzhxx.grqch=val.grqch;
							this.data.zjjg.jdzhxx.zjhm=val.zjhm;
							this.data.zjjg.jdzhxx.zjlb=val.zjlb;
							this.data.zjjg.jdzhxx.grxh=val.grxh;
						}
					}
				})
			}else{
				this.data.zjjg.jdzhxx.grqch='';
				this.data.zjjg.jdzhxx.zjhm='';
				this.data.zjjg.jdzhxx.zjlb='';
				this.data.zjjg.jdzhxx.grxh='';
			}
		},
		canEdit(zd){
			if(zd=='select'&&this.versionType.indexOf('北海')>=0&&window.baseConfig.lb.indexOf('测试')!=-1){
				let select = false
				this.data.yd_gr.forEach(item=>{
					if(item.sfzsyddyqr&&item.sfzsyddyqr == '是'){
                        select = true
					}
				})
				this.data.zjr.forEach(item=>{
					if(item.zjrlb.indexOf('经纪企业')>=0){
						select = true
					}
				})
				if(this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵(买卖)')!=-1){
					return false
				}
				if(this.zjjgSelecte){
					return false
				}
				if(select){
					return false
				}
			}
			if(zd=='jgje'&&this.versionType.indexOf('北海')>=0&&window.baseConfig.lb.indexOf('测试')!=-1){
                return false
			}
			if(this.data&&this.data.zjjg&&this.data.zjjg.jgzhmc){
				return false
			}
			if(this.data.hd.cxjysfyba&&this.data.hd.cxjysfyba===true){
				return false;
			}
			if(this.forceNoChange){
				return false
			}
			if(this.isMiddleman=='是'&&(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是')){
				return false;
			}else if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
				return true;
			}
			else{
				return this.$bit.canEditFn(this.data,this.confirm,this.ywdy);
			}	
		},
		canEditJD(){
			if(this.data&&this.data.zjjg&&this.data.zjjg.jgzhmc){
				return false
			}
			if(this.data.hd.cxjysfyba&&this.data.hd.cxjysfyba===true){
				return false;
			}
			if(this.forceNoChange){
				return false
			}
			if(this.isMiddleman=='是'&&(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是')){
				return false;
			}else if(this.isStaff=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
				return true;
			}else{
				return this.$bit.canEditJDFn(this.data,this.confirm);
			}	
		},
		canEditYD() {
			if(this.data&&this.data.zjjg&&this.data.zjjg.jgzhmc){
				return false
			}
			if(this.data.hd.cxjysfyba&&this.data.hd.cxjysfyba===true){
				return false;
			}
			if(this.forceNoChange){
				return false
			}
			if(this.isMiddleman=='是'&&(this.confirm.jd_hasty=='是'||this.confirm.yd_hasty=='是')){
				return false;
			}else if( this.isStaff == "是"&&this.ywdy.hddy.hdwzh == "首活动"&&this.data.hd.hdwzh == "首活动"&&this.$bit.isFQRFn(this.data, this.ywdy.hddy) == "是") {
		    return true;
		  } else {
		    return this.$bit.canEditYDFn(this.data, this.confirm);
		  }
		}
	}
};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.tip-span{
		padding: 0 8px;
		font-size: 16px;
		display: inline-block;
		text-indent: 5px;
		color: #F0AD4E;
		line-height: 20px;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div{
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
	.wrap_btn{
		width: 100%;
		height: auto;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.wrap_refuse{
		margin-bottom: 4px;
	}
	.wrap_agree{
		margin-bottom: 4px;
	}
.autocomplete::v-deep .v-list-item__action {
	display: none !important;
}
.autocomplete::v-deep .v-label{
    transform: none !important;
    margin-top: 3px;
    color:#ff5252 !important;
	font-size: 16px;
	font-weight: bold;
	margin-left: 4px;

}
.autocomplete::v-deep .v-select__selections{
    margin-left: 83px;
}
.autocomplete::v-deep .v-messages__message{
    text-align: left !important;
    font-size: 12px;
}
</style>
