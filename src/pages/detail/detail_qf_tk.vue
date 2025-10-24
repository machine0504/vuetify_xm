<template>
    <div class="page" v-if='!isLoad'>
        <div  :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>业务信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                   <hd2 notitle   :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></hd2>
                </v-tab-item>

                <v-tab href="#tab_house" key="tab_house">
                    <span>不动产信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                    <ydF2 notitle  :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydF2>
                </v-tab-item>

                <v-tab href="#seller" key="seller">
                    <span>买卖双方信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="seller" key="seller">
                    <div class="modules-div">
                        <div>
                            <div class="bit-title"><bit-title title="卖方信息"></bit-title></div>
                            <div  v-for="(gr, index) in yd_gr"  :key="'index1_'+index" class="modules-content">
                                <v-card outlined>
                                    <div v-if="gr.grlb=='出让方受托代理'">
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" v-model="gr.grqch" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话" v-model="gr.lxdh" disabled></bit-input></v-col>
                                            </v-row>
                                        </v-card-text>
                                    </div>
                                    <v-card-text v-else class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="开发企业名称" v-model="gr.grqch" disabled></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                    
                                </v-card>
                            </div>
                           
                                
                           
                        </div>
					</div>
                    <div  class="modules-div" v-for="(gr, index) in jd_gr"  :key="'index1_'+index">
                        <div class="bit-title"><bit-title title="买方信息"></bit-title></div>
                            <div class="modules-content">
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="买方姓名" v-model="gr.grqch" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="卖方电话号码" v-model="gr.lxdh" disabled></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </div>
                </v-tab-item>
                
                <v-tab href="#tuikuan" key="tuikuan">
                    <span>退款信息</span>
                </v-tab>
                <v-tab-item :eager='showTabItem' value="tuikuan" key="tuikuan">
                    <div  class="modules-div"   >
                        <v-card outlined v-if="grInfo.dwinfo&&grInfo.dwinfo.dwlb&&grInfo.dwinfo.dwlb=='住建/房管'">
                            <v-card-text class="pa-1 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select :noDefault='true' auto-grow label="退款方式" :items="tkfs"  item-text="text" item-value="text" v-model='modulesData.hd.cancelTheContract.spfzjjgtktkfs' disabled></bit-select></v-col>
                                    <!-- <v-col v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input auto-grow label="退款账户" v-model='modulesData.hd.cancelTheContract.spfzjjgtktkzh' disabled></bit-input>
                                    </v-col> -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管子账号" v-model='modulesData.hd.cancelTheContract.xnzzh'  disabled></bit-input></v-col> 
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="子账号余额" v-model='modulesData.hd.cancelTheContract.zzhye'  disabled></bit-input></v-col>
                                    <v-col v-if="versionType.indexOf('盐城')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  auto-grow label="保证子账号" v-model='modulesData.hd.cancelTheContract.bzzzh'  disabled></bit-input></v-col>
                                    <v-col v-if="versionType.indexOf('盐城')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input  auto-grow label="保证子账号退款金额" v-model='modulesData.hd.cancelTheContract.bzzhtkje'  disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管主账号" v-model='modulesData.hd.cancelTheContract.jgzzh'   disabled></bit-input></v-col>
                                    <!-- 申请退款金额 使用 监管主账号退款金额 保存值 20230824wj和lxl -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="申请退款金额" v-model='modulesData.hd.cancelTheContract.jgzhtkje'   disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'">
                                        <bit-input auto-grow label="收款方名称" v-model='modulesData.hd.cancelTheContract.skdw'  disabled></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'">
                                        <bit-input auto-grow label="收款方开户行" v-model='modulesData.hd.cancelTheContract.skdwkhh'  disabled></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'">
                                        <bit-input auto-grow label="收款方银行账号" v-model='modulesData.hd.cancelTheContract.skdwyhzh'  disabled></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                        <v-card outlined v-else>
                            <v-form ref="tk_form" lazy-validation >
                            <v-card-text class="pa-1 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                   
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管银行" v-model='modulesData.hd.cancelTheContract.jgyh' disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管子账号" v-model='modulesData.hd.cancelTheContract.xnzzh'  disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="子账号余额" v-model='modulesData.hd.cancelTheContract.zzhye' disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select required :noDefault='true' :rules="formRules.NOEmpty" auto-grow label="退款方式" :items="tkfs"   item-text="text" item-value="text" v-model='modulesData.hd.cancelTheContract.spfzjjgtktkfs' :disabled='!canEditInfo'></bit-select></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  :rules="formRules.NOEmpty" v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'">
                                        <bit-input required auto-grow label="退款账户" v-model='modulesData.hd.cancelTheContract.spfzjjgtktkzh' :disabled='!canEditInfo'>
                                    </bit-input></v-col> -->
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'">
                                        <bit-input v-if="versionType.indexOf('北海')<0" :rules="formRules.NOEmpty" required auto-grow label="收款方名称" v-model='modulesData.hd.cancelTheContract.skdw'  :disabled='!canEditInfo'></bit-input>
                                        <bit-select v-else required :noDefault='true' :rules="formRules.NOEmpty" auto-grow label="收款方名称" :items="skfmc"   item-text="grqch" item-value="grqch" v-model='modulesData.hd.cancelTheContract.skdw' :disabled='!canEditInfo'></bit-select>
                                    </v-col>
                                    <v-col v-if="versionType.indexOf('北海')>=0&&modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'" @click="showbankdialogFn(indext)"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input :rules="formRules.NOEmpty" readonly required auto-grow label="收款方开户行" v-model='modulesData.hd.cancelTheContract.skdwkhh'  :disabled='!canEditInfo'></bit-input></v-col>
                                    <v-col v-if="versionType.indexOf('北海')<0&&modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input :rules="formRules.NOEmpty" required auto-grow label="收款方开户行" v-model='modulesData.hd.cancelTheContract.skdwkhh'  :disabled='!canEditInfo'></bit-input>
                                    </v-col>
                                  
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="modulesData.hd.cancelTheContract.spfzjjgtktkfs&&modulesData.hd.cancelTheContract.spfzjjgtktkfs=='指定账户'">
                                        <bit-input :rules="formRules.NOEmpty" required auto-grow label="收款方银行账号" v-model='modulesData.hd.cancelTheContract.skdwyhzh'  :disabled='!canEditInfo'></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                            </v-form>
                        </v-card>
                    </div>
                </v-tab-item>

				<template v-for="(ht, index) in htwh">
					<template >
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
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
				</template>
				
				<!-- 合同预览 -->
				<template v-for="(ht, index) in htyl">
					<template >
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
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
				</template>
				
                <v-tab  href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
                    <up-load :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'"  :sfzupload='false' :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
        </div>
        <bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect>
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>
    </div>
</template>

<script>


import btn from '@/components/modules/btn';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import upLoad from '@/components/uploads/zjdata';
import hd2 from '@/components/modules/hd2.vue';

import ydF2 from '@/components/modules/yd-f2.vue';
import { formRules } from '@/common/validate-rules.js';
import bankselect from '@/pages/cq_clf/components/bankselect.vue'



export default {
    name:'fwmm_clf_bg',
  
    components:{
        btn,htwh,htyl,htcol,upLoad,hd2,ydF2,bankselect
    },
    data(){
        return {
            btnType:{},
            fileList:[],
            modulesData:{},
            formRules,
            ywdy:{},
            ywbh:'',
            ywxh:'',

            canEditInfo:false,
            showButton:false,
            
            sfyd:'',
            grlb:'',
            
            nohtwh:null,
            nohtyl:null,
            htwh:null,
            htyl:null,

            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            sszjjgjg:'',
            tab:'',
 
            isFQR:false,
            showTabItem:false,

            tkfs:[{text:'原路返回'},{text:'指定账户'}],
            versionType: window.baseConfig.versionType,

            titleString:'收款企业',
            showbankdialog:false,

            jd_gr:[],
            yd_gr:[],
            skfmc:[]
         
        }
    },
    async mounted(){
        console.log('1')
        this.$loading.show()
        if(this.versionType.indexOf('北海')>=0){
            this.tkfs = [{text:'指定账户'}]
        }
        this.getFileList()
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.ywdy = await this.getYwdy()
        await this.initYw()
        this.$loading.show()
        let zhuxiao = await this.$api.queryDetailData({ ywbh: this.modulesData.ssywbh})
        try {
            this.jd_gr = zhuxiao.jd_gr.filter(item=>{
                return item.qllb =='所有权'
            }) 
        } catch (error) {
            this.jd_gr = []
        }
        try {
            this.yd_gr = zhuxiao.yd_gr.filter(item=>{
                return item.qllb =='所有权'
            })
          
        } catch (error) {
            this.yd_gr = []
        }
       
        this.skfmc = [...this.jd_gr,...this.yd_gr]
        this.skfmc =  this.skfmc.filter(item=>{
            return item.js!='出让方受托代理'
        })
        console.log('2')
        this.getRightHolderConfirmData(()=>{
            this.btnTypeFn()
        })
    },
  
    methods:{
       //根据业务编号获取是否同意
		async getRightHolderConfirmData(callback) {
			if (this.ywbh) {
                console.log('22')
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
                    try {
                        this.confirmDataResItems = res.items;
						this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
                    } catch (error) {
                        if(this.grInfo.dwinfo.dwlb=='住建/房管'){
                            this.confirmData ={
                                jd_qlrsfty: '否',
                                yd_qlrsfty: '否',
                                jd_brsfty: '否',
                                yd_brsfty: '否',
                                jd_xgrsfty: '否',
                                yd_xgrsfty: '否',
                                isJD: '否',
                                isYD: '否',
                                isJDXgr: '否',
                                isYDXgr: '否',
                                jd_hasty: '否',
                                yd_hasty: '否',
                                jjr: '否',
                                dlr: '否',
                                jddlr: '否',
                                yddlr: '否',
                                isStaff: '是',
                                isJJr:'否',
                                isFQR:'否',
                                jdQlrLen:1,
                                ydQlrLen:1

                            }
                        }
                    }
						
						if(callback){
                            console.log('33')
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
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                 this.fileList = res.total
            })
        },
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
                    try {
                        this.modulesData = await this.$bit.modulesDataFn(res,this.ywdy.hddy);
                        this.modulesData = this.$bit.initKDXXFn(this.modulesData);
                        // if(this.versionType.indexOf('北海')>=0){
                        //     this.modulesData.hd.cancelTheContract.jgzhtkje = this.modulesData.hd.cancelTheContract.zzhye
                        // }
                        if(this.modulesData.hd.cancelTheContract.spfzjjgtktkfs == '原路返回'){
                            if(this.modulesData.hd.hdmc!='申请'){
                                this.modulesData.hd.cancelTheContract.jgzhtkje = this.modulesData.hd.cancelTheContract.zzhye
                            }
                        }
                    } catch (error) {
                        this.modulesData = res
                    }
                    try {
                        this.isFQR = this.$bit.isFQRFn(res,this.ywdy.hddy);
                    } catch (error) {
                        this.isFQR = false
                    }
                    
                    reslove()
                })
            })
		},
        async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
            try {
                if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
                    ydjd += '已登';
                }
                if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
                    ydjd += '将登';
                }
                let sfkbj = this.$bit.canEditYDFn(this.modulesData,this.confirmData)?1:0;
            } catch (error) {
                ydjd = '已登';
                sfkbj = 0
            }
			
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

        btnTypeFn(){
            console.log('3')
            this.canEditInfo = false
            if(this.isFQR&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                this.canEditInfo = true
                this.showTabItem = true
                this.btnType = {backFn:'否',
                    btns:[
                        {
                            str: `保存`,
                            color: '#FF9652',
                            fn: async () => {
                                this.$loading.show()
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                })
                            }
                        },
                        {
                            str: `提交管理部门审核`,
                            color: '#FF9652',
                            fn: async () => {
                                if(!this.$refs.tk_form.validate()){
                                    this.$message.error('请先将信息填写完整')
                                     this.tab = 'tuikuan'
                                    return false
                                   
                                }
                                this.$loading.show();
                                await this.$api.saveData(this.modulesData)
                                this.$loading.show();
                                await this.$bit.submitFn(this.modulesData,this.ywxh,this.ywbh,this.ywdy.hddy).then(async res4=>{
                                    await this.$loading.hide();
                                    await this.$confirm(`提交成功!`,[{text:'知道了',onPress:async()=>{
                                        await this.$bit.router.replace('/list_history');
                                    }}])
                                })
                            }
                        }
                    ]
                
                }
            }
            

            this.isLoad = false
            console.log('4')
            this.$loading.hide()
            return false
        },
        showbankdialogFn(){
			this.showbankdialog = true
		},
        khyhFn(obj){
			this.modulesData.hd.cancelTheContract.skdwkhh = obj.yhmc
			this.modulesData.hd.cancelTheContract.yhlhh = obj.lhh

		},
	
    },
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
   
    height: 100%;
}
.page-content{
    box-sizing: border-box;
    padding: 10px;
    height: calc(100% - 120px);
    overflow-y: scroll;
    overflow-x: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: calc(100% - 100px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
::v-deep .v-window__container{
   
}
</style>