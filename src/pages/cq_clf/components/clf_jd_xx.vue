<template>
	<!-- 将登人 -->
	<div >
		<div class="modules-div"  >
			<v-form ref="form_jd_xx" lazy-validation>
				<div class="bit-title">
					<bit-title :title="'录入买方信息'">
						<template slot="btn">
							<!-- 代理人模式 所有权-->
							<template v-if="caneditinfo&&datainfo.jd_gr[0].ql_gyqk!='单独所有'">
								<v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
							</template>
						</template>
					</bit-title>
				</div>
				<template v-if="datainfo&&datainfo.jd_gr&&datainfo.jd_gr.length > 0">
					<template v-for="(gr, index) in datainfo.jd_gr">
						<template v-if="gr.qllb == ywdy.hddy.hdczqllb&&(gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
							<div class="modules-content" :key="'index_jd_gr' + index">
								<v-card outlined>
									<div class="tool-btn-div" v-if="caneditinfo&&jd_length>1">
										<v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
									</div>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<!-- 权利人 -->
											<template v-if="gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方'">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														:label="'姓名'"  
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
														@input='changezjhm(gr,index)'
														v-model="gr.zjhm"
														:rules="(gr.zjlb=='居民身份证'&&canEdit(gr))?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="!canEdit(gr,'lxdh')" 
														:required="canEdit(gr)"
														auto-grow 
														label="电话号码" 
														v-model="gr.lxdh"
														@input='changelxdh(gr,index)'
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="!canEdit(gr,'dz')" 
														auto-grow 
														:required="(canEdit(gr))"
														label="通讯地址" 
														:rules="formRules.NOEmpty"
														v-model="gr.dz"
													></bit-input>
												</v-col>
												<v-col v-if="versionType.indexOf('重庆')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
													<bit-select
														:disabled="(!canEdit(gr))"
														:required="(canEdit(gr))"
														noDefault
														auto-grow 
														label="是否持证" 
														v-model="gr.sfcz" 
														:items="[{dicKey:'是',dicValue:'是'},{dicKey:'否',dicValue:'否'}]" 
														:rules="(!(!canEdit(gr)&&+gr.sfyx!=1))?formRules.NOEmpty:[]"
														itemValue="dicKey" 
														itemText="dicValue"
													></bit-select>
												</v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                     <bit-select 
                                                        :disabled="!canEdit(gr)"
                                                        required 
                                                        auto-grow 
                                                        label="共有情况" 
                                                        v-model="gr.ql_gyqk"
                                                        :items="gyqk"
                                                        itemValue="dicvalue" 
                                                        itemText="dickey"
														@input="selectchange"
                                                        noDefault
                                                        >
                                                     </bit-select>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.ql_gyqk == '按份共有'">
                                                    <bit-input
                                                        :disabled="!canEdit(gr)"
                                                        required 
                                                        auto-grow 
                                                        label="共有份额"
                                                        v-model="gr.ql_gyfe"
                                                        suffix="%"
                                                        :rules="formRules.gyfeRules">
                                                     </bit-input>
                                                </v-col>
												<!-- <v-col v-if='gr.IsChildren' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														:label="'法定代理人姓名'"  
														v-model="gr.CQFDDLRxm"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-select
														:disabled="!canEdit(gr)" 
														noDefault
														:required="canEdit(gr)" 
														auto-grow 
														label="法定代理人证件名称" 
														v-model="gr.CQFDDLRzjlb" 
														:items="tempSelectList.zjzl_ty" 
														itemValue="dickey" 
														itemText="dicvalue" 
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-select>
												</v-col>
												<v-col v-if='gr.IsChildren' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														:label="'法定代理人证件号码'"  
														v-model="gr.CQFDDLRzjhm"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col>
												<v-col v-if='gr.IsChildren' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input 
														:disabled="!canEdit(gr)" 
														:required="canEdit(gr)"
														auto-grow 
														:label="'法定代理人电话号码'"  
														v-model="gr.CQFDDLRdhhm"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
													></bit-input>
												</v-col> -->
											</template>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</template>
					
						
					</template>
					
				</template>
				<div v-if="versionType.indexOf('重庆')<0" class="bit-title">
					<bit-title :title="'成交价格'"></bit-title>
				</div>
				<v-card v-if="versionType.indexOf('重庆')<0" outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
							<bit-input 
								:disabled="!canEdit()" 
								:required="canEdit()"
								auto-grow 
								:label="'成交价格'"  
								v-model="datainfo.yd_ql.syq[0].cjjg"
								:rules="canEdit()?formRules.NOEmpty:[]"
								suffix="元"
							></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</v-form>
		</div>
	
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';

// import familyMembersStaff from '@/components/modules/familyMembersStaff.vue';

export default {
	name: 'clf_jd_xx',
	props: {
		datainfo: {
			type: Object,
			default: () => {
				return {};
			}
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
	
		caneditinfo:{
			type: Boolean,
			default: true
		},
	},
    watch:{
	    datainfo:{
			handler(){
				this.jd_length = 0
                this.datainfo.jd_gr.forEach(item=>{
					if(item.qllb==this.ywdy.hddy.hdczqllb){
						this.jd_length = this.jd_length + 1
					}
				})
				this.gyqkfn()
			},
			
			deep:true,
			immediate:true,
		},
	},
	data() {
		return {
			formRules,
			versionType:window.baseConfig.versionType,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			allOpts:[],
			grlbOpts:[],
            titleStr:'',
			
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
			
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			externalDevices:null,
			jd_length:0,
			gyqk:[],
		};
	},
	async created() {
		if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}
		this.jd_length = 0
		this.datainfo.jd_gr.forEach(item=>{
			if(item.qllb==this.ywdy.hddy.hdczqllb){
				this.jd_length = this.jd_length + 1
			}
		})
		console.log(this.jd_length)
		this.gyqkfn()
	},
	async mounted() {
	},
	methods: {
		//监听输入的证件号码
		changezjhm(gr){
			if(gr.zjhm&&gr.zjhm.length<13){
				return false
			}
			// //获取出生年月日
            // var yearBirth = gr.zjhm.substring(6,10);
            // var monthBirth = gr.zjhm.substring(10,12);
            // var dayBirth = gr.zjhm.substring(12,14);
			// var myDate = new Date();
            // var monthNow = myDate.getMonth() + 1;
            // var dayNow = myDate.getDate();
            // var age = myDate.getFullYear() - yearBirth;
			// if(monthNow < monthBirth || (monthNow == monthBirth && dayNow < dayBirth)){
            //     age--;
            // }
            // if (age < 18) { 
            //     gr.IsChildren = true
			// }else{
			// 	gr.IsChildren = false
			// }
		},
		changelxdh(gr){
			let lxdh = gr.lxdh.replace(/\D/g,'')
			this.$nextTick(()=>{
				gr.lxdh = lxdh
			})
		},
		validate() {
			if(this.$refs.form_family_members_staff&&this.$refs.form_family_members_staff[0]){
				return this.$refs.form_jd_xx.validate()&&this.$refs.form_family_members_staff[0].validate();
			}else if(this.$refs.form_family_members&&this.$refs.form_family_members[0]){
				return this.$refs.form_jd_xx.validate()&&this.$refs.form_family_members[0].validate();
			}else{
				return this.$refs.form_jd_xx.validate();
			}	
		},
		dealJtcyFn(){
			if(this.$refs.form_family_members_staff){
				if(this.$refs.form_family_members_staff.length>0){
					this.$refs.form_family_members_staff.forEach(val=>{
						if(val.dealJtcyFn){
							val.dealJtcyFn();
						}
					})
				}
			}else if(this.$refs.form_family_members){
				if(this.$refs.form_family_members.length>0){
					this.$refs.form_family_members.forEach(val=>{
						if(val.dealJtcyFn){
							val.dealJtcyFn();
						}
					})
				}
			}
		},
		//将登
		addGrFn(gr){
            this.$emit('changge_jd')	
		},
		//将登 删除
		async delGrFn(gr,index){
			await this.$loading.show();
            if(this.$bit.returnQLRLenFn(this.datainfo,this.ywdy.hddy).jdLen>1||gr.grlb.indexOf('代理')!=-1){
				let gr = this.datainfo.jd_gr.filter(gr=>{
					return gr.qllb=='所有权'
				})
				if(gr.length==2){
					this.datainfo.jd_gr.forEach(gr=>{
					    gr.ql_gyqk = '单独所有'
					})
				}
                gr.sfyx = '0';
                this.datainfo.zjr.splice(this.datainfo.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.datainfo.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
                this.datainfo.jd_gr.splice(this.datainfo.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.datainfo.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
                await this.$loading.hide();

				
            }else{
                await this.$loading.hide();
                await this.$message.warning('至少需要一个权利人!');
            }	
		},
		
	    selectchange(e){
			// if(e=='按份共有'||e=='共同共有'){
			// 	let i = 0
			// 	this.datainfo.jd_gr.forEach(item=>{
			// 		if(item.qllb=='所有权'){
			// 			i++
			// 		}
			// 	})
			// 	console.log(i)
			// 	if(i<=1){
			// 		this.addGrFn()
			// 	}
			// }
			this.$forceUpdate();
		},
		//修改
		canEdit(gr,zd){
			if(this.caneditinfo){
				return true
			}else{
				return  false
			}
		},
		gyqkfn(){
			if(this.versionType.indexOf('重庆')>=0){
				if(this.jd_length>1){
					this.gyqk = this.tempSelectList.gyqk.filter(item=>{
						return item.dickey=='按份共有'||item.dickey=='共同共有'
					})
				}else{
					this.gyqk = this.tempSelectList.gyqk.filter(item=>{
						return item.dickey!='其他共有'
					})
				}
			}else{
                this.gyqk = this.tempSelectList.gyqk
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
