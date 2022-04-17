<template>
	<!-- 将登人 -->
	<div>
		<div class="modules-div"  >
			<v-form ref="form_jd_xx" lazy-validation>
				<div class="bit-title">
					<bit-title :title="'转入方'">
						<template slot="btn">
							<!-- 代理人模式 所有权-->
							<template v-if="canEdit()">
								<v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
							</template>
						</template>
					</bit-title>
				</div>
				<template v-if="data.jd_gr.length > 0">
					<template v-for="(gr, index) in data.jd_gr">
						<template v-if="gr.qllb == ywdy.hddy.hdczqllb&&(gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
							<div class="modules-content" :key="'index_jd_gr' + index">
								<v-card outlined>
									<div class="tool-btn-div" v-if="canEdit()">
										<template v-if="canEdit()">
											<v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
										</template>	
									</div>
									<v-card-text class="pa-1 pb-3 pt-1">
										<span class="tip-span" >根据税务部门要求,需如实填写家庭房屋套次信息,否则将承担相应法律责任。</span>
										<v-row class="pa-0 ma-0">
											<!-- 权利人 -->
											<template v-if="gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方'">
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														disabled 
														auto-grow 
														label="角色" 
														v-model="gr.grlb" 
													></bit-input>
												</v-col> -->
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
														v-model="gr.zjhm"
														:rules="(gr.zjlb=='居民身份证'&&canEdit(gr))?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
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
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bit.isGRFn(gr.zjlb)&&$bitconfig.showWX()">
													<bit-input
														:disabled="!canEdit(gr,'wxno')" 
														auto-grow 
														label="微信号" 
														v-model="gr.wxno"
													></bit-input>
												</v-col> -->
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
													<bit-input
														:disabled="!canEdit(gr,'dz')" 
														auto-grow 
														label="联系地址" 
														v-model="gr.dz"
													></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb=='所有权'">
													<bit-select
														:disabled="(!canEdit(gr)&&+gr.sfyx!=1)"
														:required="(!canEdit(gr)&&+gr.sfyx!=1)"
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
												<!-- 房屋套次  20210319 根据实际情况 将登不含本次交易房屋-->
												<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
													<bit-radio
														:disabled="!canEdit(gr)&&+gr.sfyx!=1"
														:required="canEdit(gr)||+gr.sfyx==1"
														auto-grow 
														label="房屋套次" 
														v-model="gr.jtzfts" 
														:items="[{dicKey:'0',dicValue:'零套'},{dicKey:'1',dicValue:'一套'},{dicKey:'2',dicValue:'二套及以上'}]" 
														itemValue="dicKey" 
														itemText="dicValue"
														:rules="canEdit(gr)?formRules.NOEmpty:[]"
														hint="不含本次交易房屋"
													></bit-radio>
												</v-col> -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                     <bit-select 
                                                        :disabled="!canEdit(gr)"
                                                        required 
                                                        auto-grow 
                                                        label="共有情况" 
                                                        v-model="gr.ql_gyqk"
                                                        :items="tempSelectList.gyqk"
                                                        itemValue="dicvalue" 
                                                        itemText="dickey"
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
												<!-- 家庭成员 -->
												<!-- <template>
													<familyMembersStaff ref="form_family_members_staff" :data="gr" :ywdy="ywdy" :ywbh="ywbh" :canEdit="canEdit(gr)" :isAgent="isAgent"></familyMembersStaff>
												</template> -->
											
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
	
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';

// import familyMembersStaff from '@/components/modules/familyMembersStaff.vue';

export default {
	name: 'jd_xx',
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
	
	
		changeInfo:{
			type: Boolean,
			default: false
		},
		forceNoChange:{
			type: Boolean,
			default: false
		},
	},

	data() {
		return {
			formRules,
			versionType:window.baseConfig.versionType,
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			allOpts:[],
			grlbOpts:[],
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
        if(this.data.jd.gr.length<=0){
            this.addGrFn()
        }
        await this.getGrlbDicFn(this.ywdy.hddy);
		
	
	
	},
	watch: {},
	async mounted() {
	},
	methods: {
		
	    async getGrlbDicFn(data) {
			await this.$loading.show();
			data.qllb=data.hdczqllb;
			data.sfyd = '将登';
			await this.$api.getGrlbDic(data).then(async res => {
				this.allOpts = res;
				this.allOpts.push({dicValue:"申请执行人",dicKey:"申请执行人"});
				this.allOpts.push({dicValue:"送达人员",dicKey:"送达人员"});
				this.grlbOpts = res.filter((val)=>{return val.dicValue.indexOf('代理')==-1});
				await this.$loading.hide();
			});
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
            this.data.jd_gr.push({
                qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
                grlb:'受让方',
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
			//重庆添加一个触发事件
			this.$emit('changge_jd')	
		},
		//将登 删除
		async delGrFn(gr){
			await this.$loading.show();
            if(this.$bit.returnQLRLenFn(this.data,this.ywdy.hddy).jdLen>1||gr.grlb.indexOf('代理')!=-1){
                gr.sfyx = '0';
                this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
                this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
                await this.$loading.hide();
            }else{
                await this.$loading.hide();
                await this.$message.warning('至少需要一个权利人!');
            }	
		},
		
	
	
	

		
		//修改
		canEdit(gr,zd){
			if(this.data.hd.hdmc=='申请'){
                if(this.forceNoChange){
                    return false
                }else{
                  return  true
                }
            }else{
                return false
            }
		},
		
	
		//是否持证 是否可修改
		//交房及办证  未提交前 发起人可修改
		sfczCanEdit(){
			if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'){
				if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1&&this.data.hd.jfjfz&&this.data.hd.jfjfz=='是'){
					if(this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'&&this.confirm.jd_hasty!='是'){
						return true;
					}else{
						return false;
					}
				}else{
					return false;
				}
			}else{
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
