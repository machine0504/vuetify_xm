<template>
    <div class="page" v-if='!show'>
        <div  class='page-content-two' >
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
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row v-for='(gr,index) in ywdata.tradeInfo.partAs' :key="index+'jiafang'" class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' disabled auto-grow label="姓名" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.zjhm' disabled auto-grow label="身份证号码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' disabled auto-grow label="电话号码"></bit-input></v-col>
                                </v-row>
                            </div>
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
                    <div class="bit-title">
                        <bit-title title="中介服务内容"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <!-- <v-row class="pa-0 ma-0"  >
                                   <v-select
                                    v-model="ywdata.tradeInfo.other.ZJFWNR_SPLIT"
                                    :items="fwnr"
                                    :menu-props="{ maxHeight: '400' }"
                                    multiple
                                    disabled
                                    ></v-select>
                                </v-row> -->
                                {{ywdata.tradeInfo.other.ZJFWNR_SPLIT.toString()}}
                            </div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                        <bit-title title="中介服务时间"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>丙方提供的中介服务自<span>{{ywdata.tradeInfo.other.ZJFWKS}}</span>时起,至房屋交付之日止</div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                        <bit-title title="佣金相关规定"></bit-title>
                    </div>
                    <v-card outlined v-if="ywdata.tradeInfo.other.YJXGGDOTHER=='true'">
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>详见中介合同</div>
                        </v-card-text>
                    </v-card>
                    <v-card outlined v-if="ywdata.tradeInfo.other.YJXGGDOTHER=='false'">
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>丙方依法促成甲方,乙方双方当事人签订买卖合同后,
                            当事人应当于<span>{{ywdata.tradeInfo.other.YJXGGD_YJFKSJ?ywdata.tradeInfo.other.YJXGGD_YJFKSJ:'/'}}</span>日前或<span>{{ywdata.tradeInfo.other.YJXGGD_YJFKTJ?ywdata.tradeInfo.other.YJXGGD_YJFKTJ:'/'}}</span>向丙方支付中介服务费,
                            其中:
                            (1)甲方应向丙方支付房屋成交价的<span>{{ywdata.tradeInfo.other.YJXGGD_JFFWFBL}}</span> %作为中介服务费,即人民币 <span>{{ywdata.tradeInfo.other.YJXGGD_JFFWFJE}}</span>元整(大写:<span>{{ywdata.tradeInfo.other.chineseA}}</span>);
                            (2)乙方应向丙方支付房屋成交价的<span>{{ywdata.tradeInfo.other.YJXGGD_YFFWFBL}}</span> %作为中介服务费,即人民币:<span>{{ywdata.tradeInfo.other.YJXGGD_YFFWFJE}}</span>  元整(大写:<span>{{ywdata.tradeInfo.other.chineseB}}</span>)</div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                        <bit-title title="各方权利义务"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>详见中介合同</div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                        <bit-title title="违约责任"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>详见中介合同</div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                        <bit-title title="争议的解决方式"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>{{ywdata.tradeInfo.other.ZYJJFS}}</div>
                        </v-card-text>
                    </v-card>
                     <div class="bit-title">
                        <bit-title title="其他的约定事项"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                           <div class='font'>详见中介合同</div>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <template v-for="(ht, index) in nohtyl">
                    <template >
                        <v-tab :href="`#tab_htylno_${index}`" :key="'index_htylno' + index">
                            <span>{{ht.mc}}</span>
                        </v-tab>
                        <v-tab-item :eager='true'  :value="`tab_htylno_${index}`" :key="'index_htylno' + index">
                            <template v-if="ht.lj.indexOf('editContractCol') != -1">
                                <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htylno_${index}`"></htcol>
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
        </div>
        

        
     
    </div>
  

</template>

<script>

import preview from "@/components/preview/vue-photo-preview.js";
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import Vue from "vue";
import "@/components/preview/skin.css";
var options = {
  fullscreenEl: false, //关闭全屏按钮
};
Vue.use(preview, options);
export default {
    name:'clf_jjht',
    components:{htyl,htwh,htcol},
    data(){
        return {
			versionType: window.baseConfig.versionType,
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
            nohtyl:[]
        }
    },
    async mounted(){
        this.intInfo()
        this.getFileInfo()
    },
   
    methods:{
       intInfo(){
        this.$http.get('/v2/business/query/contract/ywbh?ywbh='+this.$route.query.ywbh).then(res=>{
            this.ywdata = res
            this.show = false
        })
       },
       getFileInfo(){
        this.$api.queryhtpage({ywbh: `${this.$route.query.ywbh}`,dqwqlb:'所有权',ydjd:'已登',sfkbj:1}).then(res=>{
            this.nohtyl = res.htyl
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
</style>