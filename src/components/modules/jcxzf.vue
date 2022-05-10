<template>
	<!-- 解除限制方 -->
	<div>
		<div class="modules-div"  v-show="!scanShow">
			<v-form ref="form_jcxzf" lazy-validation>
				<div class="bit-title">
					<bit-title :title="title">
						<template slot="btn">
							<template v-if="canEdit()&&(isStaff=='是')">
								<v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
							</template>
						</template>
					</bit-title>
				</div>
				<template v-if="data.jd_gr.length == 0">
					<div class="modules-content"></div>
				</template>
				<template v-if="data.jd_gr.length > 0">
					<template v-for="(gr, index) in data.jd_gr">
						<template v-if="(gr.grlb === '解除限制方')||(gr.js === '解除限制方')">
							<div class="modules-content" :key="'index_jcxzf' + index">
								<v-card outlined>
									<div class="tool-btn-div" v-if="canEdit()&&(isStaff=='是')">
										<template v-if="externalDevices&&isStaff=='是'"> 
											<v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
										</template>
										<template v-if="isStaff=='是'">
											<v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
										</template>
										<template v-if="isStaff=='是'">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</template>	
									</div>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<!-- 解除限制方 -->
											<template>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="角色" 
														v-model="gr.grlb" 
														:items="allOpts" 
														itemValue="dicKey" 
														itemText="dicValue"
														@change="grlbChangeFn(gr)"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														:label="$bit.isGRFn(gr.zjlb)?'姓名':'全称'"  
														v-model="gr.grqch"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														:disabled="!canEdit(gr)" 
														noDefault
														:required="canEdit(gr)" 
														auto-grow 
														label="证件名称" 
														v-model="gr.zjlb" 
														:items="tempSelectList.zjzl_ty" 
														itemValue="dickey" 
														itemText="dicvalue" 
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="证件号码" 
														v-model="gr.zjhm"
														:rules="(gr.zjlb=='居民身份证'&&canEdit(gr))?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showHJ()">
													<bit-input
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="户籍" 
														v-model="gr.hj"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="!canEdit(gr,'lxdh')" 
														:required="canEdit(gr)&&isStaff!='是'"
														auto-grow 
														label="电话号码" 
														v-model="gr.lxdh"
														:rules="(canEdit(gr,'lxdh')&&isStaff!='是')?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bit.isGRFn(gr.zjlb)&&$bitconfig.showWX()">
													<bit-input
														:disabled="!canEdit(gr,'wxno')" 
														auto-grow 
														label="微信号" 
														v-model="gr.wxno"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="!canEdit(gr,'dz')" 
														auto-grow 
														label="联系地址" 
														v-model="gr.dz"
													></bit-input>
												</v-col>
											</template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
						<!-- 经办人 -->
						<template v-if="gr.grlb.indexOf('代理')!=-1&&gr.grlb.indexOf('解除限制')!=-1">
							<div class="modules-content"  :key="'index_jcxzf1' + index">
								<v-card outlined>
									<div class="tool-btn-div" v-if="canEdit()&&(isStaff=='是')">
										<template v-if="externalDevices&&isStaff=='是'"> 
											<v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
										</template>
										<template v-if="isStaff=='是'">
											<v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
										</template>
										<template v-if="isStaff=='是'">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</template>	
									</div>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select 
													:disabled="!canEdit()&&+gr.sfyx!=1"
													required 
													auto-grow 
													label="角色" 
													v-model="gr.grlb" 
													:items="allOpts"
													itemValue="dicKey" 
													itemText="dicValue"
													:rules="formRules.NOEmpty"
												></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input 
													:disabled="(!canEdit()&&+gr.sfyx!=1)"
													required 
													auto-grow 
													label="代理人全称" 
													v-model="gr.grqch"
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select
													:disabled="(!canEdit()&&+gr.sfyx!=1)"
													noDefault
													required 
													auto-grow 
													label="证件名称" 
													v-model="gr.zjlb" 
													:items="tempSelectList.zjzl_ty" 
													itemValue="dickey" 
													itemText="dicvalue" 
													:rules="formRules.NOEmpty"
												></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input 
												:disabled="(!canEdit()&&+gr.sfyx!=1)" 
												required 
												auto-grow 
												label="证件号码" 
												v-model="gr.zjhm"
												:rules="(gr.zjlb=='居民身份证')?[...formRules.NOEmpty,...formRules.IDRules]:formRules.NOEmpty"
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input 
													:disabled="!canEdit()&&+gr.sfyx!=1"
													required 
													auto-grow 
													label="电话号码" 
													v-model="gr.lxdh"
												></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
												<bit-input 
													:disabled="!canEdit()&&+gr.sfyx!=1"
													auto-grow 
													label="微信号" 
													v-model="gr.wxno"
												></bit-input>
											</v-col>	
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
						<!-- 申请执行人送达人员 -->
						<template v-if="gr.grlb=='解除限制方申请执行人'||gr.grlb=='解除限制方送达人员'">
							<div class="modules-content"  :key="'index_jcxzf1' + index">
								<v-card outlined>
									<div class="tool-btn-div" v-if="canEdit()&&(isStaff=='是')">
										<template v-if="externalDevices&&isStaff=='是'"> 
											<v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
										</template>
										<template v-if="isStaff=='是'">
											<v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
										</template>
										<template v-if="isStaff=='是'">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</template>	
									</div>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<!-- 申请执行人 -->
											<template v-if="gr.grlb=='解除限制方申请执行人'">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="角色" 
														v-model="gr.grlb" 
														:items="allOpts" 
														itemValue="dicKey" 
														itemText="dicValue"
														@change="grlbChangeFn(gr)"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														:label="$bit.isGRFn(gr.zjlb)?'姓名':'全称'"  
														v-model="gr.grqch"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														noDefault
														:required="canEdit(gr)" 
														auto-grow 
														label="证件名称" 
														v-model="gr.zjlb" 
														:items="tempSelectList.zjzl_ty" 
														itemValue="dickey" 
														itemText="dicvalue" 
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="证件号码" 
														v-model="gr.zjhm"
														:rules="(gr.zjlb=='居民身份证'&&canEdit(gr))?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="电话号码" 
														v-model="gr.lxdh"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bit.isGRFn(gr.zjlb)&&$bitconfig.showWX()">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr,'wxno')" 
														auto-grow 
														label="微信号" 
														v-model="gr.wxno"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr,'dz')" 
														auto-grow 
														label="联系地址" 
														v-model="gr.dz"
													></bit-input>
												</v-col>
											</template>
											<!-- 送达人员 -->
											<template v-if="gr.grlb=='解除限制方送达人员'">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="角色" 
														v-model="gr.grlb" 
														:items="allOpts" 
														itemValue="dicKey" 
														itemText="dicValue"
														@change="grlbChangeFn(gr)"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="姓名"  
														v-model="gr.grqch"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														noDefault
														:required="canEdit(gr)" 
														auto-grow 
														label="证件名称" 
														v-model="gr.zjlb" 
														:items="[{dickey:'工作证',dicvalue:'工作证'},{dickey:'公务证',dicvalue:'公务证'}]" 
														itemValue="dickey" 
														itemText="dicvalue" 
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="证件号码" 
														v-model="gr.zjhm"
														:rules="(gr.zjlb=='居民身份证'&&canEdit(gr))?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														label="电话号码" 
														v-model="gr.lxdh"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr,'wxno')" 
														auto-grow 
														label="微信号" 
														v-model="gr.wxno"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														v-if="isStaff=='是'"
														:disabled="!canEdit(gr,'dz')" 
														auto-grow 
														label="联系地址" 
														v-model="gr.dz"
													></bit-input>
												</v-col>
											</template>	
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
						
					</template>
					<!-- 代理人 -->
					<template v-if="data.zjr.length>0">
						<template v-for="(gr,index) in data.zjr">
							<div class="modules-content" v-if="gr.zjrlb==='将登代理人'&&gr.grlb.indexOf('解除限制')!=-1" :key="'index_jd_dlr' + index">
								<v-card outlined>
									<div class="tool-btn-div" v-if="canEdit() && isStaff == '是'">
										<template v-if="externalDevices">
											<v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
										</template>
										<template>
											<v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
										</template>
										<template>
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</template>
									</div>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<template>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb != '抵押权'">
													<bit-select
														:disabled="!canEdit() && +gr.sfyx != 1"
														required
														auto-grow
														label="角色"
														v-model="gr.grlb"
														:items="dllbOpts"
														itemValue="dicKey"
														itemText="dicValue"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="代理人全称" v-model="gr.grqch"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														:disabled="!canEdit() && +gr.sfyx != 1" 
														noDefault
														required 
														auto-grow 
														label="证件名称" 
														v-model="gr.zjlb" 
														:items="tempSelectList.zjzl_ty" 
														itemValue="dickey" 
														itemText="dicvalue" 
														:rules="formRules.NOEmpty"
													></bit-select>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
												</v-col>
												<template v-if="isStaff=='是'">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
														<bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
													</v-col>
												</template>
												<template v-else>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
														<bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
														<bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
													</v-col>
												</template>
												
											</template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
					</template>
				</template>
			</v-form>
		</div>
	<v-container
      v-show="scanShow"
      class="pa-5 pa-md-6 pa-lg-10"
      style="display: flex; justify-content: center; align-items: center"
    >
      <v-card
        max-width="375"
        elevation="12"
        style="position: relative; width: 100%"
      >
        <v-row
          class="ma-0 px-5"
          justify="center"
          style="padding-top: 20px; flex-direction: column; align-items: center"
        >
          <template>
            <div class="t">
              <div class="l">
                <span style="white-space: normal; word-break: break-all"
                  >请保存二维码,发送给申请人,使用APP扫码签字</span
                >
              </div>
            </div>
          </template>
        </v-row>
        <v-row class="ma-4" justify="center">
          <div id="qrCode" ref="qrCodeDiv"></div>
        </v-row>
        <div
          class="mt-2"
          style="
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin-bottom: 10px;
          "
        >
          <v-btn class="px-3" large dark color="#FF9652" @click="close"
            >关闭</v-btn
          >
        </div>
      </v-card>
    </v-container>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import QRCode from "qrcodejs2";
export default {
	name: 'jcxzf',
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
		},
		changeInfo:{
			type: Boolean,
			default: false
		},
		forceNoChange:{
			type: Boolean,
			default: false
		},
	},
	components: {},
	data() {
		return {
			formRules,
			versionType:window.baseConfig.versionType,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			allOpts:[],
			grlbOpts:[],
			dllbOpts:[],
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy),
			dkfs:'',
			gjjDwxx:{
				grqch:'',
				zjhm:'',
				zjlb:'',
				lxdh:'',
				wxno:'',
				dz:'',
			},
			zjrModel:false,
			//新增
			scanShow: false,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			externalDevices:null
		};
	},
	async created() {
		if(this.changeInfo){
			this.isAgent = '是'
		}
		if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}
		await this.getGrlbDicFn(this.ywdy.hddy);
	},
	watch: {},
	async mounted() {
	},
	methods: {
		bindQRCode: function () {
			//承载页
			let shareContent = `bitscan/staff/qianzi?ywxh=${this.ywdy.hddy.ywdyxh}&ywbh=${this.ywbh}&grInfo=${JSON.stringify(this.grInfo)}&signType=${2}`;
			this.$refs.qrCodeDiv.innerHTML=''
			new QRCode(this.$refs.qrCodeDiv, {
				text: encodeURIComponent(shareContent),
				width: 200,
				height: 200,
				colorDark: "#333333", //二维码颜色
				colorLight: "#ffffff", //二维码背景色
				correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
			});
		},
		close() {
			this.scanShow = false;
		},
		reset() {
			this.$refs.form_jcxzf.reset();
		},
		validate() {
			return this.$refs.form_jcxzf.validate();
		},
		//获取getGrlbDic
		async getGrlbDicFn(data) {
			await this.$loading.show();
			data.qllb=data.hdczqllb;
			data.sfyd = '将登';
			await this.$api.getGrlbDic(data).then(async res => {
				this.allOpts = res;
				this.allOpts.forEach(val=>{
					val.dicValue = '解除限制方'+val.dicValue.replace('限制方','');
					val.dicKey = '解除限制方'+val.dicKey.replace('限制方','');
				})
				this.allOpts.push({dicValue:"解除限制方申请执行人",dicKey:"解除限制方申请执行人"});
				this.allOpts.push({dicValue:"解除限制方送达人员",dicKey:"解除限制方送达人员"});
				this.grlbOpts = res.filter((val)=>{return val.dicValue.indexOf('代理')==-1});
				this.dllbOpts = res.filter((val)=>{return val.dicValue.indexOf('代理')!=-1});
				await this.$loading.hide();
			});
		},
		//将登
		addGrFn(gr){
			if(this.zjrModel){
				this.data.jd_gr.unshift({
					qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
					grlb: gr.grlb?gr.grlb:this.allOpts[0].dicKey,
					grqch: gr.grqch?gr.grqch:'',
					zjlb: gr.zjlb?gr.zjlb:'居民身份证',
					zjhm: gr.zjhm?gr.zjhm:'',
					lxdh: gr.lxdh?gr.lxdh:'',
					hj: gr.hj?gr.hj:'',
					wxno: gr.wxno?gr.wxno:'',
					dz: gr.dz?gr.dz:'',
					mz: gr.mz?gr.mz:'',
					gj: gr.gj?gr.gj:'',
					sshy: gr.sshy?gr.sshy:'',
					fzjg: gr.fzjg?gr.fzjg:'',
					sfyx: '1'
				})
			}else{
				this.data.jd_gr.push({
					qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
					grlb: gr.grlb?gr.grlb:this.allOpts[0].dicKey,
					grqch: gr.grqch?gr.grqch:'',
					zjlb: gr.zjlb?gr.zjlb:'居民身份证',
					zjhm: gr.zjhm?gr.zjhm:'',
					lxdh: gr.lxdh?gr.lxdh:'',
					hj: gr.hj?gr.hj:'',
					wxno: gr.wxno?gr.wxno:'',
					dz: gr.dz?gr.dz:'',
					mz: gr.mz?gr.mz:'',
					gj: gr.gj?gr.gj:'',
					sshy: gr.sshy?gr.sshy:'',
					fzjg: gr.fzjg?gr.fzjg:'',
					sfyx: '1'
				})
			}
			//重庆添加一个触发事件
			//this.$emit('changge_jd')	
		},
		//将登 删除
		async delGrFn(gr){
			await this.$loading.show();
			if(gr.grlb=='解除限制方申请执行人'){
				if(this.data.hd.ywxlxh=='18345'||this.data.hd.ywxlxh=='18359'){
					if(this.$bit.returnQLRLenFn(this.data,this.ywdy.hddy).jdJcxzfSqzxrLen>1){
						gr.sfyx = '0';
						this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
						this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
						await this.$loading.hide();
					}else{
						await this.$loading.hide();
						await this.$message.warning('至少需要一个申请执行人!');
					}	
				}else{
					gr.sfyx = '0';
					this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
					this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
					await this.$loading.hide();
				}
			}else if(gr.grlb=='解除限制方送达人员'){
				gr.sfyx = '0';
				this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
				this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
				await this.$loading.hide();
			}else{
				if(this.$bit.returnQLRLenFn(this.data,this.ywdy.hddy).jdjcxzfLen>1||gr.grlb.indexOf('代理')!=-1){
					gr.sfyx = '0';
					this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
					this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
					await this.$loading.hide();
				}else{
					await this.$loading.hide();
					await this.$message.warning('至少需要一个解除限制方!');
				}	
			}
			
			
		},
		//将登个人类别改变
		async grlbChangeFn(gr){
			if(this.confirm.isStaff=='是'){
				if(gr.grlb.indexOf('代理')!==-1){
					let newGr = Object.assign({},gr,{js:gr.grlb});
					await this.delGrFn(gr);
					this.data.zjr.push({...newGr,...{
						zjrlb: '将登代理人',
						sfyx:'1'
					}});
				}
			}	
		},
		//签名
		async signatureFn(gr){	
			//不需要人脸识别
			if (this.ywdy.hddy.sfsmrz == 0) {
				if (gr.grqch && gr.zjhm) {
				await this.$bit.bitKycFn(this.ywdy.hddy, gr).then(async (res1) => {
					await this.$bit
					.signature(this.ywbh, gr)
					.then(async (res2) => {
						await this.$loading.hide();
						await this.$confirm("签名成功!", [{ text: "知道了" }]);
					})
					.catch(async (err) => {
						await this.$loading.hide();
						await this.$confirm("签名失败,请重试!", [{ text: "知道了" }]);
					});
				});
				} else {
				await this.$message.warning("请先完善信息!");
				}
			} else {
				this.grInfo = {
				grqch: gr.grqch,
				zjhm: gr.zjhm,
				};
				this.scanShow = true;
				this.bindQRCode();
			}
		},
		//外设读卡
		async cardOCR(gr){
			let params = {
			  name:'cardOCR',
			  uuid:this.$bit.uuid()
			}
			await this.externalDevices.cardOCR(params).then(res=>{
				console.log('返回的数据:',res)
				gr.grqch = res.value.grqch;
				gr.zjhm = res.value.zjhm;
				gr.zjlb = res.value.zjlb;
				gr.dz = res.value.dz;
			})
		},
		//外设签名(先实名在签字)
		async signature(gr) {
		if (this.data.ywbh) {
			//北海线下不进行身份证固化
			//20210616 张老师指示铜陵线下不进行人证固化
			if(this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('铜陵')!=-1){
				let params = {
					gr: {
						grqch: gr.grqch,
						zjhm: gr.zjhm,
						zjlb: gr.zjlb,
					},
					name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
					uuid: this.$bit.uuid(),
					};
					await this.externalDevices.signature(params).then(async (res1) => {
					console.log("返回的数据:", res1);
					await this.$loading.show();
					let arr = [
						{
						zjmc: "电子签名",
						czzt: gr.grqch,
						czztdm: gr.zjhm,
						suffix: "png",
						imgdata: res1.value.img,
						},
					];
					if (params.name == "signbitKycFn") {
						arr.unshift({
						zjmc: "现场照",
						czzt: gr.grqch,
						czztdm: gr.zjhm,
						imgdata: res1.value.cameraImage,
						});
					}
					console.log(arr);
					this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
						try {
						this.$parent.$parent.$children[
							this.$parent.$parent.$children.length - 1
						].$children[0].refresh();
						await this.$loading.hide();
						} catch (e) {
						await this.$loading.hide();
						}
					});
					}).catch(err=>{
						console.log(err)
					});
			}else{
				await this.$bit.sfzable(this.data.ywbh).then(async (res) => {
					let wjxh;
					let wjmc;
					let uploadState = false;
					res.total.forEach((v) => {
						if (v.wjmc.indexOf("身份证") != -1) {
						wjxh = v.wjxh;
						wjmc = v.wjmc;
						if (v.uploadList.length > 0) {
							v.uploadList.forEach((m) => {
							if (m.czztdm == gr.zjhm) {
								uploadState = true;
							}
							});
						}
						}
					});
					if (!uploadState) {
						await this.$idcardUpload(
						this.data.ywbh,
						res.total,
						gr,
						wjxh,
						wjmc
						).then(async (res0) => {
							if(res0){
							let params = {
							gr: {
								grqch: gr.grqch,
								zjhm: gr.zjhm,
								zjlb: gr.zjlb,
							},
							name: "signbitKycFn", //signature只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
							uuid: this.$bit.uuid(),
							};
							await this.externalDevices.signature(params).then(async (res1) => {
							console.log("返回的数据:", res1);
							await this.$loading.show();
							let arr = [
								{
								zjmc: "电子签名",
								czzt: gr.grqch,
								czztdm: gr.zjhm,
								suffix: "png",
								imgdata: res1.value.img,
								},
							];
							if (params.name == "signbitKycFn") {
								arr.unshift({
								zjmc: "现场照",
								czzt: gr.grqch,
								czztdm: gr.zjhm,
								imgdata: res1.value.cameraImage,
								});
							}
							console.log(arr);
							this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
								try {
								this.$parent.$parent.$children[
								this.$parent.$parent.$children.length - 1
								].$children[0].refresh();
								await this.$loading.hide();
								} catch (e) {
								await this.$loading.hide();
								}
							});
							});
							}
						});
					}else{
							let params = {
							gr: {
								grqch: gr.grqch,
								zjhm: gr.zjhm,
								zjlb: gr.zjlb,
							},
							name: "signbitKycFn", //signature只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
							uuid: this.$bit.uuid(),
							};
							await this.externalDevices.signature(params).then(async (res1) => {
							console.log("返回的数据:", res1);
							await this.$loading.show();
							let arr = [
								{
								zjmc: "电子签名",
								czzt: gr.grqch,
								czztdm: gr.zjhm,
								suffix: "png",
								imgdata: res1.value.img,
								},
							];
							if (params.name == "signbitKycFn") {
								arr.unshift({
								zjmc: "现场照",
								czzt: gr.grqch,
								czztdm: gr.zjhm,
								imgdata: res1.value.cameraImage,
								});
							}
							console.log(arr);
							this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
								try {
								this.$parent.$parent.$children[
									this.$parent.$parent.$children.length - 1
								].$children[0].refresh();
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
			this.$confirm("未获取到业务编号!", [{ text: "知道了" }]);
		}
		},
		//外设实名
		async bitKycFn(gr){
			let params = {
				gr:{
				  grqch:gr.grqch,
				  zjhm:gr.zjhm,
					zjlb:gr.zjlb
				},
			  name:'bitKycFn',
				hddy:{sfrmrz:1},
			  uuid:this.$bit.uuid()
			}
			await this.externalDevices.bitKycFn(params).then(async res=>{
				if(res.value.result){
					await this.$message.success('认证对比通过!');
				}
			})
		},
		
		//修改
		canEdit(gr,zd){
			if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
			  return true;
			} else {
			  return false;
			}
		},
		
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
	.tool-btn-div{
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -4px;
		padding:2px 9px 0 ;
	}
	.del-btn {
		position: relative;
		min-width: initial !important;
		padding: 0 !important;
		margin-left: 5px;
	}
	.tool-btn{
		min-width: 50px;
		height: 34px !important;
		margin-left: 5px;
	}
</style>
