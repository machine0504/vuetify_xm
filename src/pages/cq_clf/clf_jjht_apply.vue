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
                            <div  v-for='(gr,index) in ywdata.tradeInfo.partAs' :key="index+'jiafang'">
                                <div class="tool-btn-div" v-if=" ywdata.tradeInfo.partAs.length>1">
                                        <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                </div>
                                <v-row class="pa-0 ma-0"  >
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch'  auto-grow label="姓名" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.zjhm'  auto-grow label="身份证号码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh'  auto-grow label="电话号码"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                    <v-card outlined >
                        <bit-title :title="'录入联系人信息'">
                        </bit-title>
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.legalRepresentativeInfo.grqch'  auto-grow label="姓名" ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.legalRepresentativeInfo.zjhm'  auto-grow label="身份证号码" ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywdata.tradeInfo.legalRepresentativeInfo.lxdh'  auto-grow label="电话号码"></bit-input></v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                         <bit-title title="卖方信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row v-for='(gr,index) in ywdata.tradeInfo.partBs' :key="index+'yifang'" class="pa-0 ma-0"  >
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
                <v-tab-item :eager='false' value="tab_hetong" key="tab_hetong">
                   
                </v-tab-item>
  
				<v-tab href="#tab_FUJIAN" key="tab_FUJIAN">
                    <span>附件信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_FUJIAN" key="tab_FUJIAN">
                     <div class="bit-title">
                         <bit-title title="附件信息"></bit-title>
                    </div>
                    <div class='info-file'>
                            <div class='img-show' v-for="(item,index) in ywdata.fileInfos" :key="'img'+index">
                                <img class='show-img-item'    :src="'data:image/jpeg;base64,'+item.base64" />
                            </div>
                        </div>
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
export default {
    name:'clf_jjht',
    components:{
        btn
    },
    data(){
        return {
			versionType: window.baseConfig.versionType,
            formRules,
            tab:'',
            jjhtlv:[],
            ywdata:{},
            show:true,
            fwnr:['提供房屋信息和签约机会',
                  '实地看房',
                  '协助查看房屋权属证明文件，促成甲乙双方达成交易意向',
                  '根据《中华人民共和国民法典》等法律、法规，为甲方、乙方提供与房屋买卖相关的法律法规、政策等信息咨询',
                  '协助甲方、乙方完成《重庆市房屋买卖合同》网上签约及合同备案',
                  '协助办理解押、抵押贷款等手续',
                  '协助办理房屋交易资金监管手续',
                  '协助办理不动产转移登记手续',
                  '协助办理房屋交接手续',
                  '其他（详见中介合同）',
            ],
            fywtywbh:"",
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            btnType:{}
        }
    },
    async mounted(){
        this.fywtywbh = this.$route.query.fywtywbh
        this.intInfo()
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
                            dwqch:'',
                            lxxxdz:"",
                            zjhm:"",
                            yyzz:''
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
                        partAs:[
                            {
                                grqch:"",
                                js: "甲方",
                                lxdh:"",
                                zjhm:"",
                                zjlb:"居民身份证",
                            }
                        ],
                        partBs:[],
                        partaAgents:null,
                        partbAgents:null,
                        other:{}
                    },
                }
                res.zjr.forEach(item => {
                    if(item.grlb=='代理人'){
                        this.ywdata.tradeInfo.unitInfo.dwqch = item.dwqch
                        this.ywdata.tradeInfo.unitInfo.dwqch = item.dwxx.zjhm
                        this.ywdata.tradeInfo.unitInfo.yyzz = item.dwxx.zjhm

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
                        this.ywdata.tradeInfo.partBs.push(obj)
                    }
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
            this.ywdata.tradeInfo.partAs.push(obj)
        },
        delGrFn(gr,index){
            this.ywdata.tradeInfo.partAs.splice(index,1);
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
                                   
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						},
					
					]
			    }
        
			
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