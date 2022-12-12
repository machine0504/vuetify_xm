<template>
    <div class="page" v-if='!show'>
        <div  class='page-content-two' >
            <v-form ref="submitform" lazy-validation>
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
                    <span>单位/个人</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <div class="bit-title">
                         <bit-title title="买方信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <bit-title :title="'录入买方信息'">
                            <template slot="btn">
                                <!-- 代理人模式 所有权-->
                                <template >
                                    <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                </template>
                            </template>
                        </bit-title>
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div  v-for='(gr,index) in ywdata.tradeInfo.partBs' :key="index+'jiafang'">
                                <div class="tool-btn-div" v-if=" ywdata.tradeInfo.partBs.length>1">
                                        <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                </div>
                                <v-row class="pa-0 ma-0"  >
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.zjhm' :rules="formRules.NOEmpty" auto-grow label="身份证号码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' :rules="formRules.NOEmpty" auto-grow label="电话号码"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                    <v-card outlined >
                        <bit-title :title="'录入联系人信息'">
                        </bit-title>
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.legalRepresentativeInfo.grqch' :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.legalRepresentativeInfo.zjhm' :rules="formRules.NOEmpty"  auto-grow label="身份证号码" ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.legalRepresentativeInfo.lxdh' :rules="formRules.NOEmpty"  auto-grow label="电话号码"></bit-input></v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                         <bit-title title="卖方信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row v-for='(gr,index) in ywdata.tradeInfo.partAs' :key="index+'yifang'" class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' disabled auto-grow label="姓名" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.zjhm' disabled auto-grow label="身份证号码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' disabled auto-grow label="电话号码"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                         <bit-title title="经办人信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.unitInfo.dwqch' disabled auto-grow label="企业名称" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" ><bit-input v-model='ywdata.tradeInfo.unitInfo.zjhm' disabled auto-grow label="企业信用代码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.brokerInfo.grqch' disabled auto-grow label="经办人姓名"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.brokerInfo.lxdh' disabled auto-grow label="经办人联系电话"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.brokerInfo.zjhm'   disabled auto-grow label="经办人身份证号码" ></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#tab_house" key="tab_house">
                    <span>房屋信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                     <div class="bit-title">
                         <bit-title title="房屋信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.houseInfo.zl' disabled auto-grow label="不动产坐落" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.houseInfo.tdsyzh' disabled auto-grow label="不动产权证号" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.houseInfo.ghyt' disabled auto-grow label="房屋用途"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.houseInfo.jzmj' disabled auto-grow label="建筑面积"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.houseInfo.tnjzmj' disabled auto-grow label="套内面积"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#tab_hetong" key="tab_hetong">
                    <span>合同内容</span>
                </v-tab>
                <v-tab-item :eager='true' value="tab_hetong" key="tab_hetong">
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <v-select
                                label="中介服务内容"
                                v-model="ywdata.tradeInfo.other.ZJFWNR"
                                :items="fwnr"
                                item-text="text"
                                item-value="value"
                                auto-grow
                                :rules="formRules.NOEmpty"
                                multiple
                                ></v-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-date  :today="false" v-model='ywdata.tradeInfo.other.ZJFWKS' :rules="formRules.NOEmpty" auto-grow label="中介服务开始时间"></bit-date>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-date  :today="false" v-model='ywdata.tradeInfo.other.YJXGGD_YJFKSJ' :rules="formRules.NOEmpty" auto-grow label="佣金付款时间"></bit-date>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input   v-model='ywdata.tradeInfo.other.YJXGGD_YJFKTJ' :rules="formRules.NOEmpty" auto-grow label="佣金付款条件"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input   v-model='ywdata.tradeInfo.other.YJXGGD_JFFWFBL' suffix="%" :rules="formRules.NUMRules" auto-grow label="甲方付费百分比"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input   v-model='ywdata.tradeInfo.other.YJXGGD_JFFWFJE' suffix="元" :rules="formRules.NUMRules" auto-grow label="甲方付费金额"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input   v-model='ywdata.tradeInfo.other.YJXGGD_YFFWFBL' suffix="%" :rules="formRules.NUMRules" auto-grow label="乙方付费百分比"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input   v-model='ywdata.tradeInfo.other.YJXGGD_YFFWFJE' suffix="元" :rules="formRules.NUMRules" auto-grow label="乙方付费金额"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <v-select
                                label="争议解决方式"
                                v-model="ywdata.tradeInfo.other.ZYJJFS"
                                :items="zhengyi"
                                auto-grow
                                :rules="formRules.NOEmpty"
                                ></v-select>
                            </v-col>
                        </v-row>
                </v-tab-item>
  
				<v-tab href="#tab_FUJIAN" key="tab_FUJIAN">
                    <span>附件信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_FUJIAN" key="tab_FUJIAN">
                    <up-load :ywbh="zjhtywbh"   :uploadAble="true" :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
            </v-form>

            <btn ref="btn" :btnType="btnType"></btn>
        </div>
        

        
     
    </div>
  

</template>

<script>
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
export default {
    name:'clf_jjht',
    components:{
        btn,upLoad
    },
    data(){
        return {
			versionType: window.baseConfig.versionType,
            formRules,
            tab:'',
            jjhtlv:[],
            ywdata:{},
            show:true,
            fwnr:[{text:'提供房屋信息和签约机会',value:'1'},
                  {text:'实地看房',value:'2'},
                  {text:'协助查看房屋权属证明文件，促成甲乙双方达成交易意向',value:'3'},
                  {text:'根据《中华人民共和国民法典》等法律、法规，为甲方、乙方提供与房屋买卖相关的法律法规、政策等信息咨询',value:'4'},
                  {text:'协助甲方、乙方完成《重庆市房屋买卖合同》网上签约及合同备案',value:'5'},
                  {text:'协助办理解押、抵押贷款等手续',value:'6'},
                  {text:'协助办理房屋交易资金监管手续',value:'7'},
                  {text:'协助办理不动产转移登记手续',value:'8'},
                  {text:'协助办理房屋交接手续',value:'9'},
                  {text:'其他（详见中介合同）',value:'10'},
                 
                 

            ],
            fywtywbh:"",
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            btnType:{},
            fileList:[],
            zjhtywbh:"",
            zhengyi:['向仲裁委员会申请仲裁','向房屋所在地人民法院提起诉讼']
        }
    },
    async mounted(){
        this.fywtywbh = this.$route.query.fywtywbh
        this.zjhtywbh = this.$route.query.zjhtywbh 
        this.intInfo()
        this.btnTypeFn()
        this.fujian()
    },
   
    methods:{
       intInfo(){
           this.$api.queryDetailData({ ywbh: this.fywtywbh }).then(res=>{
                this.ywdata = {
                    houseInfo:{
                        ghyt:res.jd_f.zhlist[0].hlist[0].ghyt,
                        hdjdydm:res.jd_f.zhlist[0].hlist[0].hdjdydm,
                        jzmj:res.jd_f.zhlist[0].hlist[0].jzmj,
                        tdsyzh:res.jd_ql.syq[0].djywzmzshm,
                        tnjzmj:res.jd_f.zhlist[0].hlist[0].tnjzmj,
                        zl:res.jd_f.zhlist[0].hlist[0].zl,
                    },
                    ywbh:this.$route.query.zjhtywbh,
                    tradeInfo:{
                        unitInfo:{
                            dwlb: "经纪机构",
                            dwqch:this.grInfo.dwinfo.dwqch,
                            lxxxdz:"",
                            zjhm:this.grInfo.dwinfo.zjhm,
                            yyzz:this.grInfo.dwinfo.zjhm
                        },
                   
                        brokerInfo:{
                            grqch:"",
                            js: "经纪人",
                            lxdh:"",
                            zjhm:"",
                            zjlb:"居民身份证",
                        },
                        legalRepresentativeInfo:{
                            grqch:"",
                            js: "联系人",
                            lxdh:"",
                            zjhm:"",
                            zjlb:"居民身份证",
                        },
                        contactPerson:{
                            grqch:"",
                            js: "法定代表人",
                            lxdh:"",
                            zjhm:"",
                            zjlb:"居民身份证",
                        },
                        partBs:[
                            {
                                grqch:"",
                                js: "甲方",
                                lxdh:"",
                                zjhm:"",
                                zjlb:"居民身份证",
                            }
                        ],
                        partAs:[],
                        partaAgents:null,
                        partbAgents:null,
                        other:{}
                    },
                }
                res.zjr.forEach(item => {
                    if(item.grlb=='代理人'){
                        this.ywdata.tradeInfo.unitInfo.dwqch = item.dwqch
                      

                        this.ywdata.tradeInfo.brokerInfo.grqch = item.grqch
                        this.ywdata.tradeInfo.brokerInfo.lxdh = item.lxdh
                        this.ywdata.tradeInfo.brokerInfo.zjhm = item.zjhm
                    }
                });
                res.jd_gr.forEach(item=>{
                    if(item.qllb=='所有权'){
                        let obj = {
                            grqch:"",
                            js: "乙方",
                            lxdh:"",
                            zjhm:"",
                            zjlb:"居民身份证",
                        }
                        obj.grqch = item.grqch
                        obj.zjhm = item.zjhm
                        obj.lxdh = item.lxdh
                        this.ywdata.tradeInfo.partAs.push(obj)
                    }
                })
                this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res=>{
                     this.ywdata.tradeInfo.contactPerson.grqch = res.fddbr.grqch
                     this.ywdata.tradeInfo.contactPerson.lxdh = res.fddbr.lxdh
                     this.ywdata.tradeInfo.contactPerson.zjhm = res.fddbr.zjhm
                     this.ywdata.tradeInfo.unitInfo.lxxxdz = res.dz
                     
                })
                
                this.show = false
           })
       },
       compressImg(item, id) {
            if (item.zjlj && id == 0) {
                let a = item.zjlj;
                a = a.split(".jpg")[0];
                return a + "_slt.jpg";
            } else {
                return item.zjlj;
            }
        },
        addGrFn(){
            let obj = {
                grqch:"",
                js: "甲方",
                lxdh:"",
                zjhm:"",
                zjlb:"居民身份证",
            }
            this.ywdata.tradeInfo.partBs.push(obj)
        },
        delGrFn(gr,index){
            this.ywdata.tradeInfo.partBs.splice(index,1);
        },
        btnTypeFn(){
          
                this.btnType = {
					backFn:'否',
					btns:[
                        {
							str: `提交`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    if(this.ywdata.tradeInfo.other.ZJFWNR.indexOf('其他')>=0){
                                        this.ywdata.tradeInfo.other.YJXGGDOTHER=false
                                    }else{
                                        this.ywdata.tradeInfo.other.YJXGGDOTHER=true
                                    }
                                    this.ywdata.tradeInfo.other.ZJFWNR = this.ywdata.tradeInfo.other.ZJFWNR.toString()
                                   this.$http.post('/v2/business/create/direct',this.ywdata).then(res=>{
                                    this.$message.success('提交成功')
                                    this.$router.push({path:"/jjht_lb"})
                                   })
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						},
					
					]
			    }
        
			
		},
        fujian(){
            this.$api.getZjList({ ywbh: this.$route.query.zjhtywbh }).then(res=>{
                this.fileList = res.total
            })
        },
    },
}
</script>

<style lang="scss" scoped>
.font{
    font-size: 16px;
    span{
        text-decoration:underline;
        margin-left: 5px;
        margin-right: 5px;
    }
}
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
.info-file{
    padding: 12px;
    min-height: 126px;
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-wrap: wrap;
    .img-show{
        width: 102px;
        height: 102px;
        margin-right: 10px;
        margin-top: 10px;
        position: relative;
        .show-img-item{
            width: 100%;
            height: 100%;
        }
        
    }
                
              
}
.tool-btn-div{
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -4px;
		padding:2px 0px 0 ;
	}
</style>