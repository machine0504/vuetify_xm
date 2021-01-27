<template>
   <v-col class="pa-0 px-2 pt-3" cols="12" sm="12" md="12" lg="12" v-if="ywdy.hddy.hdczqllb=='所有权'">
   	<v-card outlined   v-show="!scanShow">
   		<v-card-text class="pa-2 pb-3 pt-0">
   			<bit-title title="家庭成员(配偶及未满18周岁子女)"></bit-title>
   			<span class="tip-span">根据税务部门要求,需如实填写您的配偶及未满18周岁子女信息,否则将承担相应法律责任。</span>
   			<v-row class="pa-0 ma-0">
   				<!-- 配偶 -->
   				<template>
						<template v-if="spouseLen<1">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
								<bit-title title="添加配偶">
									<template slot="btn" v-if="canEdit&&(isStaff=='是'||isMiddleman=='是')">
										<v-btn title="添加" class="add-btn px-0" depressed text color="primary" @click="addSpouseFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
									</template>
								</bit-title>
							</v-col>
						</template>
						<template v-for="(spouse,index) in data.jtcy">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="spouse.grlb=='配偶'" :key="'index_spouse'+index">
								<bit-title title="配偶">
									<template slot="btn">
										<div class="tool-btn-div" v-if="canEdit&&(isStaff=='是'||isMiddleman=='是')">
											<template v-if="isStaff=='是'">
												<v-btn title="签名" class="tool-btn" depressed color="primary" @click="signatureFn(spouse)">签名</v-btn>
											</template>
											<template>
												<v-btn title="移除" class="del-btn px-0" depressed text color="error" @click="delSpouseFn(spouse)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
											</template>	
										</div>	
									</template>
								</bit-title>
								<v-row class="pa-0 ma-0 mb-2">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											label="姓名" 
											v-model="spouse.grqch"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select
											required 
											auto-grow 
											label="证件名称" 
											v-model="spouse.zjlb" 
											:items="tempSelectList.zjzl_ty" 
											itemValue="dickey" 
											itemText="dicvalue" 
											:rules="formRules.NOEmpty"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											label="证件号码" 
											v-model="spouse.zjhm"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											label="联系电话" 
											v-model="spouse.lxdh"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
								</v-row>
							</v-col>
						</template>
   				</template>
					<!-- 未成年子女 -->
					<template>
						<template>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
								<bit-title title="添加未成年子女">
									<template slot="btn" v-if="canEdit&&(isStaff=='是'||isMiddleman=='是')">
										<v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="addChildrenFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
									</template>
								</bit-title>
							</v-col>
						</template>
						<template v-for="(children,index) in data.jtcy">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="children.grlb=='未成年子女'" :key="'index_children'+index">
								<bit-title title="未成年子女">
									<template slot="btn">
										<div class="tool-btn-div" v-if="canEdit&&(isStaff=='是'||isMiddleman=='是')">
											<template v-if="isStaff=='是'">
												<v-btn title="签名" class="tool-btn" depressed color="primary" @click="signatureFn(children)">签名</v-btn>
											</template>
											<template>
												<v-btn title="移除" class="del-btn px-0" depressed text color="error" @click="delChildrenFn(children)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
											</template>	
										</div>
										
									</template>
								</bit-title>
								<v-row class="pa-0 ma-0 mb-2">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											label="姓名" 
											v-model="children.grqch"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select 
											required 
											auto-grow 
											label="证件名称" 
											v-model="children.zjlb" 
											:items="tempSelectList.zjzl_ty" 
											itemValue="dickey" 
											itemText="dicvalue" 
											:rules="formRules.NOEmpty"
										></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input 
											required
											auto-grow 
											label="证件号码" 
											v-model="children.zjhm"
											:rules="formRules.NOEmpty"
										></bit-input>
									</v-col>
								</v-row>
							</v-col>
						</template>
					</template>
   			</v-row>
   		</v-card-text>
   	</v-card>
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
   </v-col>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import QRCode from "qrcodejs2";
export default {
	name: 'familyMembers',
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
		canEdit: {
			type: Boolean,
			default: false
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
		disabled: {
			type: Boolean,
			default: false
		},
		isStaff:{
			type: String,
			default: ''
		},
		isMiddleman:{
			type: String,
			default: ''
		}
	},
	components: {},
	data() {
		return {
			formRules,
			versionType:window.baseConfig.versionType,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
		    //新增
			scanShow: false,
			grInfo: null,
		};
	},
	created() {
		if(!this.data.jtcy){
			this.$set(this.data,'jtcy',[])
		}
	},
	watch: {},
	mounted() {},
	computed:{
		spouseLen(){
			return (this.data.jtcy.filter((val)=>{return val.grlb=='配偶'})).length;
		},
		childrenLen(){
			return (this.data.jtcy.filter((val)=>{return val.grlb=='未成年子女'})).length;
		}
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
			this.$refs.form_jd_gr2.reset();
		},
		validate() {
			return this.$refs.form_jd_gr2.validate();
		},
		//添加配偶
		addSpouseFn(){
			this.data.jtcy.unshift({
				grlb:'配偶',
				grqch:'',
				zjlb:'居民身份证',
				zjhm:'',
				lxdh:'',
				sfyx: '1'
			});
		},
		//添加子女
		addChildrenFn(){
			this.data.jtcy.unshift({
				grlb:'未成年子女',
				grqch:'',
				zjlb:'居民身份证',
				zjhm:'',
				lxdh:'',
				sfyx: '1'
			});
		},
		//删除配偶
		async delSpouseFn(spouse){
			await this.$loading.show();
			spouse.sfyx = '0';
			this.data.jtcy.splice(this.data.jtcy.findIndex(val => val.grlb=='配偶'&& val.sfyx === '0'), 1);
			await this.$loading.hide();
		},
		//删除子女
		async delChildrenFn(children){
			await this.$loading.show();
			children.sfyx = '0';
			this.data.jtcy.splice(this.data.jtcy.findIndex(val => val.grlb=='未成年子女'&& val.sfyx === '0'), 1);
			await this.$loading.hide();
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
	.tool-btn-div{
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -4px;
		padding:2px 9px 0 ;
		padding-right: 5px;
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