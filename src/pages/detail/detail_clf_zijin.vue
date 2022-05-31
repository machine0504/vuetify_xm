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
                <v-tab-item :eager='showTabItem' value="tab_budongchan" key="tab_budongchan">
                    <div class="bit-title">
                        <bit-title title="不动产-基本信息"></bit-title>
                    </div>
                    <v-form ref="form_xiangmu" lazy-validation >
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row v-for='f in data.yd_f.zhlist[0].hlist' :key='f.hdjdydm' class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="登记单元代码" 
                                v-model="f.hdjdydm"
                                :rules="formRules.length(28)"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="坐落" 
                                v-model="f.zl"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="建筑结构" 
                                v-model="f.jzjg"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="规划用途" 
                                v-model="f.ghyt"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="房屋类型" 
                                v-model="f.fwlx"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="户型结构" 
                                v-model="f.hxjg"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="建筑面积"
                                    suffix="㎡"
                                v-model="f.jzmj"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="套内建筑面积"
                                suffix="㎡"
                                v-model="f.tnjzmj"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input
                                disabled
                                auto-grow 
                                label="所在层"
                                v-model="f.qsc"
                            ></bit-input>
                        </v-col>
                        </v-row>
                    </v-card-text>
                    </v-card>
                   
                    </v-form>
                </v-tab-item>

                <v-tab href="#tab_danwei"  key="tab_danwei" title="单位/个人">
					<span>单位/个人</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                    <!-- <div class="bit-title">
                        <bit-title title="监管银行"></bit-title>
                    </div>
                    
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0" >
                            <bit-input disabled auto-grow  label="监管银行名称" v-model="jianguan.dwqch"></bit-input>
                        </v-row>
                    </v-card-text>
                    </v-card> -->

                    <div class="bit-title">
                        <bit-title title="卖方"></bit-title>
                    </div>
                  
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <!-- 2022-03-08 取已登个人单位 -->
                        <div v-for='jd in data.yd_gr'   :key='jd.zjhm'>
                        <v-row v-for='(gr,indext) in  jd.grxx' :key="gr.zjhm+indext"    class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="姓名" v-model="gr.grqch"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="证件名称" v-model="gr.zjlb"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="证件号码" v-model="gr.zjhm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="电话号码" v-model="gr.lxdh"></bit-input>
                            </v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                            </v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                 <bit-input disabled auto-grow  label="联系地址" v-model="gr.dz"></bit-input>
                            </v-col>
                        </v-row>
                        </div>
                    </v-card-text>
                    </v-card>

                     <div class="bit-title">
                        <bit-title title="买方"></bit-title>
                    </div>
                  
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <div v-for='(jd,index) in data.jd_gr'  :key="jd.zjhm+index">
                            <!-- 2022-03-08取将登个人信息就可以了 -->
                        <v-row  v-for='(gr,indext) in  jd.grxx' :key="gr.zjhm+indext" class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="姓名" v-model="gr.grqch"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="证件名称" v-model="gr.zjlb"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="证件号码" v-model="gr.zjhm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="电话号码" v-model="gr.lxdh"></bit-input>
                            </v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                            </v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                 <bit-input disabled auto-grow  label="联系地址" v-model="gr.dz"></bit-input>
                            </v-col>
                        </v-row>
                        </div>
                    </v-card-text>
                    </v-card>
                   
                </v-tab-item>

                <v-tab href="#tab_zijin"  key="tab_zijin" title="资金监管">
					<span>资金监管</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zijin" key="tab_zijin">
                    <div class="bit-title">
                        <bit-title title="资金监管"></bit-title>
                    </div>
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row v-if='data.zjjg.jgxx&&data.zjjg.ydzhxx&&data.zjjg.jdzhxx' class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <v-autocomplete
                                    :items="yinhangArrtext"
                                    dense
                                    chips
                                    no-data-text='搜索不到相关数据'
                                    label="监管银行：" 
                                    :disabled='!canEdit'
                                    v-model="data.zjjg.jgxx.dwqch"
                                ></v-autocomplete>
                            <!-- <bit-autocomplete
                                 :disabled='!canEdit'
                                label="托管银行"
                                placeholder='请输入托管银行'
                                auto-grow
                                v-model="data.zjjg.jgxx.dwqch"
                                :items="dwQuery"
                                itemText="dwqch"
                                itemValue="dwqch"
                                ></bit-autocomplete> -->
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input
                                :disabled='!canEdit'
                                auto-grow 
                                uppercase
                                label="监管金额" 
                                suffix="元"
                                v-model="data.zjjg.jgxx.cjjg"
                            ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    disabled
                                    label="监管账号户名" 
                                    v-model="data.zjjg.jgzhmc"
                                    auto-grow
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    disabled
                                    label="监管账号" 
                                    v-model="data.zjjg.jgzzh"
                                    auto-grow
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    disabled
                                    label="监管账号余额" 
                                    v-model="data.zjjg.zzhye"
                                    auto-grow 
                                    uppercase
                                    suffix="元"
                                ></bit-input>
                            </v-col>
                            <v-col v-if='!isChongQing' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    disabled
                                    label="利息金额" 
                                    v-model="data.zjjg.lxje"
                                    auto-grow 
                                    uppercase
                                    suffix="元"
                                ></bit-input>
                            </v-col>
                            
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                   :disabled='!canEdit'
                                    label='卖方开户名称'
                                    v-model="data.zjjg.ydzhxx.grqch"
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    :disabled='!canEdit'
                                    label='卖方储蓄卡号'
                                    v-model="data.zjjg.ydzhxx.yhzh"
                                    :message="'此结算账户用于卖方在资金监管业务正常完结时收取监管资金'"
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                 <!-- <v-autocomplete
                                    :disabled='!canEdit'
                                    label='卖方开户银行:'
                                    v-model="data.zjjg.ydzhxx.khyh"
                                    :items="yinhangselect"
                                    dense
                                    chips
                                    no-data-text='搜索不到相关数据'
                                    :hint="'此结算账户用于卖方在资金监管业务正常完结时收取监管资金'"
                                    persistent-hint
                                ></v-autocomplete> -->
                                <bit-input
                                    :disabled='!canEdit'
                                    label='卖方开卡银行'
                                    v-model="data.zjjg.ydzhxx.khyh"
                                    
                                ></bit-input>
                            </v-col>
                            
                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    :disabled='!canEdit'
                                    label='买方开户名称'
                                    v-model="data.zjjg.jdzhxx.grqch"
                                ></bit-input>
                            </v-col>
                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input
                                    :disabled='!canEdit'
                                    label='买方储蓄卡号'
                                    v-model="data.zjjg.jdzhxx.yhzh"
                                    :message="'此结算账户用于买方向监管账户划付监管资金，以及监管中止或撤销时接收回退的监管资金'"
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <!-- <v-autocomplete
                                    class='select_auto'
                                    :disabled='!canEdit'
                                    label='买方开户银行:'
                                    v-model="data.zjjg.jdzhxx.khyh"
                                    :hint="'此结算账户用于买方向监管账户划付监管资金，以及监管中止或撤销时接收回退的监管资金'"
                                    :items="yinhangselect"
                                    dense
                                    chips
                                    no-data-text='搜索不到相关数据'
                                    persistent-hint
                                ></v-autocomplete> -->
                                <bit-input
                                    :disabled='!canEdit'
                                    label='买方开卡银行'
                                    v-model="data.zjjg.jdzhxx.khyh"
                                   
                                ></bit-input>
                                
                            </v-col>
                            <v-col v-if="ywdy.hddy.sjywmc.indexOf('退款')>0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    :disabled='!canEdit'
                                    label='退款金额'
                                    v-model="tuikuanjine"
                                    suffix="元"
                                ></bit-input>
                            </v-col>
                            
                           
                        </v-row>
                    </v-card-text>
                    </v-card>
                </v-tab-item>

              
                <!-- 委托协议 -->
			<template  v-for="(ht, index) in ht">
				<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
					<span>{{ht.mc}}</span>
					<!-- //<span class="bit-hidden">{{initTabFn(`tab_ht_1`)}}</span> -->
				</v-tab>
				<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
					<template >
						<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
					</template>
				</v-tab-item>
			</template>

            <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
                <span>附件</span>
            </v-tab>
            <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                
            <div v-if="zjlbData.length>0" class="modules-content" >
                <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
                <up-load  :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
            </div>
    
            </v-tab-item>

            <v-tab v-if="ywdy.hddy.sjywmc.indexOf('退款')<0"  href="#tab_xgfujian"  key="tab_xgfujian" title="相关附件">
                <span>买卖业务附件</span>
            </v-tab>
            <v-tab-item :eager='showTabItem' value="tab_xgfujian" key="tab_xgfujian">
                
            <div v-if="xiangguan.length>0" class="modules-content" >
                <up-load  :ywbh="ywbh" :uploadAble="false" :zjlbData="xiangguan"></up-load>
            </div>
            <div v-else>买卖业务未上传相关附件</div>
            </v-tab-item>
            </v-tabs>

        </div>
        
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'||ywdy.hddy.hdmc=='发起结算'||ywdy.hddy.hdmc=='结算一审'||ywdy.hddy.hdmc=='结算二审'" :btnType="btnType"></btn>

        <xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>

        
        <v-dialog v-model="jiesuan" max-width="99%">
			<v-card v-if="jiesuan">
				<v-card-title class="headline">
					权证号校验
				</v-card-title>
				<v-card-text >
					<div>
                       <qzhSearch ref='qzhSearch' :showNew='false'  @qzhSearchClicj='searchClick' :date="'2022'" :showbtn='false'  :anniu="'发起结算'"  ></qzhSearch>
                    </div>
				</v-card-text>
				<v-card-actions>
					<!-- v-if="ywxh!=21418&&ywxh!=80039" -->
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'  color="#f54743" rounded
					@click="jiesuan=false;qzh=''">
						取消
					</v-btn>
                    <v-btn  class='tijiaoanniu'  color="#f54743" rounded
					@click="jiesuanclick">
						确定
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>

        <template>
        <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
            <v-card>
            <v-card-title></v-card-title>
            <v-card-text style="padding: 0 10px;">
                <div v-for="(ls,index) in jyzjls" :key="index" style="background-color: #e5f3fe !important;color: #2196f3 !important;font-size: 16px;padding: 10px;margin-bottom: 16px;border-radius: 4px;">
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易金额：</v-col>
                    <v-col cols="7" class="text-right">{{ls.xzhbqfs}}元</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易时间：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jyfqsj}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易类型：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jylx}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易状态：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jyzt}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">银行流水号：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jylsh}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">资金性质：</v-col>
                    <v-col cols="7" class="text-right">{{ls.sfzjlb}}</v-col>
                </v-row>
                <v-row cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易渠道：</v-col>
                    <v-col cols="7" class="text-right">{{ls.zjly}}</v-col>
                </v-row>
                </div>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions style="display: flex;justify-content: center;">
                <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
            </v-card-actions>
            </v-card>
        </v-dialog>
        </template>
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';

import { formRules } from "@/common/validate-rules.js";
import upLoad from '@/components/uploads/zjdata';
import xuanfukuang from '@/components/XuanFuKuang/index.vue';
import htyl from '@/pages/pdfView/pdfView.vue';
import {http_no_response} from '@/common/http'
import qzhSearch from '@/components/qzhSearch/qzhSearch'

export default {
    components: { btn,upLoad,xuanfukuang,htyl,qzhSearch},
    name:'detail_clf_zijin',
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh

        this.$loading.show()

        await this.getYwdy()
        await this.initHT()
        // if(this.ywxh!=this.data.ywxh){
        //     this.$router.replace(`/detail_clf_zijin?ywbh=${this.ywbh}&ywxh=${this.data.ywxh}`)
        // }

        this.getfujian()
        this.getDwListByDwlb()
        this.getDwSelect()
        this.$loading.show()
        
       
        this.$loading.show()
        if(this.isChongQing){
            this.needQianZi = true
        }else{
            this.needQianZi = false
        }
        //需要电子签名签章且是首活动
        if(this.ywdy.hddy.hdwzh == "首活动"&&this.needQianZi){
            this.newQianZi(()=>{
                this.getdata(()=>{
                    this.btnTypeFn()
                })
            })
        }else{
            this.getdata(async ()=>{
                if(this.ywdy.hddy.hdwzh == "首活动"){
                    this.acceptObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
                    await this.getRight()
                }
                this.btnTypeFn()
            })
        }
    },
    data(){
        return {
            ifShow:true,
            ywdy:{
                hddy:{}
            },

            tab:'',
            nameExit,

            ywbh:'',
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            beihai: window.baseConfig.versionType.indexOf('北海') != -1,

            showTabItem:false,

           
           
            canEdit:false,
            data:{},

            btnType:{},

         
            formRules,
       
            zjlbData:[],
            fujianshowbox:false,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pianqu:[],
            zipianqu:[],

            churang:[],
            shourang:{},
            jianguan:{},

            jianguantext:"自愿接受资金监管",

            jgyhData:[],

            qianZhangObj:{},
            qianziobj:{},
            ht:[],
            jiesuan:false,
            qzh:'',

            lsShow:false,
            jyzjls:[],
            yinhangArrtext:[],

            qzIsBegin:{},
            
            //当前用户是否同意与全部用户是否同意
            submitISshow:false,
            loginUser:false,
            
            //是否需要电子签名签字
            needQianZi:true,

            grlb:'',
            sfyd:"",
            //判断经纪人是否开始进行签字或者进行分享同意阶段
			acceptObj:{},

            yinhangselect:[],
            //买卖业务附件
            xiangguan:[],
            tuikuanjine:'',
        }
    },
    methods:{
        //查询单位数据
        dwQuery(e){
            console.log(e)
            let textarr = []
            if(e==''||e==undefined||e==null){
                textarr = JSON.parse(JSON.stringify( this.jgyhData))
            }else{
                textarr = this.jgyhData.filter(item=>{
                    return item.dwqch.indexOf(e)>=0
                })
               
            }
            if(textarr.length==0){
                return this.jgyhData
            }else{
                return textarr
            }
            
        },
        getBuyFile(){
            this.$api.getZjList({ ywbh: this.data.glywbh }).then(res=>{
                this.xiangguan =  res.total
                this.xiangguan = this.xiangguan.filter(file=>{
                    return  file.uploadList.length && file.uploadList.length>0
                })
            })
        },
        //获取业务数据
        getdata(callback){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(async rest=>{
                let res = rest
                if(this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
                    res = await this.$api.queryDetailData({ywbh:res.ssywbh})
                }
                this.data = res
                if(this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
                    this.tuikuanjine = this.data.zjjg.zzhye - this.data.zjjg.jgxx.cjjg 
                }
              
                //这里获取一下买卖业务附件
                this.getBuyFile()
                if(this.data.zjjg.jgzzh!=''&&this.data.zjjg.jgzzh!=null&&this.data.zjjg.jgzzh!=undefined){
                    this.canEdit = false;
                    this.showTabItem = false
                }
                this.grlb = ''
                this.sfyd = ''
                //判断当前登录人的个人类别和是否已登
                this.data.jd_gr.forEach(jd=>{
                    jd.grxx.forEach(jd_gr=>{
                        if(jd_gr.grqch==this.grInfo.grqch&&jd_gr.zjhm==this.grInfo.zjhm){
                            this.sfyd = '将登'
                            this.grlb = jd_gr.grlb
                        }
                    })
                })

                this.data.yd_gr.forEach(yd=>{
                    yd.grxx.forEach(yd_gr=>{
                        if(yd_gr.grqch==this.grInfo.grqch&&yd_gr.zjhm==this.grInfo.zjhm){
                            this.sfyd = '已登'
                            this.grlb = yd_gr.grlb
                        }
                    })
                })
                if(callback){
                    callback()
                }
            })
        },
        //获取同意信息数据
        getRight(){
            return new Promise((resolve)=>{
                this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res=>{
                    this.submitISshow = true
                    res.items.forEach(gr=>{
                        if(gr.grqch==this.grInfo.grqch&&gr.zjhm==this.grInfo.zjhm){
                            if(gr.qlrsfty=='同意'){
                                this.loginUser = true
                            }
                        }
                        if(gr.qlrsfty!='同意'){
                            this.submitISshow = false
                        }
                    })
                   
                    resolve()
                })
            })
        },
        //如果签章签字开始了再调用上传电子文件上传
		async newQianZi(callback){
                this.qzIsBegin =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
                if(this.qzIsBegin.isExist){
                    this.canEdit = false;
                    await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
				    this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
				    await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
                }
			if(callback){
			    callback()
			}
		},
        //确认信息无误以后可以调用此方法开始电子签名
        async BeginnewQianZi(callback){
                await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
                this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
			if(callback){
			    callback()
			}
		},
        //获取合同信息
        initHT(){
			this.$loading.show()
			return new Promise((resolve,reject)=>{
                this.$api.queryhtpage({ywbh: `${this.ywbh}`}).then(res=>{
				    this.ht = res.htyl
				    this.$loading.hide()
				    resolve()
			    })
			})
			
		},
        //获取资金银行下拉列表
        getDwSelect(){
            this.$http.get('/query/list/bank?name=银行').then(res=>{
                this.yinhangselect = []
                res.forEach(yinhang=>{
                    this.yinhangselect.push(yinhang.name)
                })
            })
        },
        //获取资金监管银行
		getDwListByDwlb(){
			 this.$api.getDwListByDwlb({dwlb:'监管银行'}).then(async res=>{
				this.jgyhData = [{dwqch:'请选择监管银行',khyh:'请选择监管银行',dwxh:''},...res];
                this.yinhangArrtext = []
                this.jgyhData.forEach(item=>{
                    this.yinhangArrtext.push(item.dwqch)
                })
			})
		},
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
             this.zjlbData = []
        },
        getYwdy() {
            return new Promise((resolve,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                    this.ywdy = res;
                    if (this.ywdy.ywxl.length == 0) {
                        this.ywdy.ywxl.push(this.ywdy.ywdy);
                    }
                    if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                        this.canEdit = true;
                        this.showTabItem = true
                        if(this.ywdy.hddy.llywmc.indexOf('注销')>=0||this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
                            this.canEdit = false;
                        }

                        
                    } else {
                        this.canEdit = false;
                    }
                    resolve()
                });
            })
        },
        //确认结算
        jiesuanpost(){
            this.$loading.show()
            //校验是否完成过户
            http_no_response.get(`/validate/${this.ywbh}/${this.qzh}`).then(res=>{
                if(res.data.data){
                    this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(rest=>{
                        this.$loading.hide()
                        this.$message.success("发起结算成功!");
                        this.$bit.router.replace("/index");
                    })
                }else{  
                    this.$loading.hide()
                    this.jiesuan = false
                    this.$confirm(res.data.msg,[{text:'确定',onPress:()=>{}}])
                    this.qzh = ''
                       
                }
            })
        },
        searchClick(string){
            this.qzh = string
            this.jiesuanpost()
        },
        jiesuanclick(){
            this.$refs.qzhSearch.serach()
        },
        btnTypeFn(){
            //如果电子签名签章已经开始就不允许修改内容
            if(this.qzIsBegin.isExist){
                this.canEdit = false;
            }
            
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"){
                //如果是变更业务
                if(this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
                    this.btnType = {
                        backFn:'否',
                        tip: `请确认以上信息,如实无误!`,
                        btns:[{str: `发起退款`,color: '#FF9652',backFn:'否',fn: async () =>{
                             this.$loading.show()
                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                await this.$loading.hide();
                                await this.$message.success("成功!");
                                this.$bit.router.replace("/index");
                            })
                        }} ]
                    }
                    this.$loading.hide()
                    this.ifShow = false
                    return false
                }
                //如果是变更且未开始电子签名签章任务
                if(this.ywdy.hddy.llywmc.indexOf('变更')>=0&&!this.qzIsBegin.isExist&&this.needQianZi){
                    this.canEdit = true;
                    this.changgebtnTypeFn()
                    return false
                }
                if(this.ywdy.hddy.llywmc.indexOf('变更')>=0&&!this.needQianZi&&this.acceptObj.yjnr!='1'){
                    this.canEdit = true;
                    this.changgebtnTypeFn()
                    return false
                }
                if(this.ywdy.hddy.llywmc.indexOf('注销')>=0&&(!this.qzIsBegin.isExist&&this.needQianZi)){
                   this.changgebtnTypeFn()
                   return false
                }
                if(this.ywdy.hddy.llywmc.indexOf('注销')>=0&&(!this.needQianZi&&this.acceptObj.yjnr!='1')){
                   this.changgebtnTypeFn()
                   return false
                }
                //先判断是否拥有监管资金子账号 没有则显示获取按钮  判断是否为注销业务  注销业务直接开始签字
                if(this.data.zjjg.jgzzh!=''&&this.data.zjjg.jgzzh!=null&&this.data.zjjg.jgzzh!=undefined){
                    //判断是否需要电子签名签字 不需要电子签名签字 就走系统的同意流程
                    if(!this.needQianZi){
                        //判断是否所有人都同意
                        if(this.submitISshow){
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'&&this.data.zjr.length<=0){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[{str: `提交给监管保证机构`,color: '#FF9652',backFn:'否',fn: async () =>{this.QianZiSubmitFn()}} ]
                                }
                            }
                            if(this.grInfo.dwinfo.dwlb=='经纪企业'&& this.data.zjr.length>0){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[{str: `提交给监管保证机构`,color: '#FF9652',backFn:'否',fn: async () =>{this.QianZiSubmitFn()}} ]
                                }
                            }
                        }else{
                            if(this.grInfo.dwinfo.dwlb=='经纪企业'&& this.data.zjr.length>0){
                               this.shareCodeBtnFn()
                            }
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                //判断当前登录人是否同意 同意则展示分享二维码签字 如果为不同意的状态则展示同意按钮
                                if(this.loginUser){
                                    this.shareCodeBtnFn()
                                }else{
                                    this.btnType = {
                                        tip: `请确认以上信息,如实无误!`,
                                        btns:[{
                                                str: `同意`,color: '#FF9652',backFn:'否',fn: async () =>{
                                                    //await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'准所有权',grlb:this.grlb}).then(async res4=>{
                                                            await this.$loading.hide();
                                                            await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
                                                                await this.$bit.router.replace('/list_history');
                                                            }}])
                                                        })
                                                    //})
                                                }
                                            }]
                                    }
                                }
                            }
                        }
                    }else{
                        //判断签字是否完成且判断是否需要第三方签字
                        if(!this.qianziobj.isFinish){
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    backFn:'否',
                                    btns:[
                                        {
                                            str: `分享签字二维码`,
                                            color: '#FF9652',
                                            fn: async () =>{
                                                let shareConfig={
                                                        config1: `扫码前往电子签字页面:`,
                                                        config2: '有待签署的文件',
                                                        config11: '业务编号:',
                                                        config22: this.ywbh,
                                                        config3: `请您确认签字信息是否无误`
                                                        }
                                                this.$bit.shareCodeFn(shareConfig, '/qianziiframe', `ywbh=${this.ywbh}`,false)
                                            }
                                        },
                                        {
                                            str: `前往电子签字页面`,
                                            color: '#FF9652',
                                            fn: async () =>{
                                                this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                            }
                                        },
                                    ]
                                }
                            }else if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    backFn:'否',
                                    btns:[
                                        {
                                            str: `分享签字二维码给买卖双方`,
                                            color: '#FF9652',
                                            fn: async () =>{
                                                let shareConfig={
                                                        config1: `扫码前往电子签字页面:`,
                                                        config2: '有待签署的文件',
                                                        config11: '业务编号:',
                                                        config22: this.ywbh,
                                                        config3: `请您确认签字信息是否无误`
                                                        }
                                                this.$bit.shareCodeFn(shareConfig, '/qianziiframe', `ywbh=${this.ywbh}`,false)
                                            }
                                        },
                                    ]
                                }
                            }
                            
                        }else{
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'&&(this.data.zjr.length<=0||this.ywdy.hddy.llywmc.indexOf('注销')>=0)){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[{str: `提交给监管保证机构`,color: '#FF9652',backFn:'否',fn: async () =>{this.QianZiSubmitFn()}} ]
                                }
                            }

                            if(this.grInfo.dwinfo.dwlb=='经纪企业'&& this.data.zjr.length>0){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[{str: `提交给监管保证机构`,color: '#FF9652',backFn:'否',fn: async () =>{this.QianZiSubmitFn()}} ]
                                }
                            }
                        }
                    }
                }
                else{
                    this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        backFn:'否',
                        btns:[
                            {
                                str: `保存信息`,
                                color: '#FF9652',
                               
                                fn: async () =>{
                                    this.$loading.show()
                                    this.jgyhData.forEach(item=>{
                                        if(item.dwqch == this.data.zjjg.jgxx.dwqch){
                                             this.data.zjjg.jgxx.dwxh = item.dwxh
                                        }
                                    })
                                    
                                    this.$api.saveData(this.data).then(res=>{
                                        this.$message.success('保存信息成功')
                                        this.$loading.show()
                                        this.getdata(()=>{
                                            this.$loading.show()
                                            this.btnTypeFn()
                                        })
                                    })
                                }
                            },
                            {tip: `请确认以上信息,如实无误!`,
                                str: `生成监管子账号`,
                                color: '#FF9652',
                                fn: async () =>{
                                this.$confirm('监管子账号生成后，将不能随意更改买卖双方银行账号信息，确认继续操作吗？',[ 
                                    {
                                        text:'取消',
                                        onPress:()=>{
                                        }
                                    },
                                    {
                                        text:'确定',
                                        onPress:()=>{
                                            this.$loading.show()
                                            this.$api.getXnzzh({ywbh: this.ywbh}).then(res=>{
                                                this.$message.success('生成监管子账号成功')
                                                this.$loading.show()
                                                //生成监管子账号之后再发起签章签字任务
                                                if(this.needQianZi){
                                                    this.BeginnewQianZi(()=>{
                                                        this.$loading.show()
                                                        this.getdata(()=>{
                                                            this.$loading.show()
                                                            this.btnTypeFn()
                                                        })
                                                    })
                                                }else{
                                                    //不需要电子签名签字就保存个信息为1
                                                    this.$loading.show()
                                                    this.getdata(async ()=>{
                                                         await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"add",yjnr:'1'})
                                                        this.$loading.show()
                                                        this.btnTypeFn()
                                                    })
                                                }
                                            })
                                        }
                                    },
                                ])
                                }
                            },
                           
                        ]
                    }
                }
            }else if(this.ywdy.hddy.hdmc == "发起结算"){
                if(this.data.zjjg.zzhye==0||this.data.zjjg.zzhye==null||this.data.zjjg.zzhye==undefined||this.data.zjjg.zzhye==''){
                    this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        backFn:'否',
                        btns:[
                            {
                                str: `发起结算`,
                                color: '#607d8b',
                                fn: async () =>{
                                    this.$confirm('监管子账号当前余额为0，无法发起结算',[{
                                        text:'确定',
                                            onPress:()=>{
                                            
                                            }
                                    }])
                                
                                }
                            },
                        ]
                    }
                }else if(this.data.zjjg.zzhye!=this.data.zjjg.jgxx.cjjg){
                    if(this.data.zjjg.zzhye>this.data.zjjg.jgxx.cjjg){
                        this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        backFn:'否',
                        btns:[
                            {
                                str: `退款`,
                                color: '#607d8b',
                                fn: async () =>{
                                   this.$loading.show()
                                    let tk = {
                                        ywxh:'800150',
                                        hd:{ywxlxh:'800140'}
                                    }
                                    let zjjg = await this.$api.queryDetailData({ ywbh: this.ywbh })
                                    tk.jd_gr = zjjg.jd_gr
                                    tk.jd_ql =zjjg.jd_ql
                                    tk.yd_f = zjjg.yd_f
                                    tk.yd_gr = zjjg.yd_gr
                                    tk.zjr = zjjg.zjr
                                    tk.zjjg = zjjg.zjjg
                                    tk.yd_ql = zjjg.yd_ql
                                    tk.ssywbh = this.ywbh
                                    this.$api.saveData(tk).then(async res=>{
                                        this.$loading.show()
                                        this.$router.push({path:'/detail_clf_zijin',query:{ywbh:res,ywxh:'800150'}})
                                    }) 
                                
                                }
                            },
                        ]
                    }
                    }else{
                        this.btnType = {
                            tip: `请确认以上信息,如实无误!`,
                            backFn:'否',
                            btns:[
                                {
                                    str: `发起结算`,
                                    color: '#607d8b',
                                    fn: async () =>{
                                        this.$confirm('监管资金异常无法发起结算',[{
                                            text:'确定',
                                                onPress:()=>{
                                                
                                                }
                                        }])
                                    
                                    }
                                },
                            ]
                        }
                    }
                    
                }
                else{
                    this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        backFn:'否',
                        btns:[
                            {
                                str: `发起结算`,
                                color: '#FF9652',
                                fn: async () =>{
                                    if(this.isChongQing){
                                        this.jiesuan = true
                                    }else{
                                        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(rest=>{
                                            this.$loading.hide()
                                            this.$message.success("发起结算成功!");
                                            this.$bit.router.replace("/index");
                                        })
                                    }
                                }
                            },
                        ]
                    }
                }
                if(this.isChongQing){
                    this.btnType.btns.push(
                    {
                        str: `申请变更数据`,
                        color: '#1E88E5',
                        fn: async () =>{
                            this.$loading.show()
                            let ywdata = {
                                hd:{}
                            }
                            ywdata.ywxh = '80250'
                            ywdata.hd.ywxlxh = '80240'
                            ywdata.ssywbh = this.ywbh
                            ywdata.businessinfo = {}
                            ywdata.businessinfo.ssywbh = this.ywbh
                            ywdata.jd_gr =  this.data.jd_gr
                            ywdata.yd_f =  this.data.yd_f
                            ywdata.yd_gr =  this.data.yd_gr
                            ywdata.zjjg =  this.data.zjjg
                            //  2022年04月29日  变更业务因为没有在zjjg节点最外层回显cjjg 与 dwxh  后端又需要这个字段数据所以单独组装保存
                            try{
                                ywdata.zjjg.cjjg =  ywdata.zjjg.jgxx.cjjg
                                ywdata.zjjg.dwxh =  ywdata.zjjg.jgxx.dwxh
                            }catch(e){

                            }
                            ywdata.zjr =  this.data.zjr
                            this.$api.saveData(ywdata).then(res=>{
                                this.$bit.router.push('/detail_clf_zijin',{ywbh:res,ywxh:'80250'});
                            })
                        }
                    }
                )
                }
            }else if(this.ywdy.hddy.hdmc == "结算一审"||this.ywdy.hddy.hdmc == "结算二审"){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    backFn:'否',
                    btns:[
                        {
                            str: `进出账流水`,
                            color: '#FF9652',
                            fn: async () =>{
                                this.$loading.show();
                                this.$http.post('/pay/queryJyzjls', { bitload: false, ywbh: this.ywbh }).then(async res => {
                                    if (res && res.ls && res.ls.length > 0) {
                                        this.jyzjls = res.ls;
                                        this.lsShow = true;
                                    } else {
                                            this.$loading.hide();
                                            this.$message.warning('未查到进出账流水信息!')
                                    }
                                })
                            
                            }
                        },
                    ]
                }
            }
            //如果电子签名签章已经开始了 就不允许修改信息了
            
            this.$loading.hide()
            this.ifShow = false
        },
        //变更业务的按钮初始化 注销业务也复用变更业务的按钮逻辑
        changgebtnTypeFn(){
            this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns:[
                    {
                        str: `保存信息`,
                        color: '#FF9652',
                        fn: async () =>{
                            this.$loading.show()
                            this.jgyhData.forEach(item=>{
                                if(item.dwqch == this.data.zjjg.jgxx.dwqch){
                                        this.data.zjjg.jgxx.dwxh = item.dwxh
                                }
                            })
                            try{
                                this.data.zjjg.cjjg =  this.data.zjjg.jgxx.cjjg
                                this.data.zjjg.dwxh =  this.data.zjjg.jgxx.dwxh
                            }catch(e){

                            }
                            this.$api.saveData(this.data).then(res=>{
                                this.$message.success('保存信息成功')
                                this.$loading.show()
                                this.getdata(()=>{
                                    this.$loading.show()
                                    this.btnTypeFn()
                                })
                            })
                        }
                    },
                    {
                        str: `开始电子签名`,
                        color: '#FF9652',
                        fn: async () =>{
                            this.$loading.show()
                            this.jgyhData.forEach(item=>{
                                if(item.dwqch == this.data.zjjg.jgxx.dwqch){
                                    this.data.zjjg.jgxx.dwxh = item.dwxh
                                }
                            })
                            try{
                                this.data.zjjg.cjjg =  this.data.zjjg.jgxx.cjjg
                                this.data.zjjg.dwxh =  this.data.zjjg.jgxx.dwxh
                            }catch(e){

                            }
                            this.$api.saveData(this.data).then(res=>{
                                this.$message.success('保存信息成功')
                                this.$loading.show()
                                this.BeginnewQianZi(()=>{
                                    this.$loading.show()
                                    this.getdata(()=>{
                                        this.$loading.show()
                                        this.btnTypeFn()
                                    })
                                })
                            })
                        }
                    }
                    
                ]
                
            }
            if(!this.needQianZi){
                this.btnType.btns.splice(1,1)
                this.btnType.btns.push(
                    {
                        str: `开始确认信息`,
                        color: '#FF9652',
                        fn: async () =>{
                            this.$loading.show()
                            this.jgyhData.forEach(item=>{
                                if(item.dwqch == this.data.zjjg.jgxx.dwqch){
                                    this.data.zjjg.jgxx.dwxh = item.dwxh
                                }
                            })
                            try{
                                this.data.zjjg.cjjg =  this.data.zjjg.jgxx.cjjg
                                this.data.zjjg.dwxh =  this.data.zjjg.jgxx.dwxh
                            }catch(e){

                            }
                            this.$api.saveData(this.data).then(async res=>{
                                await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"add",yjnr:'1'})
                                this.getdata(()=>{
                                    this.$loading.show()
                                    this.btnTypeFn()
                                })
                                
                            })
                        }
                    }
                )
            }
            this.$loading.hide()
            this.ifShow = false
        },
        //附件验证
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
                            fujianvalidate = false
                        }
                    })
                resolve(fujianvalidate)
            })
        },
        //公共提交管理部门
        async QianZiSubmitFn(){
            if(this.beihai){
                try{
                    await this.$http.get('/validate/validate/is/credited?ywbh='+this.ywbh)
                }catch(e){
                    return false
                }
            }
            this.$loading.show()
            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                this.$loading.show()
                if(this.needQianZi){
                    await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
                    await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
                }
                await this.$loading.hide();
                await this.$message.success("成功!");
                this.$bit.router.replace("/index");
            })
        },
        //分享二维码按钮方法
        shareCodeBtnFn(){
            
            this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    backFn:'否',
                    btns:[
                        {
                            str: `分享确认二维码`,
                            color: '#FF9652',
                            fn: async () =>{
                                let shareConfig={
                                        config1: `扫码前往同意确认页面:`,
                                        config2: '有待确认信息的业务',
                                        config11: '业务编号:',
                                        config22: this.ywbh,
                                        config3: `请您确认相关业务信息是否无误`
                                        }
                                this.$bit.shareCodeFn(shareConfig, '/detail_clf_zijin', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                            }
                        },
                      
                    ]
            }
        },
    }
}
</script>

<style lang="scss" scoped>
::v-deep .viewerContainer{
	height: auto !important;
	overflow: visible !important;
}
::v-deep .pdfjs{
	height: auto !important;
	overflow: visible !important;
}
::v-deep .v-window__container{
	overflow-y: auto;
}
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
// ::v-deep.v-text-field .v-label{
//     color: #ff5252 !important;
// }
.page-zjjg-two{
     height: calc(100% - 60px);
}

.city-search{
	outline: none;
	border:1px solid #f0f0f0;
	width: 100%;
	background: #ebedf0;
	height: 32px;
	padding-left: 5px;
	box-sizing: border-box;
	font-size: 14px;
    border: 1px solid ;
    border-color: rgba(122, 106, 14, 0.479);;
    border-radius: 4px;
}
.button-box-two{
    width: 100%;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 10px;
    button{
		padding: 0 10px;
		height: 30px;
		line-height: 30px;
		text-align: center;
		background: #1d87d1;
		border-radius: 2px;
		color: #fff;
		font-size: 14px;
		position: relative;
		cursor: pointer;
		border-radius: 5px;
	}
}
.city-search-box-show{
    height: 69px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}

::v-deep .v-list-item__action {
	display: none !important;
}
::v-deep .v-label{
    transform: none !important;
    margin-top: 3px;
    color:none !important;

}
::v-deep .v-select__selections{
    margin-left: 100px;
}
::v-deep .v-messages__message{
    text-align: left !important;
    font-size: 12px;
}


</style>