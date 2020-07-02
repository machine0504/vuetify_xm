<template>
	<div class="page-detail pa-3" v-if="!isLoad">
		<!-- 业务基本信息 -->
		<template>
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6"><bit-input disabled label="业务编号" :value="ywbh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务大类" value="预购商品房转移"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="业务小类" value="商品房买卖"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 卖方信息 -->
		<template v-if="isShow=='-1'">
			<div class="bit-title"><bit-title title="出受人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3" v-for="(yd, index) in yideng" :key="index">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="出受人" :value="yd.grqch + '（' + yd.zjhm + '）'"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 买方信息 -->
		<template v-if="jiangdeng.length > 0 && isShow=='-1' ">
			<div class="bit-title"><bit-title title="买受人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3" v-for="(jd, index) in jiangdeng" :key="index">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="买受人" :value="jd.grqch + '（' + jd.zjhm + '）'"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 抵押权人信息 -->
		<template v-if="dyqr && dyqr.length > 0 && isShow=='-1' ">
			<div class="bit-title"><bit-title title="抵押权人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3" v-for="(jd, index) in dyqr" :key="index">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="抵押权人" :value="jd.grqch + '（' + jd.zjhm + '）'"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>		
		<template v-if="isShow=='0'">
			<div class="bit-title"><bit-title title="开发企业信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3" v-for="(jd, index) in jiangdeng" :key="index">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="开发企业" :value="jd.grqch + '（' + jd.zjhm + '）'"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 合同信息 -->
		<template v-if="isShow=='-1'">
			<div class="bit-title"><bit-title title="合同约定信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<!-- 卖方填写的 start -->
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<bit-input disabled auto-grow label="房屋基本信息" :value="' 坐落: ' + house.zl + '; 面积: ' + house.jzmj + '㎡'"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="成交金额" :value="bussinfo.cjjg" suffix="元"></bit-input>
								</v-col>
								<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywmc.indexOf('抵押') != -1">
									<bit-input disabled label="买受方首付款金额" :value="bussinfo.ht_dk_sfk" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywmc.indexOf('抵押') != -1">
									<bit-input disabled label="买受方首付款时间" :value="bussinfo.ht_zjjg_scsksj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywmc.indexOf('抵押') == -1">
									<bit-input disabled label="买受方付款时间" :value="bussinfo.ht_zjjg_scsksj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="收款方姓名" :value="bussinfo.sk_skr"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="收款方银行卡号" :value="bussinfo.sk_skryhzh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="收款方银行开户行" :value="bussinfo.sk_skrkhh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="资金监管金额" :value="bussinfo.ht_zjjg_jgje" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="资金监管银行名称" :value="bussinfo.ht_zjjg_khyh"></bit-input>
								</v-col> -->
								<!-- 卖方填写的 end -->
								<!-- 买方填写的 start -->
								<template v-if="jiangdeng.length > 0">
									<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="付款方姓名" :value="bussinfo.fk_fkr"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="付款方银行卡号" :value="bussinfo.fk_fkryhzh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="付款方银行开户行" :value="bussinfo.fk_fkrkhh"></bit-input>
									</v-col> -->
									<!-- 贷款方式付款 -->
									<template v-if="bussinfo.fkfs == '贷款方式付款'">
										<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled label="贷款金额(总)" :value="bussinfo.ht_dk_dkje" suffix="元"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled label="公积金贷款金额" :value="bussinfo.ht_dk_dkje_gjjdk" suffix="元"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled label="商业贷款金额" :value="bussinfo.ht_dk_dkje_sydk" suffix="元"></bit-input>
										</v-col> -->
									</template>
								</template>
								<!-- 买方填写的 end -->
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 上传的资料 -->
		<template>
            <div class="bit-title"><bit-title title="收缴要件信息"></bit-title></div>
			<bit-tip v-if="upLoadList.length == 0" class="py-2" tip=" 温馨提示: 未查询到上传的资料"></bit-tip>
			<bit-tip v-if="upLoadList.length > 0" class="py-2" tip=" 温馨提示: 以下资料为买卖双方已上传的资料"></bit-tip>
			<div v-for="(up, index) in upLoadList" :key="index">
				<template v-if="up.uploadList.length > 0">
					<div class="bit-title"><bit-title :title="up.wjmc" :tip="up.lb == '卖方' ? '(出受人上传)' : up.lb == '买方' ? '(买受人上传)' : ''"></bit-title></div>
					<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :display="false" :imgdata="up.uploadList"></up-load>
				</template>
			</div>
		</template>
        <template>
            <div class="bit-title"><bit-title :title="pdfname"></bit-title></div>
            <iframe class="pdf-iframe" :src="allUrl" id="pdfIframe" ref="pdfIframe"></iframe>
        </template>
		<template v-if="yw_xh == 12225 || yw_xh == 13125">
		    <div class="bit-title"><bit-title title="备案证明PDF"></bit-title></div>
		    <iframe class="pdf-iframe" :src="allUrlBazm" id="pdfIframe" ref="pdfIframe"></iframe>
		</template>
		<template v-if="yw_xh == 13125">
		    <div class="bit-title"><bit-title title="抵押合同PDF"></bit-title></div>
		    <iframe class="pdf-iframe" :src="allUrl_dyht" id="pdfIframe" ref="pdfIframe"></iframe>
		</template>
		<!-- <template v-if="yw_xh == 6410 && ywzt == -1 && ywbz == '尾活动'">
		    <div class="bit-title"><bit-title :title="pdfname"></bit-title></div>
		    <iframe class="pdf-iframe" :src="allUrl" id="pdfIframe" ref="pdfIframe"></iframe>
		</template> -->
        <template>
            <bit-tip class="py-2 text-center" tip="------------我是底线------------"></bit-tip>
        </template>
		<v-btn v-if="yw_xh == ywxh" color="blue darken-3" fab fixed dark right bottom @click="tijiao()">
			提交
		</v-btn>
	</div>
</template>
<script>
import upLoad from '@/components/uploads/index';
import { getDetail,getZjList } from '../../../../apis/ctt-yw-pubyw.js'
import baseUrl from '@/common/baseurl.js';
export default {
	components: { upLoad },
	data() {
		return {
			isLoad: true,
			list:null,
			status: null,
			ywxh: '',
			ywbh: '',
			ywmc: '',
			house: null,
			yideng: [],
			jiangdeng: [],
			dyqr:[],
			bussinfo: {},
			upLoadList: [],
            allUrl:null,
			allUrlBazm:null,
			allUrl_dyht:null,
			activeBtn:null,
		};
	},
	async mounted() {
		if (this.$route.query.ywbh) {
			let pData = {
				"ywbh":this.$route.query.ywbh
			}
			//获取详细
			getDetail(pData).then(resp => {
			    console.log(resp)
				this.ywxh = resp.ywxh;
				this.ywbh = resp.ywbh;
				this.ywmc = resp.ywmc;
				this.house = resp.house;
				this.yideng = resp.yideng;
				this.jiangdeng = resp.jiangdeng;
				this.dyqr = resp.dyqr;
				this.bussinfo = resp.bussinfo;
				this.isLoad = false;
			}).catch((err) => {
				this.$message.error(err);
			})
			//获取上传资料
           
			getZjList(pData).then(res => {
				console.log('收缴要件')
				console.log(res)
				this.upLoadList = res.total;
			}).catch((err) => {
				this.$message.error(err)
			})
			
			this.yw_xh = this.$route.query.ywxh;
			this.ywzt = this.$route.query.ywzt;
			this.ywbz = this.$route.query.ywbz;
			let id;
			if (this.yw_xh == "6110") {
				id='1004';
				this.isShow ='-1';
				this.pdfname='存量房合同PDF';
			}
			if (this.yw_xh == "12225" || this.yw_xh == "13125") {
				id='1005';
				this.isShow ='-1';
				this.pdfname='期房网签合同PDF';
			}
			if (this.yw_xh == "6310") {
				id='1001';
				this.isShow='-1';
				this.pdfname='现房网签合同PDF';
			}
			if (this.yw_xh == "6410") {
				id='301';
				this.isShow='0';
				this.pdfname='预售许可证PDF';
			}
			if (this.yw_xh == "6510") {
				id='401';
				this.isShow='0';
				this.pdfname='现售许可证PDF';
			}
			if (this.yw_xh == "6360") {
				id='1001';
				this.isShow='-1';
				this.pdfname='买卖抵现房PDF';
			}
	
            let ywbh = this.$route.query.ywbh;
			if (this.yw_xh == "6310" || this.yw_xh == "6360") {//临时调整：现房查看时，预览PDF需要的业务编号，取一体化业务编号。
				ywbh = this.$route.query.htbh
			}
            console.log("ywbh",ywbh)
            console.log("id",id)
            let viewerUrl = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
            // let pdfUrl = baseUrl.baseUrl + `/export/file/download?id=${id}&ywbh=${ywbh}`
            // console.log("pdfUrl",pdfUrl)
            // this.allUrl = viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl);
			this.allUrl = this.$getPDFSrc(id,ywbh);
			//备案证明
			let idBazm = 1012;
			let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
			let pdfUrlBazm = baseUrl.baseUrl + `/export/file/download?id=${idBazm}&ywbh=${ywbh}`
			console.log("pdfUrlBazm",pdfUrlBazm)
			this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
			//抵押合同
			let pdfUrl_dyht = baseUrl.baseUrl + `/export/file/download?id=`+1006+`&ywbh=${ywbh}`
			console.log("pdfUrl_dyht",pdfUrl_dyht)
			this.allUrl_dyht = viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl_dyht);
		}
	},
	methods: {
		tijiao() {
			this.$ctt_workflow_submit(this.yw_xh, this.ywbh).then(resp => {
				this.$message.success(this.$CT.OPER_SUCCESS);
				this.resetFresh_0();
			});
		}
	}
};
</script>
<style lang="scss" scoped>
    .pdf-iframe{
        width: 90%;
        height: 500px;
        padding: 0;
        margin: 0;
		margin-left: 5%;
        background-color: black;
    }    
    
</style>
