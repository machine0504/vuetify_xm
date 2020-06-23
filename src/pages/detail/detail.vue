<template>
	<div class="page-detail pa-3" v-if="!isLoad">
		<v-form ref="form">
		<!-- 业务基本信息 -->
		<template>
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<!-- 卖方 -->
								<template v-if="list.login_sfyd == '已登'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6"><bit-input disabled label="业务编号" :value="ywbh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6"><bit-input disabled label="业务状态" :value="status.str"></bit-input></v-col>
								</template>
								<!-- 买方 -->
								<template v-if="list.login_sfyd == '将登'">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="业务编号" :value="ywbh"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="业务状态" :value="status.str"></bit-input></v-col>
									<v-col v-if="bussinfo.gyqk" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="共有情况" :value="bussinfo.gyqk"></bit-input></v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 卖方信息 -->
		<template>
			<div class="bit-title"><bit-title title="出受人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6" v-for="(yd, index) in yideng" :key="index">
									<bit-input disabled auto-grow label="出受人" :value="yd.grqch + '（' + yd.zjhm + '）'"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 买方信息 -->
		<template v-if="jiangdeng.length > 0">
			<div class="bit-title"><bit-title title="买受人信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6"  v-for="(jd, index) in jiangdeng" :key="index">
									<bit-input disabled auto-grow label="买受人" :value="jd.grqch + '（' + jd.zjhm + '）'"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 合同信息 -->
		<template>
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
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywmc.indexOf('含抵押') != -1">
									<bit-input disabled label="买受方首付款金额" :value="bussinfo.ht_dk_sfk" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywmc.indexOf('含抵押') != -1">
									<bit-input disabled label="买受方首付款时间" :value="bussinfo.ht_zjjg_scsksj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywmc.indexOf('含抵押') == -1">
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
								</v-col>
								<!-- 卖方填写的 end -->
								<!-- 买方填写的 start -->
								<template v-if="jiangdeng.length > 0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="付款方姓名" :value="bussinfo.fk_fkr"></bit-input></v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled label="付款方银行卡号" :value="bussinfo.fk_fkryhzh"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="付款方银行开户行" :value="bussinfo.fk_fkrkhh"></bit-input>
									</v-col>
									<!-- 贷款方式付款 -->
									<template v-if="bussinfo.fkfs == '贷款方式付款'">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled label="贷款金额(总)" :value="bussinfo.ht_dk_dkje" suffix="元"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled label="公积金贷款金额" :value="bussinfo.ht_dk_dkje_gjjdk" suffix="元"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled label="商业贷款金额" :value="bussinfo.ht_dk_dkje_sydk" suffix="元"></bit-input>
										</v-col>
									</template>
								</template>
								<!-- 买方填写的 end -->
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 快递信息 只有买方查看 -->
		<template v-if="grInfo.rolesId.indexOf('30')!=-1&&list.login_sfyd == '将登' && kdxx.length > 0">
			<div class="bit-title"><bit-title title="收件信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="收件人" :value="kdxx[0].grqch"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="收件人手机" :value="kdxx[0].yddhhm"></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled label="收件人地址" :value="kdxx[0].lxxxdz"></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 水、电、气、有线电视 过户 -->
		<template v-if="grInfo.rolesId.indexOf('30')!=-1">
			<div class="bit-title"><bit-title title="水、电、气、有线电视联动过户"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
									<bit-input disabled label="自来水用户号" placeholder="未选择线上过户" :value="ldgh.shh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
									<bit-input disabled label="供电用户号" placeholder="未选择线上过户" :value="ldgh.dhh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
									<bit-input disabled label="燃气用户号" placeholder="未选择线上过户" :value="ldgh.qhh"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="3">
									<bit-input disabled label="有线电视用户号" placeholder="未选择线上过户" :value="ldgh.yxdshh"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 上传的资料 -->
		<template v-if="upLoadList.length > 0">
			<bit-tip class="py-2" tip=" 温馨提示: 以下资料为买卖双方已上传的资料"></bit-tip>
			<div v-for="(up, index) in upLoadList" :key="index">
				<template v-if="up.uploadList.length > 0">
					<div class="bit-title"><bit-title :title="up.wjmc" :tip="up.lb == '卖方' ? '(出受人上传)' : up.lb == '买方' ? '(买受人上传)' : ''"></bit-title></div>
					<up-load :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :display="false" :imgdata="up.uploadList"></up-load>
				</template>
			</div>
		</template>
		<!-- 按钮 消费者-->
		<template  v-if="grInfo.rolesId.indexOf('30')!=-1">
			<div class="btn-div">
				<v-row justify="center">
					<v-col cols="12" sm="8" md="5" lg="3">
						<template v-if="status.sta == 16">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="submitFn">提交登记交易管理部门审核</v-btn>
						</template>
						<template v-if="status.sta == 10">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="confirmFn">提交给其他权利人确认</v-btn>
						</template>
						<template v-if="status.sta == 13">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center></bit-tip>
							<v-btn class="mt-3" x-large block color="primary" @click="shareFn">分享二维码给买受方</v-btn>
						</template>
						<template v-if="status.sta == 21 || status.sta == 31">
							<bit-tip tip="请仔细核对并确认以上信息真实有效" center></bit-tip>
							<div class="mt-3" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn x-large color="error" width="46%" @click="disagreeFn">不同意</v-btn>
								<v-btn x-large color="primary" width="46%" @click="agreeFn">同意并授权</v-btn>
							</div>
						</template>
						<template v-if="list.sfsqr == '是' && list.bzmc == '申请'">
							<v-btn class="mt-3" x-large block color="error" @click="revokeFn">撤销申请</v-btn>
						</template>
					</v-col>
				</v-row>
			</div>
		</template>
		<!-- 银行审核 -->
		<template v-if="grInfo.rolesId.indexOf('26')!=-1">
			<div class="bit-title"><bit-title title="抵押信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="抵押方式" v-model="bussinfo.dyxx_dyfs" :items="[{value:'最高额抵押',text:'最高额抵押'},{value:'一般抵押',text:'一般抵押'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="被担保主债权数额" v-model="bussinfo.dyxx_bdbzzqse" suffix="元" :rules="formRules.moneyRules"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="抵押权利起始日期" v-model="bussinfo.dyqlqsrq" :rules="formRules.NOEmpty"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="抵押权利结束日期" v-model="bussinfo.dyqljsrq" :rules="formRules.NOEmpty"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="抵押范围" v-model="bussinfo.dyxx_dyfw" :rules="formRules.NOEmpty" placeholder="全部/以抵押双方约定为准/贷款"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 意见内容 银行 -->
		<template v-if="grInfo.rolesId.indexOf('26')!=-1">
			<div class="bit-title"><bit-title title="审核意见"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card>
						<v-card-text class="pa-0 pt-1" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<v-chip class="ma-1" color="primary" @click="setYJFn('同意','同意')"> 同意 </v-chip>
									<v-chip class="ma-1" color="error" @click="setYJFn('资料不全','不同意')"> 资料不全 </v-chip>
									<v-chip class="ma-1" color="error" @click="setYJFn('资料错误','不同意')"> 资料错误 </v-chip>
									<v-chip class="ma-1" color="error" @click="setYJFn('资料模糊','不同意')"> 资料模糊 </v-chip>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<bit-input class="mb-1" auto-grow :error="yijian.error" rows="4" v-model="yijian.val" placeholder="请输入审核的意见!"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 按钮 银行-->
		<template  v-if="grInfo.rolesId.indexOf('26')!=-1">
			<div class="btn-div">
				<v-row justify="center">
					<v-col cols="12" sm="8" md="5" lg="3">
						<template>
							<bit-tip tip="请仔细核对以上信息" center></bit-tip>
							<div class="mt-3" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn x-large color="error" width="46%" @click="yhDisagreeFn">不同意</v-btn>
								<v-btn x-large color="primary" width="46%" @click="yhAgreeFn">同意</v-btn>
							</div>
						</template>
					</v-col>
				</v-row>
			</div>
		</template>
		<!-- 预审 -->
		<!-- 意见内容 预审 -->
		<template v-if="grInfo.rolesId.indexOf('11')!=-1">
			<div class="bit-title"><bit-title title="审核意见"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card>
						<v-card-text class="pa-0  pt-1" elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<v-chip class="ma-1" color="primary" @click="setYJFn('同意','同意')"> 同意 </v-chip>
									<v-chip class="ma-1" color="error" @click="setYJFn('资料不全','不同意')"> 资料不全 </v-chip>
									<v-chip class="ma-1" color="error" @click="setYJFn('资料错误','不同意')"> 资料错误 </v-chip>
									<v-chip class="ma-1" color="error" @click="setYJFn('资料模糊','不同意')"> 资料模糊 </v-chip>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<bit-input class="mb-1" auto-grow :error="yijian.error" rows="4" v-model="yijian.val" placeholder="请输入审核的意见!"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 按钮 银行-->
		<template  v-if="grInfo.rolesId.indexOf('11')!=-1">
			<div class="btn-div">
				<v-row justify="center">
					<v-col cols="12" sm="8" md="5" lg="3">
						<template>
							<bit-tip tip="请仔细核对以上信息" center></bit-tip>
							<div class="mt-3" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn x-large color="error" width="46%" @click="ysDisagreeFn">不同意</v-btn>
								<v-btn x-large color="primary" width="46%" @click="ysAgreeFn">同意</v-btn>
							</div>
						</template>
					</v-col>
				</v-row>
			</div>
		</template>
		
		</v-form>
	</div>
</template>
<script>
import {formRules} from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/index';
export default {
	components: { upLoad },
	data() {
		return {
			isLoad: true,
			grInfo: this.$store.getters['userInfo/get'],
			formRules,
			list:null,
			status: null,
			ywxh: '',
			ywbh: '',
			ywmc: '',
			house: null,
			yideng: [],
			jiangdeng: [],
			bussinfo: {},
			kdxx: null,
			ldgh: null,
			upLoadList: [],
			yijian:{
				error:false,
				val:''
			}
		};
	},
	async mounted() {
		await this.$loading.show();
		if (this.$route.query.ywbh) {
			this.ywbh = this.$route.query.ywbh;
			await this.getDetailFn();
			await this.getZjList();
		}
		await this.$loading.hide();
	},
	methods: {
		//获取详情
		async getDetailFn() {
			//先获取list信息
			await this.$api.getMyHistory({pageSize:1,currPageNo:1,query:{ywbh:this.ywbh}}).then(async res=>{
				this.list = res.rows[0];
				this.status = this.$bit.listStatus(this.list);
				await this.$api.getDetail({ ywbh: this.ywbh }).then(async res => {
					this.ywxh = res.ywxh;
					this.ywbh = res.ywbh;
					this.ywmc = res.ywmc;
					this.house = res.house;
					this.yideng = res.yideng;
					this.jiangdeng = res.jiangdeng;
					this.bussinfo = res.bussinfo;
					this.kdxx = res.kdxx;
					this.ldgh = res.ldgh;
					this.isLoad = false;
				});
			})
		},
		//获取上传资料
		async getZjList() {
			await this.$api.getZjList({ ywbh: this.ywbh }).then(res => {
				this.upLoadList = res.total;
			});
		},
		//提交审核
		async submitFn() {
			await this.$confirm('我已确认以上买卖双方信息真实有效,提交登记交易管理部门审核!', [
				{ text: '取消' },
				{
					text: '确认提交',
					onPress: async () => {
						await this.$loading.show();
						await this.$api.businessSubmit({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
								await this.$bit.session.removeItem(this.paramId);
								await this.$loading.hide();
								await this.$message.success('提交成功!登记交易管理部门审核!');
								await this.$bit.router.back();
							}).catch(err => {});
					}
				}
			]);
		},
		//提交给其他权利人确认
		async confirmFn() {
			await this.$loading.show();
			await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
				await this.$loading.hide();
				await this.$message.success('提交成功!请等待其他权利人确认!');
				await this.$bit.router.back();
			});
		},
		//分享二维码给买受方
		async shareFn() {
			await this.$loading.show();
			await this.$api.getQRCode({ ywbh: this.ywbh }).then(async res => {
				await this.$loading.hide();
				await this.$message.success('分享成功!请等待买受人录入!');
				await this.$bit.session.setItem('lscode',res.code);
				await this.$bit.router.back();
			});
		},
		//不同意
		async disagreeFn() {
			await this.$loading.show();
			await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: false }).then(async res => {
				await this.$loading.hide();
				await this.$message.success('拒绝授权成功!');
				await this.$bit.router.back();
			});
		},
		//同意并授权
		async agreeFn() {
			await this.$loading.show();
			await this.$api.ywConfirm({ ywbh: this.ywbh, sfty: true }).then(async res => {
				await this.$loading.hide();
				await this.$message.success('同意并授权成功!');
				await this.$bit.router.back();
			});
		},
		//撤销申请
		async revokeFn(){
			await this.$confirm(`确定要撤销此业务的申请?`,[
				{
					text:'确定撤销',
					onPress:async()=>{
						await this.$loading.show();
						await this.$api.revokeMyHistory({ywbh:this.ywbh}).then(async res=>{
							await this.$loading.hide();
							await this.$message.success('撤销成功!')
							await this.$bit.router.back();
						}).catch(err=>{})
					}
				},
				{text:'继续申请'},
				])
		},
		//银行审核
		async yhDisagreeFn(){
			//不同意时 审核意见必填
			if(this.$refs.form.validate()){
				if(this.yijian.val==''||this.yijian.val==null||this.yijian.val==undefined){
					await this.$message.error('请输入审核意见!');
					this.yijian.error = true;
					await this.$bit.scrollToErr();
				}else{
					await this.$loading.show();
					this.yijian.error = false;
					//业务保存
					let postData={
						ywxh:this.ywxh,
						ywbh:this.ywbh,
						house:this.house,
						bussinfo:this.bussinfo,
						yideng:this.yideng,
						jiangdeng:this.jiangdeng,
						ldgh:this.ldgh,
						kdxx:this.kdxx
					}
					await this.$api.buyerSubmit(postData).then(async res=>{
						//提交流程
						await this.$api.businessBack({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: this.yijian.val }).then(async res1=>{
							await this.$loading.hide();
							await this.$message.success('审核提交成功!');
							await this.$bit.router.back();
						})
					})
				}
			}else{
				await this.$bit.scrollToErr();
			}
		},
		async yhAgreeFn(){
			//同意时 审核意见默认同意
			if(this.$refs.form.validate()){
				await this.$loading.show();
				this.yijian.error = false;
				//业务保存
				let postData={
					ywxh:this.ywxh,
					ywbh:this.ywbh,
					house:this.house,
					bussinfo:this.bussinfo,
					yideng:this.yideng,
					jiangdeng:this.jiangdeng,
					ldgh:this.ldgh,
					kdxx:this.kdxx
				}
				await this.$api.buyerSubmit(postData).then(async res=>{
					//提交流程
					await this.$api.businessBack({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: this.yijian.val?this.yijian.val:'同意' }).then(async res1=>{
						await this.$loading.hide();
						await this.$message.success('审核提交成功!');
						await this.$bit.router.back();
					})
				})
			}else{
				await this.$bit.scrollToErr();
			}
		},
		//预审审核
		async ysDisagreeFn(){
			//不同意时 审核意见必填
			if(this.yijian.val==''||this.yijian.val==null||this.yijian.val==undefined){
				await this.$message.error('请输入审核意见!');
				this.yijian.error = true;
				await this.$bit.scrollToErr();
			}else{
				await this.$loading.show();
				this.yijian.error = false;
				//业务保存
				let postData={
					ywxh:this.ywxh,
					ywbh:this.ywbh,
					house:this.house,
					bussinfo:this.bussinfo,
					yideng:this.yideng,
					jiangdeng:this.jiangdeng,
					ldgh:this.ldgh,
					kdxx:this.kdxx
				}
				await this.$api.buyerSubmit(postData).then(async res=>{
					//提交流程
					await this.$api.businessBack({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: this.yijian.val }).then(async res1=>{
						await this.$loading.hide();
						await this.$message.success('审核提交成功!');
						await this.$bit.router.back();
					})
				})
			}
		},
		async ysAgreeFn(){
			//同意时 审核意见默认同意
			await this.$loading.show();
			this.yijian.error = false;
			//业务保存
			let postData={
				ywxh:this.ywxh,
				ywbh:this.ywbh,
				house:this.house,
				bussinfo:this.bussinfo,
				yideng:this.yideng,
				jiangdeng:this.jiangdeng,
				ldgh:this.ldgh,
				kdxx:this.kdxx
			}
			await this.$api.buyerSubmit(postData).then(async res=>{
				//提交流程
				await this.$api.businessBack({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: this.yijian.val?this.yijian.val:'同意' }).then(async res1=>{
					await this.$loading.hide();
					await this.$message.success('审核提交成功!');
					await this.$bit.router.back();
				})
			})
		},
		//快捷输入意见
		setYJFn(yj,type){
			if(this.yijian.type){
				if(this.yijian.type == type){
					let yjStr = this.yijian.val + (this.yijian.val?';':'') + yj;
					this.$set(this.yijian,'val',yjStr);
				}else{
					this.yijian.type = type;
					let yjStr = yj;
					this.$set(this.yijian,'val',yjStr);
				}
			}else{
				this.yijian.type = type;
				let yjStr = yj;
				this.$set(this.yijian,'val',yjStr);
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
