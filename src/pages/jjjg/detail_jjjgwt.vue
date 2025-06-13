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
                        <v-form ref="submitform" lazy-validation>
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date :disabled='!canEdit'  :today="false" auto-grow date label="协议开始时间" :rules="formRules.NOEmpty" v-model='modulesData.hd.qlqsrq'></bit-date>
                                    </v-col>
                                    <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date :disabled='!canEdit'  :today="false" auto-grow date label="协议结束时间" :rules="formRules.NOEmpty" v-model='modulesData.hd.qljsrq'></bit-date>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input :disabled='!canEdit' auto-grow label="委托事项" :rules="formRules.NOEmpty" v-model='modulesData.hd.wtsx' ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select  :disabled='!canEdit' label="业务细类名称" :rules="formRules.NOEmpty" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select  disabled label="是否出证"  v-model="modulesData.sfcz" :items="$selectList.boolean" itemText="dickey" itemValue="dickey"></bit-select>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                        </v-form>
                    </div>
                </v-tab-item>
                <v-tab href="#tab_budongchan"  key="tab_budongchan" title="不动产">
					<span>不动产</span>
				</v-tab>
                <v-tab-item  value="tab_budongchan" key="tab_budongchan">
                    <budongchan   :data="modulesData"  ></budongchan>
                </v-tab-item>

                <v-tab href="#tab_diyaren"  key="tab_diyaren" title="抵押人">
					<span>委托双方信息</span>
				</v-tab>
                <v-tab-item  value="tab_diyaren" key="tab_diyaren">
                   
                    <div class="modules-div">
                        <div>
                            <div class="bit-title"><bit-title title="受托方信息"></bit-title></div>
                            <div  v-for="(gr, index) in modulesData.jd_gr"  :key="'index1_'+index" class="modules-content">
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="经纪企业名称" v-model="gr.dwqch" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="经纪企业证件号码" v-model="gr.zjhm" disabled></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                    <div >
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row v-for="(stf,index) in gr.grxx" :key="'index3_'+index" class="pa-0 ma-0">
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="受托人全称" v-model="stf.grqch" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="委托方证件号码" v-model="stf.zjhm" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="委托人电话" v-model="stf.lxdh" disabled></bit-input></v-col>
                                            </v-row>
                                        </v-card-text>
                                    </div>
                                </v-card>
                            </div>
                        </div>
					</div>

                    <div class="modules-div">
                        <div>
                            <div class="bit-title"><bit-title title="委托方信息"></bit-title></div>
                            <div  v-for="(gr, index) in modulesData.yd_gr"  :key="'index5_'+index" class="modules-content">
                                <v-card outlined>
                                    <v-card-text v-for="(wtf,index) in gr.grxx" :key="'index3_'+index" class="pa-1 pb-3 pt-1">
                                        <v-row v-if="wtf.grlb == '出让方'"  class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="委托方名称" v-model="wtf.grqch" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="委托方证件号码" v-model="wtf.zjhm" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="委托人电话" v-model="wtf.lxdh" disabled></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </div>
					</div>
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
import budongchan from '@/components/diyayewu/budongchan.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
export default {
    components:{htcol,htwh,htyl,budongchan,upLoad,btn},
    name:'detail_jjjgwt',
    data(){
        return {
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            tab:null,
            ifShow:true,
            ywdy:{},
            ywbh:'',
            formRules:formRules,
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

            showSubmit:false,

        
        }
    },

    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        
       
        this.getYwdyFn(async ()=>{
            this.getDetailDataFn(()=>{
                this.getHtFn(()=>{
                    this.ifShow = false
                })
                this.getfujian()
                this.btnTypeFn()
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
        

     

        //获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.modulesData = res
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
			let sfkbj = 0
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

        
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData = res.total; 
            })
        },
  
        btnTypeFn(){
            
            if(this.ywdy.hddy.hdwzh!='首活动'){
                this.btnType = {
                   backFn:'否',
                }
                return false
            }
            if(this.ywdy.hddy.hdwzh=='首活动'&&this.grInfo.dqdwlb == '经纪企业'){
                this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$api.saveData(this.modulesData).then(res=>{
                                            this.$loading.hide()
                                        })
                                    }else{
                                        this.tab = 'tab_yewu'
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            },
                            {
                                str: `提交`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$api.saveData(this.modulesData).then(res=>{
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                this.$loading.show()
                                                this.$message.success('提交业务成功')
                                                this.$router.push({path:"/index"})
                                            })
                                        })
                                    }else{
                                        this.tab = 'tab_yewu'
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            }
                        ]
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