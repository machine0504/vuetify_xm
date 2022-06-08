<template>
	<div>
		<!-- 债务人 -->
		<div class="modules-div" v-show="!scanShow">
			<v-form ref="form_zwr" lazy-validation>
				<div class="bit-title" v-if="!notitle">
					<bit-title :title="title">
						<template slot="btn" v-if="canEdit()">
							<v-btn title="添加" class="add-btn px-0" depressed text color="primary" @click="addZwrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
						</template>
					</bit-title>
				</div>
				<template v-if="data.yd_gr.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.yd_gr.length > 0">
					<template v-for="(gr, index) in data.yd_gr">
						<div class="modules-content" v-if="gr.grlb.indexOf('债务人') !=-1 || gr.js.indexOf('债务人') !=-1" :key="'index_yd_gr' + index">
							<v-card outlined>
								<div class="tool-btn-div" v-if="canEdit()">
									<template v-if="gr.grlb.indexOf('债务人') != -1 && externalDevices">
										<v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
									</template>
									<template v-if="gr.grlb.indexOf('债务人') != -1">
										<v-btn title="移除" class="del-btn" depressed text color="error" @click="delZwrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
									</template>
								</div>
								<v-card-text class="pa-1 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<!-- 债务人 -->
										<template>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEdit()" :required="canEdit()" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													:disabled="!canEdit()" 
													noDefault
													:required="canEdit()" 
													auto-grow 
													label="证件名称" 
													v-model="gr.zjlb" 
													:items="tempSelectList.zjzl_ty" 
													itemValue="dickey" 
													itemText="dicvalue" 
													:rules="canEdit()?formRules.NOEmpty:[]"
												></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEdit()" :required="canEdit()" auto-grow label="证件号码" v-model="gr.zjhm" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEdit()" :required="canEdit()" auto-grow label="电话号码" v-model="gr.lxdh" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEdit()" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled="!canEdit()" auto-grow label="联系地址" v-model="gr.dz"></bit-input></v-col>
										</template>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
					</template>
				</template>
			</v-form>
		</div>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import QRCode from 'qrcodejs2';
export default {
	name: 'zwr',
	props: {
		config: {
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
		}
	},
	components: {},
	data() {
		return {
			formRules,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			versionType: window.baseConfig.versionType,
			isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
			isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
			isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
			//新增
			scanShow: false,
			grInfo: null,
			externalDevices: null
		};
	},
	created() {},
	watch: {},
	methods: {
		//面对面:改手机号、微信号为不必填。20210616
		isBT() {
			if (this.isStaff === '是') {
				return false;
			} else {
			}
		},
		bindQRCode: function() {
			//承载页
			let shareContent = `bitscan/staff/qianzi?ywxh=${this.ywdy.hddy.ywdyxh}&ywbh=${this.ywbh}&grInfo=${JSON.stringify(this.grInfo)}&signType=${2}`;
			this.$refs.qrCodeDiv.innerHTML = '';
			new QRCode(this.$refs.qrCodeDiv, {
				text: encodeURIComponent(shareContent),
				width: 200,
				height: 200,
				colorDark: '#333333', //二维码颜色
				colorLight: '#ffffff', //二维码背景色
				correctLevel: QRCode.CorrectLevel.L //容错率，L/M/H
			});
		},
		close() {
			this.scanShow = false;
		},
		reset() {
			if (this.$refs.form_family_members_staff && this.$refs.form_family_members_staff[0]) {
				this.$refs.form_family_members_staff[0].reset();
			}
			if (this.$refs.form_family_membersthis.$refs.form_family_members[0]) {
				this.$refs.form_family_members[0].reset();
			}
			this.$refs.form_zwr.reset();
		},
		validate() {
			if (this.$refs.form_family_members_staff && this.$refs.form_family_members_staff[0]) {
				return this.$refs.form_zwr.validate() && this.$refs.form_family_members_staff[0].validate();
			} else if (this.$refs.form_family_members && this.$refs.form_family_members[0]) {
				return this.$refs.form_zwr.validate() && this.$refs.form_family_members[0].validate();
			} else {
				return this.$refs.form_zwr.validate();
			}
		},
		dealJtcyFn() {
			if (this.$refs.form_family_members_staff) {
				if (this.$refs.form_family_members_staff.length > 0) {
					this.$refs.form_family_members_staff.forEach(val => {
						val.dealJtcyFn();
					});
				}
			} else if (this.$refs.form_family_members) {
				if (this.$refs.form_family_members.length > 0) {
					this.$refs.form_family_members.forEach(val => {
						val.dealJtcyFn();
					});
				}
			}
		},
		//添加债务人
		addZwrFn() {
			this.data.yd_gr.push({
				qllb: '',
				grlb: '债务人',
				js: '债务人',
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				lxdh: '',
				hj: '',
				wxno: '',
				dz: '',
				mz: '',
				gj: '',
				sshy: '',
				fzjg: '',
				sfyx: '1'
			});
		},
		//删除债务人
		async delZwrFn(gr) {
			await this.$loading.show();
			gr.sfyx = '0';
			this.data.yd_gr.splice(this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
			await this.$loading.hide();
		},
		//签名
		async signatureFn(gr) {
			//不需要人脸识别
			if (this.ywdy.hddy.sfsmrz == 0) {
				if (gr.grqch && gr.zjhm) {
					await this.$bit.bitKycFn(this.ywdy.hddy, gr).then(async res1 => {
						await this.$bit
							.signature(this.ywbh, gr)
							.then(async res2 => {
								await this.$loading.hide();
								await this.$confirm('签名成功!', [{ text: '知道了' }]);
							})
							.catch(async err => {
								await this.$loading.hide();
								await this.$confirm('签名失败,请重试!', [{ text: '知道了' }]);
							});
					});
				} else {
					await this.$message.warning('请先完善信息!');
				}
			} else {
				this.grInfo = {
					grqch: gr.grqch,
					zjhm: gr.zjhm
				};
				this.scanShow = true;
				this.bindQRCode();
			}
		},
		//外设读卡
		async cardOCR(gr) {
			let params = {
				name: 'cardOCR',
				uuid: this.$bit.uuid()
			};
			await this.externalDevices.cardOCR(params).then(res => {
				gr.grqch = res.value.grqch;
				gr.zjhm = res.value.zjhm;
				gr.zjlb = res.value.zjlb;
			});
		},
		//外设签名(先实名在签字)
		async signature(gr) {
			if (this.data.ywbh) {
				//北海线下不进行身份证固化
				//20210616 张老师指示铜陵线下不进行人证固化
				if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('铜陵') != -1) {
					let params = {
						gr: {
							grqch: gr.grqch,
							zjhm: gr.zjhm,
							zjlb: gr.zjlb
						},
						name: 'signbitKycFn', //signature只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
						uuid: this.$bit.uuid()
					};
					await this.externalDevices.signature(params).then(async res1 => {
						console.log('返回的数据:', res1);
						await this.$loading.show();
						let arr = [
							{
								zjmc: '电子签名',
								czzt: gr.grqch,
								czztdm: gr.zjhm,
								suffix: 'png',
								imgdata: res1.value.img
							}
						];
						if (params.name == 'signbitKycFn') {
							arr.unshift({
								zjmc: '现场照',
								czzt: gr.grqch,
								czztdm: gr.zjhm,
								imgdata: res1.value.cameraImage
							});
						}
						console.log(arr);
						this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async res => {
							try {
								this.$parent.$parent.$children[this.$parent.$parent.$children.length - 1].$children[0].refresh();
								await this.$loading.hide();
							} catch (e) {
								await this.$loading.hide();
							}
						});
					});
				} else {
					await this.$bit.sfzable(this.data.ywbh).then(async res => {
						let wjxh;
						let wjmc;
						let uploadState = false;
						res.total.forEach(v => {
							if (v.wjmc.indexOf('身份证') != -1) {
								wjxh = v.wjxh;
								wjmc = v.wjmc;
								if (v.uploadList.length > 0) {
									v.uploadList.forEach(m => {
										if (m.czztdm == gr.zjhm) {
											uploadState = true;
										}
									});
								}
							}
						});
						if (!uploadState) {
							await this.$idcardUpload(this.data.ywbh, res.total, gr, wjxh, wjmc).then(async res0 => {
								if (res0) {
									let params = {
										gr: {
											grqch: gr.grqch,
											zjhm: gr.zjhm,
											zjlb: gr.zjlb
										},
										name: 'signbitKycFn', //signature只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
										uuid: this.$bit.uuid()
									};
									await this.externalDevices.signature(params).then(async res1 => {
										console.log('返回的数据:', res1);
										await this.$loading.show();
										let arr = [
											{
												zjmc: '电子签名',
												czzt: gr.grqch,
												czztdm: gr.zjhm,
												suffix: 'png',
												imgdata: res1.value.img
											}
										];
										if (params.name == 'signbitKycFn') {
											arr.unshift({
												zjmc: '现场照',
												czzt: gr.grqch,
												czztdm: gr.zjhm,
												imgdata: res1.value.cameraImage
											});
										}
										console.log(arr);
										this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async res => {
											try {
												this.$parent.$parent.$children[this.$parent.$parent.$children.length - 1].$children[0].refresh();
												await this.$loading.hide();
											} catch (e) {
												await this.$loading.hide();
											}
										});
									});
								}
							});
						} else {
							let params = {
								gr: {
									grqch: gr.grqch,
									zjhm: gr.zjhm,
									zjlb: gr.zjlb
								},
								name: 'signbitKycFn', //signature只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
								uuid: this.$bit.uuid()
							};
							await this.externalDevices.signature(params).then(async res1 => {
								console.log('返回的数据:', res1);
								await this.$loading.show();
								let arr = [
									{
										zjmc: '电子签名',
										czzt: gr.grqch,
										czztdm: gr.zjhm,
										suffix: 'png',
										imgdata: res1.value.img
									}
								];
								if (params.name == 'signbitKycFn') {
									arr.unshift({
										zjmc: '现场照',
										czzt: gr.grqch,
										czztdm: gr.zjhm,
										imgdata: res1.value.cameraImage
									});
								}
								console.log(arr);
								this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async res => {
									try {
										this.$parent.$parent.$children[this.$parent.$parent.$children.length - 1].$children[0].refresh();
										await this.$loading.hide();
									} catch (e) {
										await this.$loading.hide();
									}
								});
							});
						}
					});
				}
			} else {
				this.$confirm('未获取到业务编号!', [{ text: '知道了' }]);
			}
		},
		//外设实名
		async bitKycFn(gr) {
			let params = {
				gr: {
					grqch: gr.grqch,
					zjhm: gr.zjhm,
					zjlb: gr.zjlb
				},
				name: 'bitKycFn',
				hddy: { sfrmrz: 1 },
				uuid: this.$bit.uuid()
			};
			await this.externalDevices.bitKycFn(params).then(async res => {
				if (res.value.result) {
					await this.$message.success('认证对比通过!');
				}
			});
		},
		canEdit() {
			if(this.data.hd.cxjysfyba&&this.data.hd.cxjysfyba===true){
				return false;
			}else if (this.data.hd.type == 'revoke') {
				return false;
			} else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
				if (this.confirm.dlr == '是') {
					return false;
				} else {
					return false;
				}
			} else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
				return false;
			} else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
				if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
					return true;
				} else {
					return false;
				}
			} else {
				if (this.isMiddleman == '是') {
					if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
						return false;
					} else {
						return true;
					}
				} else if (this.isStaff == '是') {
					if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
						return true;
					} else {
						return false;
					}
				} else {
					return this.$bit.canEditYDFn(this.data, this.confirm);
				}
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
.tip-span {
	padding: 0 8px;
	font-size: 16px;
	display: inline-block;
	text-indent: 5px;
	color: #f0ad4e;
	line-height: 20px;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.tool-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -4px;
	padding: 2px 9px 0;
}
.del-btn {
	position: relative;
	min-width: initial !important;
	padding: 0 !important;
	margin-left: 5px;
}
.tool-btn {
	min-width: 50px;
	height: 34px !important;
	margin-left: 5px;
}
</style>
