<template>
    <div>
        <div class="page-zjjg" :class="{'page-zjjg-two':ywdy.hddy.hdwzh!='首活动'}" ref="pageZjjg" v-if="!ifShow">
            <v-tabs
                v-model="tab"
                class="bit-tabs"
                :class="{ vertical: $bit.deviceType == 'PC' }"
                dark
                center-active
                :centered="false"
                :vertical="$bit.deviceType == 'PC' ? true : false"
                :grow="$bit.deviceType == 'PC' ? false : true"
                :prev-icon="undefined"
                :next-icon="undefined"
		    >
                <v-tab href="#tab_yewu"  key="tab_yewu" title="业务">
					<span>业务</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_yewu" key="tab_yewu">
                    <div class="modules-content" style="margin-top: 20px;">
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                </v-tab-item>
                <v-tab href="#tab_budongchan"  key="tab_budongchan" title="不动产">
					<span>不动产</span>
				</v-tab>
                <v-tab-item  value="tab_budongchan" key="tab_budongchan">
                    <budongchan   :data="modulesData"  ></budongchan>
                </v-tab-item>

                <v-tab href="#tab_diyaren"  key="tab_diyaren" title="抵押人">
					<span>抵押人</span>
				</v-tab>
                <v-tab-item  value="tab_diyaren" key="tab_diyaren">
                    <diyaren :canedit='canEdit' @changeyinhang='changeyinhang' :yinhangarr='yinhangArrtext' :yinhangdata='yinhangzhuangtai'  :data="modulesData"></diyaren>
                </v-tab-item>

                 <v-tab href="#tab_diyaxinix" 
                        v-if="this.yinhangzhuangtai.yhslzt&&this.yinhangzhuangtai.yhslzt=='已受理'&&this.yinhangzhuangtai.yhspzt=='已审批'"
                        key="tab_diyaxinix" title="抵押权">
					<span>抵押权</span>
				</v-tab>
                <v-tab-item 
                        v-if="this.yinhangzhuangtai.yhslzt&&this.yinhangzhuangtai.yhslzt=='已受理'&&this.yinhangzhuangtai.yhspzt=='已审批'"
                        value="tab_diyaxinix" key="tab_diyaxinix">
                    <diyaxinxi  :data="modulesData"></diyaxinxi>
                </v-tab-item>
                
                <!-- 这里是合同维护页签 -->
                <template v-for="(ht, index) in htwh">
                     <v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
					    <span>{{ht.mc}}</span>
                    </v-tab>
                    <v-tab-item :eager='true' :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
                        <template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
                    </v-tab-item>
                </template>

                <!-- 这里是合同预览页签 -->
               <template v-for="(ht, index) in htyl">
						<v-tab  :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :eager='true' :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
                     <v-tab href="#tab_fujian"  key="tab_fujian" title="上传附件">
                        <span>上传附件</span>
                    </v-tab>
                    <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                            <up-load v-if='zjlbData.length>0' :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'"  :zjlbData="zjlbData"></up-load>
                    </v-tab-item>
            </v-tabs>
           
        </div>
         <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';

import diyaren from '@/components/diyayewu/diyaren.vue';
import budongchan from '@/components/diyayewu/budongchan.vue';
import diyaxinxi from '@/components/diyayewu/diyaxinxi.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
import btn from '@/components/modules/btn';
export default {
    components:{diyaren,htcol,htwh,htyl,budongchan,upLoad,btn,diyaxinxi},
    name:'detail_diya',
    data(){
        return {
            tab:null,
            ifShow:true,
            ywdy:{},
            ywbh:'',

            //首次进入是否渲染 仅在申请阶段是
			showTabItem:false,
            nameExit,
            ywxh:"",
            pageConfig:null,
            configName:null,

            htwh:[],
            htyl:[],

            confirmDataResItems:[],
            confirmData:null,

            zjlbData:[],

            btnType:{},

            yinhang:[],

            yinhangzhuangtai:null,
            yinhangtext:'',

            yinhangArrtext:[]
        }
    },

    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        this.yinhangzhuangtai = await this.$http.post('/v1/business/dyywYhshzt',{ywbh:this.ywbh})
        this.yinhang = await this.$http.post('/v2/business/query/queryDwListInfoByDwlb', { dwlb: '银行' });
        this.yinhangArrtext = []
        this.yinhang.forEach(item=>{
            this.yinhangArrtext.push(item.dwqch)
        })
        this.getYwdyFn(async ()=>{
            this.getPageConfigFn(()=>{
                this.getDetailDataFn(()=>{
                    this.getRightHolderConfirmData(()=>{
                        
                       
                        this.getHtFn(()=>{
                            this.ifShow = false
                        })
                         this.getfujian()
                        this.btnTypeFn()
                    })
                })
            })
        })
    },
    methods:{
         //根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
                    if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
							this.canEdit = true;
							this.showTabItem = true
						}else{
							this.canEdit = false;
						}
                   
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
        

        //配置信息
        async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig,this.ywdy.hddy);
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},

        //获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = await this.$bit.modulesDataFn(res);
			})
			if (callback) {
				callback();
			}
		},

        //根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
			let sfkbj = this.$bit.canEditYDFn(this.modulesData,this.confirmData)?1:0;
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : [];
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : [];
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},

        //根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
						this.confirmDataResItems = res.items;
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
						if(this.$bit.canEditJDFn(this.modulesData,this.confirmData)||this.$bit.canEditYDFn(this.modulesData,this.confirmData)||this.$bit.canEditFn(this.modulesData,this.confirmData,this.ywdy)){
							this.modulesData = this.$bit.initKDXXFn(this.modulesData);
						}	
						if(callback){
							callback();
						}
					}).catch(async err => {
						await this.$loading.hide();
					});
			} else {
				await this.$confirm('缺少业务编号', [
					{
						text: '知道了'
					}
				]);
			}
		},
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData = res.total; 
            })
        },
        //监听银行的改变
        changeyinhang(e){
            this.yinhangtext = e
        },
        btnTypeFn(){
            
            if(this.ywdy.hddy.hdwzh!='首活动'){
                this.btnType = {
                   backFn:'否',
                }
                return false
            }
            if(this.yinhangzhuangtai.yhslzt&&this.yinhangzhuangtai.yhslzt=='已受理'&&this.yinhangzhuangtai.yhspzt=='已审批'){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    backFn:'否',
                    btns:[
                        {str: `提交管理部门`,
                        color: '#FF9652',
                        fn: async () =>{
                            this.$loading.show()
                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                await this.$loading.hide();
                                await this.$message.success("成功!");
                                this.$bit.router.replace("/index");
                            })
                        }
                        }
                    ]}
            }else{
                if(this.modulesData.jd_gr.length<=0){
                    this.btnType = {
                    backFn:'否',
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {
                            str: `信息给银行`,
                            color: '#FF9652',
                            fn: async () => {
                                if(this.yinhangtext==''||this.yinhangtext==null||this.yinhangtext==undefined){
                                    this.tab = 'tab_diyaren'
                                    this.$message.error('请先选择贷款银行')
                                    return false
                                }
                                let addyinhang = {dwinfo:{}}
                                this.yinhang.forEach(item=>{
                                    if(item.dwqch==this.yinhangtext){
                                    addyinhang.dwinfo = item 
                                    }
                                })
                                this.modulesData.jd_gr=[]
                                this.modulesData.jd_ql={
                                    dyq: [],
                                    syq: [],
                                    xzq: [],
                                    yyq:[],
                                }
                                this.$bit.addJDGRFn(this.modulesData,this.ywdy.hddy,addyinhang);
                                this.$bit.addJDQLFn (this.modulesData,this.ywdy.hddy,addyinhang);
                                this.$loading.show()
                                await this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'})
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                    this.$message.success('信息成功')
                                    
                                })
                            }
                        },
                    ]
                    } 
                }else if(this.yinhangzhuangtai.yhslzt&&this.yinhangzhuangtai.yhslzt!='已受理'){
                    this.btnType = {
                    backFn:'否',
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {
                            str: `信息给银行`,
                            color: '#FF9652',
                            fn: async () => {
                                if(this.yinhangtext==''||this.yinhangtext==null||this.yinhangtext==undefined){
                                    this.tab = 'tab_diyaren'
                                    this.$message.error('请先选择贷款银行')
                                    return false
                                }
                                let addyinhang = {dwinfo:{}}
                                this.yinhang.forEach(item=>{
                                    if(item.dwqch==this.yinhangtext){
                                    addyinhang.dwinfo = item 
                                    }
                                })
                                this.modulesData.jd_gr=[]
                                this.modulesData.jd_ql={
                                    dyq: [],
                                    syq: [],
                                    xzq: [],
                                    yyq:[],
                                }
                                this.$bit.addJDGRFn(this.modulesData,this.ywdy.hddy,addyinhang);
                                this.$bit.addJDQLFn (this.modulesData,this.ywdy.hddy,addyinhang);
                                this.$loading.show()
                                await this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'})
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                    this.$message.success('信息成功')
                                    
                                })
                            }
                        },
                    ]
                    }
                }else if(this.yinhangzhuangtai.yhslzt&&this.yinhangzhuangtai.yhslzt!='已审批'){
                    this.btnType = {
                    backFn:'否',
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {
                            str: `信息给银行`,
                            color: '#FF9652',
                            fn: async () => {
                                if(this.yinhangtext==''||this.yinhangtext==null||this.yinhangtext==undefined){
                                    this.tab = 'tab_diyaren'
                                    this.$message.error('请先选择贷款银行')
                                    return false
                                }
                                let addyinhang = {dwinfo:{}}
                                this.yinhang.forEach(item=>{
                                    if(item.dwqch==this.yinhangtext){
                                    addyinhang.dwinfo = item 
                                    }
                                })
                                this.modulesData.jd_gr=[]
                                this.modulesData.jd_ql={
                                    dyq: [],
                                    syq: [],
                                    xzq: [],
                                    yyq:[],
                                }
                                this.$bit.addJDGRFn(this.modulesData,this.ywdy.hddy,addyinhang);
                                this.$bit.addJDQLFn (this.modulesData,this.ywdy.hddy,addyinhang);
                                this.$loading.show()
                                await this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'已登', qllb:'抵押权', grlb:'抵押人'})
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                    this.$message.success('信息成功')
                                    
                                })
                            }
                        },
                    ]
                    }
                }
                
            }
           
        },
        

    }
}
</script>

<style lang="scss" scoped>

.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
    height: calc(100% - 140px);
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
    overflow-x: hidden;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -12px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  
  
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}

.bit-required-dtyq{
    color: #ff5252 !important;
    font-weight: 700;
	label{
        padding-bottom: 4px;
    }
  
}
::v-deep.v-text-field .v-label{
    color: #ff5252 !important;
}
.page-zjjg-two{
     height: calc(100% - 60px);
}
</style>