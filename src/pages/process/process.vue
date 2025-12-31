<template>
  <div class="page-process  px-4 py-4" v-if="!isLoad">
    <!-- 业务基本信息 -->
    <template>
      <div class="bit-title">
        <bit-title title="业务基本信息">
          <template slot="btn">
            <v-btn depressed text color="primary" class="px-1" @click="refreshFn">
              <v-icon size="18">mdi-refresh</v-icon>
              <span style="line-height: 20px;">刷新</span>
            </v-btn>
          </template>
        </bit-title>
      </div>
      <div class="process-content">
        <div class="process-div mb-3">
          <v-card>
            <v-card-text class="py-2 px-0 pb-0" elevation="5">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务大类名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                </v-col>
                <v-col v-if="ywdy.ywdy.hdmc=='存量房买卖合同注销'&&versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务细类名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                </v-col>
                <v-col v-else class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-select disabled label="业务细类名称" v-model="hdbh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </div>
      </div>
    </template>

    <template v-if='isChongQing'>
      <div class="bit-title">
        <bit-title :title="'业务流程进度'"></bit-title>
      </div>
      <div class="process-content">
        <template v-if="ifLYG">
          <div style="display: flex;justify-content: flex-end;flex-wrap: nowrap;">
            <v-btn class="ml-2" depressed dark color="indigo" @click="godbsqFn"><span style="line-height: 20px;">担保申请</span></v-btn>
            <v-btn class="ml-2" depressed dark color="indigo" @click="goTqjgzjFn"><span style="line-height: 20px;">申请提取监管资金</span></v-btn>
          </div>
        </template>
        <div class="process-div my-3">
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
            <v-col class="pa-0 px-0" cols="12" sm="12" md="10" lg="10" v-if="processData.length > 0">
              <v-stepper vertical class="bit-stepper">
                <template v-for="(lc, index) in processData">
                  <div v-if="+lc.sfyx == 1" :key="index">
                    <template v-if="lc.zt + '' == '1'">
                      <!-- 已完成的业务 -->
                      <v-stepper-step complete step="">
                        <span class="bz">
                          {{ index + 1 }}.{{ lc.hdmc }}{{lc.tjfx==-1? '(回退)':''}}
                          <span v-if="lc.yongShi && !(ifLYG && lc.hdmc == '申请')&&(!isChongQing)">(用时{{ lc.yongShi }})</span>
                        </span>
                        <v-btn :disabled="lc.zt != '1'" v-if="ywdy.hddy.llywmc.indexOf('期房') == -1 && lc.hdmc == '交款'" small outlined color="primary" @click="goToPay()">
                          查明细
                        </v-btn>
                        <v-btn :disabled="lc.zt != '1'" v-if="ywdy.hddy.llywmc.indexOf('存量房买卖抵(抵押)') == -1 && lc.hdmc == '申请'" small outlined color="primary" @click="getinfo()">
                          审批进度
                        </v-btn>
                      </v-stepper-step>
                      <v-stepper-content step="" class="py-0">
                        <div v-for="(ht, htIndex) in processHtData" :key="htIndex">
                          <div v-if="lc.hdmc == ht.jd && (lc.zt == '1' || lc.hdmc == '申请')">
                            <template v-for="(htBt, htBtIndex) in ht.wj">
                              <v-btn v-if="showFileList.indexOf(htBt.mc)<0 && htBt.mc.indexOf('自律会商统计表')==-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                <span>{{ htBt.mc }}</span>
                              </v-btn>
                              <v-btn v-if="isChongQing && htBt.mc.indexOf('自律会商统计表')!=-1 && (grInfo.dwinfo && (grInfo.dwinfo.dwlb=='住建/房管' || grInfo.dwinfo.dwlb=='房地产协会'))" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                <span>{{ htBt.mc }}</span>
                              </v-btn>
                            </template>
                          </div>
                          <div v-if="lc.hdmc == ht.jd && lc.zt == '1' && lc.hdmc == '出证'">
                            <v-btn v-if="jdKdxx" style="margin:5px;" dark small color="indigo" @click="goExpressDetail(jdKdxx,'jd')">
                              <span>{{ '买方快递信息' }}</span>
                            </v-btn>
                            <v-btn v-if="ydKdxx" style="margin:5px;" dark small color="indigo" @click="goExpressDetail(ydKdxx,'yd')">
                              <span>{{ '卖方快递信息' }}</span>
                            </v-btn>
                          </div>
                        </div>
                        <!-- <v-btn style="margin:5px;" dark color="indigo" :disabled="lc.zt!='1'" v-if="(lc.hdmc=='出证')&&ifTL" small @click="bdcqzBt()">不动产权证</v-btn> -->
                        <div class="sj" v-if="!(ifLYG && lc.hdmc == '申请')">开始时间: {{ lc.cjsj }}</div>
                        <div class="sj">完成时间: {{ lc.wcsj }}</div>
                        <!-- 重庆要求不展示正向流程 马玉洁 -->
                        <div class="sj" v-if="lc.yjnr&&lc.yjnr.length>0">
                          <span class="yjnr-span">
                            <span class="yjnr-span-l">意见内容: </span>
                            <span class="yjnr-span-r">
                              <span class="yjnr-span-item" v-for="(yj,index) in lc.yjnr" :key="'yj_'+index">{{(!yj||yj=='null')?'':yj}}</span>
                            </span>
                          </span>
                        </div>
                        <!-- 完成情况 -->
                        <div class="sj" v-if="(!isBeihai||grInfo.dwinfo.dwqch=='北海市房地产交易中心'||grInfo.dwinfo.dwqch=='北海市住房和城乡建设局')&&!isChongQing&&lc.wcqk&&lc.wcqk.length>0">
                          <span class="yjnr-span">
                            <span class="yjnr-span-l">完成情况: </span>
                            <span class="yjnr-span-r">
                              <span class="yjnr-span-item" v-for="(qk,index) in lc.wcqk" :key="'qk_'+index">{{qk.name}}:{{qk.sfwc}}</span>
                            </span>
                          </span>
                        </div>
                        <!-- 审批意见 -->
                        <!-- <div v-for="(itemSp,indexSp) in spyjData" :key="indexSp">
													<div class="sj" v-if="(lc.hdmc == '审批') && lc.yjnr">
														<span >{{itemSp}}</span>
													</div>
												</div> -->
                      </v-stepper-content>
                    </template>
                    <template v-if="lc.zt + '' == '0'">
                      <!-- 进行中的业务 -->
                      <v-stepper-step complete complete-icon="" step="">
                        <span class="bz">
                          {{ index + 1 }}.{{ lc.hdmc }}{{lc.tjfx==-1? '(回退)':''}}
                          <span v-if="lc.yongShi && !(ifLYG && lc.hdmc == '申请')&&(!isChongQing)">(用时{{ lc.yongShi }})</span>
                          <span v-if="lc.hdmc == '交款'" @click="payReload" class="payReload">(支付结果状态查询)</span>
                          <span v-if="lc.hdmc == '备案'&&isOffline">(等待完成过户)</span>
                        </span>
                        <div>
                          <v-btn :disabled="lc.zt != '0'" v-if="
																lc.hdmc == '交款' &&
																	(versionType.indexOf('铜陵') != -1 || versionType.indexOf('盐城') != -1) &&
																	(grInfo.dqdwlb.indexOf('资规') != -1 || grInfo.dqdwlb.indexOf('住建') != -1)
															" small outlined color="primary" @click="goPosPay">
                            POS支付
                          </v-btn>
                          <!-- <span @click="goPayPay()" style="color:#1976dc;">请去完成交款</span> -->
                          <v-btn style="margin-left: 10px;" :disabled="lc.zt != '0'" v-if="ywdy.hddy.llywmc.indexOf('期房') == -1 && lc.hdmc == '交款'" small outlined color="primary" @click="goToPay()">
                            去支付1
                          </v-btn>
                          <!-- <v-btn :disabled="lc.zt!='0'" v-if="(ywdy.hddy.llywmc.indexOf('期房')!=-1) && lc.hdmc=='交款' && (ywdy.hddy.sjywmc!='期房买卖抵(抵押)' && isAppear== true && isoldAppear==true)"  small outlined color="primary" @click="goTianxie()">请输入房款金额</v-btn> -->
                          <template v-if="((isTongLing||isYanAn)&&grInfo.dwinfo.dwlb.indexOf('资规')!=-1)||(versionType.indexOf('体验区')!=-1&&(grInfo.dwinfo.dwlb.indexOf('资规')!=-1||grInfo.dwinfo.dwlb.indexOf('住建')!=-1))">
                            <v-btn style="margin-left: 10px;" :disabled="lc.zt != '0'" v-if="lc.hdmc == '交款'" small color="primary" @click="jkbzsubmitFn(lc)">
                              提 交
                            </v-btn>
                          </template>
                        </div>
                      </v-stepper-step>
                      <v-stepper-content step="" class="py-0">
                        <div v-for="(ht, htIndex) in processHtData" :key="htIndex">
                          <div v-if="lc.hdmc == ht.jd && (lc.zt == '1' || lc.hdmc == '申请')">
                            <template v-for="(htBt, htBtIndex) in ht.wj">
                              <v-btn v-if="showFileList.indexOf(htBt.mc)<0" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                <span>{{ htBt.mc }}</span>
                              </v-btn>
                            </template>
                          </div>
                          <div v-if="ywdy.hddy.sjywmc.indexOf('价格会商')!=-1 && lc.zt == '0' && lc.hdmc == ht.jd && (grInfo.dwinfo && (grInfo.dwinfo.dwlb=='住建/房管' || grInfo.dwinfo.dwlb=='房地产协会'))">
                            <template v-for="(htBt, htBtIndex) in ht.wj">
                              <v-btn v-if="htBt.mc && htBt.mc.indexOf('自律会商统计表')!=-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                <span>{{ htBt.mc }}</span>
                              </v-btn>
                            </template>
                          </div>
                          <div v-if="versionType.indexOf('延安') != -1 && lc.zt == '0' && lc.hdmc == ht.jd && lc.wcqk && lc.wcqk[0].name == '登记受理' && lc.wcqk[0].sfwc == '是'">
                            <template v-for="(htBt, htBtIndex) in ht.wj">
                              <v-btn v-if="showFileList.indexOf(htBt.mc)<0 && htBt.mc && htBt.mc.indexOf('不动产登记受理单')!=-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                <span>{{ htBt.mc }}</span>
                              </v-btn>
                            </template>
                          </div>
                        </div>
                        <div class="sj" v-if="!(ifLYG && lc.hdmc == '申请')">开始时间: {{ lc.cjsj }}</div>
                        <div class="sj" v-if="!lc.tips">业务进行中</div>
                        <div class="sj" v-if="lc.yjnr&&lc.yjnr.length>0">
                          <span class="yjnr-span">
                            <span class="yjnr-span-l">意见内容: </span>
                            <span class="yjnr-span-r">
                              <span class="yjnr-span-item" v-for="(yj,index) in lc.yjnr" :key="'yj_'+index">{{(!yj||yj=='null')?'':yj}}</span>
                            </span>
                          </span>
                        </div>
                        <!-- 完成情况 -->
                        <div class="sj" v-if="!isChongQing&&lc.wcqk&&lc.wcqk.length>0">
                          <span class="yjnr-span">
                            <span class="yjnr-span-l">完成情况: </span>
                            <span class="yjnr-span-r">
                              <span class="yjnr-span-item" v-for="(qk,index) in lc.wcqk" :key="'qk_'+index">{{qk.name}}:{{qk.sfwc}}</span>
                            </span>
                          </span>
                        </div>
                        <bit-tip v-if="lc.tips" :tip="'温馨提示: ' + lc.tips"></bit-tip>
                      </v-stepper-content>
                    </template>
                    <!-- 未进行的业务 -->
                    <template v-if="lc.zt + '' == 'null'">
                      <v-stepper-step step="">
                        <span class="bz">
                          {{ index + 1 }}.{{ lc.hdmc }}{{lc.tjfx==-1? '(回退)':''}}
                          <span v-if="lc.yongShi && !(ifLYG && lc.hdmc == '申请')&&(!isChongQing)">(用时{{ lc.yongShi }})</span>
                        </span>
                      </v-stepper-step>
                      <v-stepper-content step="" class="py-0">
                        <div class="zw">
                          <div class="sj" v-if="lc.yjnr&&lc.yjnr.length>0">
                            <span class="yjnr-span">
                              <span class="yjnr-span-l">意见内容: </span>
                              <span class="yjnr-span-r">
                                <span class="yjnr-span-item" v-for="(yj,index) in lc.yjnr" :key="'yj_'+index">{{(!yj||yj=='null')?'':yj}}</span>
                              </span>
                            </span>
                          </div>
                        </div>
                      </v-stepper-content>
                    </template>
                    <v-divider v-if="index < processData.length - 1" style="display: none !important;"></v-divider>
                  </div>
                </template>
              </v-stepper>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
          </v-row>
        </div>
      </div>
    </template>

    <!-- 业务流程进度 -->
    <div class="bit-title" v-if="!isChongQing">
      <bit-title title="业务流程进度"></bit-title>
    </div>
    <v-tabs v-if="!isChongQing" ref="bitTabs" v-model="tab" class="bit-tabs" dark center-active :centered="false" :grow="false" :prev-icon="undefined" :next-icon="undefined">
      <template>
        <v-tab :href="`#ywjd`" :key="'index_ywjd'" style="margin-left:0 !impoetant;">
          <div class="bit-title">
            <bit-title title="业务进度"></bit-title>
          </div>
        </v-tab>
        <v-tab-item :value="`ywjd`" :key="'index_ywjd'">
          <div class="process-content">
            <template v-if="ifLYG">
              <div style="display: flex;justify-content: flex-end;flex-wrap: nowrap;">
                <v-btn class="ml-2" depressed dark color="indigo" @click="godbsqFn"><span style="line-height: 20px;">担保申请</span></v-btn>
                <v-btn class="ml-2" depressed dark color="indigo" @click="goTqjgzjFn"><span style="line-height: 20px;">申请提取监管资金</span></v-btn>
              </div>
            </template>
            <div class="process-div my-3">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
                <v-col class="pa-0 px-0" cols="12" sm="12" md="10" lg="10" v-if="processData.length > 0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="10" lg="10" style="font-weight:bold;margin-bottom:10px;" v-if="versionType.indexOf('盐城') != -1">总用时：{{zongYongShi}}</v-col>
                  <v-stepper vertical class="bit-stepper">
                    <template v-for="(lc, index) in processData">
                      <div v-if="+lc.sfyx == 1" :key="index">
                        <template v-if="lc.zt + '' == '1'">
                          <!-- 已完成的业务 -->
                          <v-stepper-step complete step="">
                            <span class="bz">
                              {{ index + 1 }}.{{ lc.hdmc }}{{lc.tjfx==-1? '(回退)':''}}
                              <template v-if="paymentCode&&paymentCode!='{}' && ( lc.hdmc == '交款')&&(isTongLing)">
                                <a href="http://czpj.ahzwfw.gov.cn:8888/html/index.html#/payment_code" title="点击复制缴款码并跳转" @click="copyPaymentCode" target="_blank">(缴款码：{{ paymentCode }})</a>
                                <v-btn style="margin-left:5px;" dark small color="indigo" @click="copyPaymentCode">
                                  <span>复制</span>
                                </v-btn>
                              </template>
                              <span v-if="lc.yongShi && !(ifLYG && lc.hdmc == '申请')&&(!isChongQing)">(用时{{ lc.yongShi }})</span>
                            </span>
                            <v-btn :disabled="lc.zt != '1'" v-if="ywdy.hddy.llywmc.indexOf('期房') == -1 && lc.hdmc == '交款'" small outlined color="primary" @click="goToPay()">
                              查明细
                            </v-btn>
                          </v-stepper-step>
                          <v-stepper-content step="" class="py-0">
                            <div v-if="lc.zt == '1' && lc.hdmc == '出证'">
                              <v-btn v-if="jdKdxx" style="margin:5px;" dark small color="indigo" @click="goExpressDetail(jdKdxx,'jd')">
                                <span>{{ '买方快递信息' }}</span>
                              </v-btn>
                              <v-btn v-if="ydKdxx" style="margin:5px;" dark small color="indigo" @click="goExpressDetail(ydKdxx,'yd')">
                                <span>{{ '卖方快递信息' }}</span>
                              </v-btn>
                            </div>
                            <v-btn v-if="lc.hdmc == '申请'&&transferResult&&transferResult.isExit" style="margin:5px;" dark small color="indigo" @click="transferResultDialog = true">
                              <span>{{ '过户结果' }}</span>
                            </v-btn>
                            <div v-for="(ht, htIndex) in processHtData" :key="htIndex">
                              <div v-if="lc.hdmc == ht.jd && (lc.zt == '1' || lc.hdmc == '申请')">
                                <template v-for="(htBt, htBtIndex) in ht.wj">
                                  <v-btn v-if="showFileList.indexOf(htBt.mc)<0 && htBt.mc.indexOf('自律会商统计表')==-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                    <span>{{ htBt.mc }}</span>
                                  </v-btn>
                                  <v-btn v-if="isChongQing && htBt.mc.indexOf('自律会商统计表')!=-1 && (grInfo.dwinfo && (grInfo.dwinfo.dwlb=='住建/房管' || grInfo.dwinfo.dwlb=='房地产协会'))" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                    <span>{{ htBt.mc }}</span>
                                  </v-btn>
                                </template>
                              </div>
                            </div>
                            <!-- <v-btn style="margin:5px;" dark color="indigo" :disabled="lc.zt!='1'" v-if="(lc.hdmc=='出证')&&ifTL" small @click="bdcqzBt()">不动产权证</v-btn> -->
                            <div class="sj" v-if="!(ifLYG && lc.hdmc == '申请')">开始时间: {{ lc.cjsj }}</div>
                            <div class="sj">完成时间: {{ lc.wcsj }}</div>
                            <div class="sj" v-if="isTongLing&&(grInfo.dqdwlb.indexOf('资规') != -1 || grInfo.dqdwlb.indexOf('住建') != -1)">操作者：{{ lc.wcrmc }}</div>
                            <!-- 重庆要求不展示正向流程 马玉洁 -->
                            <div class="sj" v-if="(!isBeihai||grInfo.dwinfo.dwqch=='北海市房地产交易中心'||grInfo.dwinfo.dwqch=='北海市住房和城乡建设局')&&lc.yjnr&&lc.yjnr.length>0">
                              <span class="yjnr-span">
                                <span class="yjnr-span-l">意见内容: </span>
                                <span class="yjnr-span-r">
                                  <span class="yjnr-span-item" v-for="(yj,index) in lc.yjnr" :key="'yj_'+index">
																		<span v-if="index===lc.yjnr.length-1">{{(!yj||yj=='null')?'':yj}}</span>
																	</span>
                                </span>
                              </span>
                            </div>
                            <!-- 完成情况 -->
                            <div class="sj" v-if="!isChongQing&&lc.wcqk&&lc.wcqk.length>0">
                              <span class="yjnr-span">
                                <span class="yjnr-span-l">完成情况: </span>
                                <span class="yjnr-span-r">
                                  <span class="yjnr-span-item" v-for="(qk,index) in lc.wcqk" :key="'qk_'+index">{{qk.name}}: {{qk.sfwc}}</span>
                                </span>
                              </span>
                            </div>
                            <!-- 审批意见 -->
                            <!-- <div v-for="(itemSp,indexSp) in spyjData" :key="indexSp">
													<div class="sj" v-if="(lc.hdmc == '审批') && lc.yjnr">
														<span >{{itemSp}}</span>
													</div>
												</div> -->
                          </v-stepper-content>
                        </template>
                        <template v-if="lc.zt + '' == '0'">
                          <!-- 进行中的业务 -->
                          <v-stepper-step complete complete-icon="" step="">
                            <span class="bz">
                              {{ index + 1 }}.{{ lc.hdmc }}{{lc.tjfx==-1? '(回退)':''}}
                              <template v-if="paymentCode&&paymentCode!='{}' && ( lc.hdmc == '交款')&&(isTongLing)">
                                <a href="http://czpj.ahzwfw.gov.cn:8888/html/index.html#/payment_code" title="点击复制缴款码并跳转" @click="copyPaymentCode" target="_blank">(缴款码：{{ paymentCode }})</a>
                                <v-btn style="margin-left:5px;" dark small color="indigo" @click="copyPaymentCode">
                                  <span>复制</span>
                                </v-btn>
                              </template>
                              <span v-if="lc.yongShi && !(ifLYG && lc.hdmc == '申请')&&(!isChongQing)">(用时{{ lc.yongShi }})</span>
                              <span v-if="lc.hdmc == '交款'" @click="payReload" class="payReload">(支付结果状态查询)</span>
                            </span>
                            <div>
                              <v-btn :disabled="lc.zt != '0'" v-if="
																lc.hdmc == '交款' &&
																	(versionType.indexOf('铜陵') != -1 || versionType.indexOf('盐城') != -1) &&
																	(grInfo.dqdwlb.indexOf('资规') != -1 || grInfo.dqdwlb.indexOf('住建') != -1)
															" small outlined color="primary" @click="goPosPay">
                                POS支付
                              </v-btn>
                              <!-- <span @click="goPayPay()" style="color:#1976dc;">请去完成交款</span> -->
                              <v-btn style="margin-left: 10px;" :disabled="lc.zt != '0'" v-if="ywdy.hddy.llywmc.indexOf('期房') == -1 && lc.hdmc == '交款'" small outlined color="primary" @click="goToPay()">
                                去支付
                              </v-btn>
                              <v-btn style="margin-left: 10px;" :disabled="lc.zt != '0'" v-if="versionType.indexOf('铜陵') != -1 && lc.hdmc == '交款'" small outlined color="primary" @click="qingFen()">
                                清分
                              </v-btn>
                              <!-- <v-btn :disabled="lc.zt!='0'" v-if="(ywdy.hddy.llywmc.indexOf('期房')!=-1) && lc.hdmc=='交款' && (ywdy.hddy.sjywmc!='期房买卖抵(抵押)' && isAppear== true && isoldAppear==true)"  small outlined color="primary" @click="goTianxie()">请输入房款金额</v-btn> -->
                              <template v-if="((isTongLing||isYanAn)&&grInfo.dwinfo.dwlb.indexOf('资规')!=-1)||(versionType.indexOf('体验区')!=-1&&(grInfo.dwinfo.dwlb.indexOf('资规')!=-1||grInfo.dwinfo.dwlb.indexOf('住建')!=-1))">
                                <v-btn style="margin-left: 10px;" :disabled="lc.zt != '0'" v-if="lc.hdmc == '交款'" small color="primary" @click="jkbzsubmitFn(lc)">
                                  提 交
                                </v-btn>
                              </template>
                            </div>
                          </v-stepper-step>
                          <v-stepper-content step="" class="py-0">
                            <div v-for="(ht, htIndex) in processHtData" :key="htIndex">
                              <div v-if="lc.hdmc == ht.jd && (lc.zt == '1' || lc.hdmc == '申请')">
                                <template v-for="(htBt, htBtIndex) in ht.wj">
                                  <v-btn v-if="showFileList.indexOf(htBt.mc)<0" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                    <span>{{ htBt.mc }}</span>
                                  </v-btn>
                                </template>
                              </div>
                              <div v-if="ywdy.hddy.sjywmc.indexOf('价格会商')!=-1 && lc.zt == '0' && lc.hdmc == ht.jd && (grInfo.dwinfo && (grInfo.dwinfo.dwlb=='住建/房管' || grInfo.dwinfo.dwlb=='房地产协会'))">
                                <template v-for="(htBt, htBtIndex) in ht.wj">
                                  <v-btn v-if="htBt.mc && htBt.mc.indexOf('自律会商统计表')!=-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                    <span>{{ htBt.mc }}</span>
                                  </v-btn>
                                </template>
                              </div>
                              <div v-if="versionType.indexOf('延安') != -1 && lc.zt == '0' && lc.hdmc == ht.jd && lc.wcqk && lc.wcqk[0].name == '登记受理' && lc.wcqk[0].sfwc == '是'">
                                <template v-for="(htBt, htBtIndex) in ht.wj">
                                  <v-btn v-if="showFileList.indexOf(htBt.mc)<0 && htBt.mc && htBt.mc.indexOf('不动产登记受理单')!=-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
                                    <span>{{ htBt.mc }}</span>
                                  </v-btn>
                                </template>
                              </div>
							  <div v-if="versionType.indexOf('铜陵') != -1 && lc.zt == '0' && lc.hdmc == ht.jd">
								<template v-for="(htBt, htBtIndex) in ht.wj">
								  <v-btn v-if="htBt.mc && htBt.mc.indexOf('完税证明')!=-1 && (grInfo.dwinfo.dwlb=='住建/房管' || grInfo.dwinfo.dwlb=='资规局')" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
									<span>{{ htBt.mc }}</span>
								  </v-btn>
								  <v-btn v-if="htBt.mc && htBt.mc.indexOf('登记费票')!=-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
									<span>{{ htBt.mc }}</span>
								  </v-btn>
								</template>
							  </div>
							  <div v-if="versionType.indexOf('邢台') != -1 && lc.zt == '0' && lc.hdmc == ht.jd && (grInfo.dwinfo && (grInfo.dwinfo.dwlb=='住建/房管' || grInfo.dwinfo.dwlb=='资规局'))">
							    <template v-for="(htBt, htBtIndex) in ht.wj">
							      <v-btn v-if="htBt.mc && htBt.mc.indexOf('现售项目备案证明确认书')!=-1" :key="htBtIndex" style="margin:5px;" dark small color="indigo" @click="goPdfViewFn(htBt.lj,htBt.mc)">
							        <span>{{ htBt.mc }}</span>
							      </v-btn>
							    </template>
							  </div>
                            </div>
                            <div class="sj" v-if="!(ifLYG && lc.hdmc == '申请')">开始时间: {{ lc.cjsj }}</div>
                            <div class="sj" v-if="!lc.tips">业务进行中</div>
                            <div class="sj" v-if="isTongLing&&(grInfo.dqdwlb.indexOf('资规') != -1 || grInfo.dqdwlb.indexOf('住建') != -1)">操作者：{{ lc.wcrmc }}</div>
                            <!-- <div class="sj" v-if="lc.yjnr&&lc.yjnr.length>0">
                              <span class="yjnr-span">
                                <span class="yjnr-span-l">意见内容: </span>
                                <span class="yjnr-span-r">
                                  <span class="yjnr-span-item" v-for="(yj,index) in lc.yjnr" :key="'yj_'+index">{{(!yj||yj=='null')?'':yj}}</span>
                                </span>
                              </span>
                            </div> -->
                            <!-- 完成情况 -->
                            <div class="sj" v-if="(!isBeihai||grInfo.dwinfo.dwqch=='北海市房地产交易中心'||grInfo.dwinfo.dwqch=='北海市住房和城乡建设局')&&!isChongQing&&lc.wcqk&&lc.wcqk.length>0">
                              <span class="yjnr-span">
                                <span class="yjnr-span-l">完成情况: </span>
                                <span class="yjnr-span-r">
                                  <span class="yjnr-span-item" v-for="(qk,index) in lc.wcqk" :key="'qk_'+index">{{qk.name}}: {{qk.sfwc}}</span>
                                </span>
                              </span>
                            </div>
                            <bit-tip v-if="lc.tips" :tip="'温馨提示: ' + lc.tips"></bit-tip>
                          </v-stepper-content>
                        </template>
                        <!-- 未进行的业务 -->
                        <template v-if="lc.zt + '' == 'null'">
                          <v-stepper-step step="">
                            <span class="bz">
                              {{ index + 1 }}.{{ lc.hdmc }}{{lc.tjfx==-1? '(回退)':''}}
                              <!-- <a href="http://czpj.ahzwfw.gov.cn:8888/html/index.html#/payment_code" title="点击复制缴款码并跳转" @click="copyPaymentCode" target="_blank" v-if="paymentCode && ( lc.hdmc == '交款')&&(isTongLing)">(缴款码：{{ paymentCode }})</a> -->
                              <span v-if="lc.yongShi && !(ifLYG && lc.hdmc == '申请')&&(!isChongQing)">(用时{{ lc.yongShi }})</span>
                            </span>
                          </v-stepper-step>
                          <v-stepper-content step="" class="py-0">
                            <!-- <div class="zw">
                              <div class="sj" v-if="lc.yjnr&&lc.yjnr.length>0">
                                <span class="yjnr-span">
                                  <span class="yjnr-span-l">意见内容: </span>
                                  <span class="yjnr-span-r">
                                    <span class="yjnr-span-item" v-for="(yj,index) in lc.yjnr" :key="'yj_'+index">{{(!yj||yj=='null')?'':yj}}</span>
                                  </span>
                                </span>
                              </div>
                            </div> -->
                          </v-stepper-content>
                        </template>
                        <v-divider v-if="index < processData.length - 1" style="display: none !important;"></v-divider>
                      </div>
                    </template>
                  </v-stepper>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
              </v-row>
            </div>
          </div>
        </v-tab-item>
      </template>
      <template>
        <v-tab :href="`#ywrz`" :key="'index_ywrz'">
          <div class="bit-title">
            <bit-title title="业务日志"></bit-title>
          </div>
        </v-tab>
        <v-tab-item :value="`ywrz`" :key="'index_ywrz'">
          <div class="process-content">
            <div class="process-div my-3">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
                <v-col class="pa-0 px-0" cols="12" sm="12" md="10" lg="10" v-if="rzData.length > 0">
                  <v-stepper vertical class="bit-stepper">
                    <template v-for="(rz, index) in rzData">
                      <div :key="index">
                        <template>
                          <template v-if="isBeihai">
                            <v-stepper-step v-if="rz.tjfx==-1" step="" complete complete-icon="" color="red">
                              <span class="bz">
                                {{ index + 1 }}.{{ rz.hdmc }}(回退)
                              </span>
                            </v-stepper-step>
                            <v-stepper-step v-else step="" complete complete-icon="">
                              <span class="bz">
                                {{ index + 1 }}.{{ rz.hdmc }}
                              </span>
                            </v-stepper-step>
                          </template>
                          <template v-if="rz.zt+''=='1'&&!isBeihai">
                            <v-stepper-step v-if="rz.tjfx==-1" step="" complete color="red">
                              <span class="bz">
                                {{ index + 1 }}.{{ rz.hdmc }}(回退)
                              </span>
                            </v-stepper-step>
                            <v-stepper-step v-else step="" complete>
                              <span class="bz">
                                {{ index + 1 }}.{{ rz.hdmc }}
                              </span>
                            </v-stepper-step>
                          </template>
                          <template v-if="rz.zt+''=='0'&&!isBeihai">
                            <v-stepper-step v-if="rz.tjfx==-1" step="" complete complete-icon="" color="red">
                              <span class="bz">
                                {{ index + 1 }}.{{ rz.hdmc }}(回退)
                              </span>
                            </v-stepper-step>
                            <v-stepper-step v-else step="" complete complete-icon="">
                              <span class="bz">
                                {{ index + 1 }}.{{ rz.hdmc }}
                              </span>
                            </v-stepper-step>
                          </template>
                          <v-stepper-content step="" class="py-0">
                            <div class="sj">开始时间: {{ rz.cjsj||'' }}</div>
                            <div class="sj">完成时间: {{ rz.wcsj||'' }}</div>
                            <div class="sj" v-if="isBeihai">
                              操作者：
                              <span v-if="!rz.wcsj&&(rz.hdmc=='受理'||rz.hdmc=='办结'||rz.hdmc=='审核')"></span>
                              <span v-if="rz.hdmc=='申请'">{{cjr}}</span>
                              <span v-if="rz.hdmc!='申请'">{{(rz.wcrmc? rz.wcrmc + '-':'') + (rz.wcrdwmc?rz.wcrdwmc:'')}}</span>
                            </div>
                            <div class="sj" v-if="!isBeihai">完成人：{{ rz.wcrmc }}</div>
                            <div class="sj" v-if="(!isBeihai||grInfo.dwinfo.dwqch=='北海市房地产交易中心'||grInfo.dwinfo.dwqch=='北海市住房和城乡建设局')&&rz.yjnr">
                              <span v-if="rz.yjnr" class="yjnr-span">
                                <span class="yjnr-span-l">意见内容: </span>
                                <span class="yjnr-span-r">
                                  <span class="yjnr-span-item">{{rz.yjnr}}</span>
                                </span>
                              </span>
                            </div>
                          </v-stepper-content>
                        </template>
                        <v-divider v-if="index < processData.length - 1" style="display: none !important;"></v-divider>
                      </div>
                    </template>
                  </v-stepper>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
              </v-row>
            </div>
          </div>
        </v-tab-item>
      </template>
    </v-tabs>
    <template>
      <v-row justify="center">
        <v-dialog v-model="dialog_zzhxx" max-width="600px">
          <v-card>
            <div class="modules-content" style="padding-top: 1px;" v-for="(zzhdk, index1) in zzhdkxxData" :key="index1">
              <div class="zzhxxStyle">
                <span class="head_line">{{ '序号' + (index1 + 1) }}</span>
              </div>
              <v-card-text class="pb-0">
                <v-row>
                  <v-col cols="12" class="py-0">
                    <bit-input auto-grow label="合同编号" v-model="zzhdk.htbh" disabled></bit-input>
                    <bit-input auto-grow label="子账户名称" v-model="zzhdk.kfqy" disabled></bit-input>
                    <bit-input auto-grow label="虚拟子账号" v-model="zzhdk.xnzzh" disabled></bit-input>
                    <bit-input auto-grow label="交易流水号" v-model="zzhdk.jylsh" disabled></bit-input>
                    <bit-input auto-grow label="交易金额" v-model="zzhdk.jyje" suffix="元" disabled uppercase></bit-input>
                    <bit-input auto-grow label="交易时间" v-model="zzhdk.jysj" disabled></bit-input>
                    <bit-input auto-grow label="交易类型" v-model="zzhdk.sm" disabled></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </div>
            <div class="modules-content">
              <div class="zzhxxStyle"><span class="head_line">交易总金额</span></div>
              <v-card-text class="pb-0">
                <v-row>
                  <v-col cols="12" class="py-0">
                    <bit-input auto-grow label="交易总金额" v-model="jyzje" uppercase disabled></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </div>
            <v-card-actions class="d-flex justify-space-around">
              <v-btn color="primary" @click="dkxxClose()">关闭</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </template>
    <template>
      <v-row justify="center">
        <v-dialog v-model="dialog_dzje" max-width="600px">
          <v-card>
            <div class="modules-content" style="padding-top: 1px;">
              <v-form ref="form">
                <div style="margin-top: 10px;">
                  <span style="font-size: 12.5px;text-align: center;margin-left: 8px;height:30px;line-height: 30px;color:red">
                    温馨提示：请确认房款已经到账，否则造成损失由填写人承担。
                  </span>
                </div>
                <v-card-text class="pb-0">
                  <v-row>
                    <v-col cols="12" class="py-0">
                      <bit-input auto-grow label="到账总金额" maxlength="9" v-model="bcskje" suffix="元" :disabled="!canEdit" uppercase clearable :rules="formRules.float2Rules"></bit-input>
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-form>
            </div>
            <v-card-actions>
              <v-col class="pt-0 d-flex justify-space-around" cols="12">
                <v-btn color="primary" @click="cancelSave()">取消</v-btn>
                <v-btn color="primary" v-if="canEdit" @click="saveDzje()">保存</v-btn>
              </v-col>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </template>
    <v-dialog v-model="dialog_xiazai" max-width="290">
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
        <v-card-text>
          <v-textarea solo name="input-7-4" label="Solo textarea" :value="cqzOfdUrl" id="form_tone"></v-textarea>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="copy">
            复制
          </v-btn>

          <v-btn color="green darken-1" text @click="dialog_xiazai = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon large>mdi-close</v-icon>
          </v-btn>
          <v-btn icon dark @click="downloadPDf">
            <v-icon large>mdi-arrow-down-thick</v-icon>
          </v-btn>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-list style='position:relative' three-line subheader>
          <div class='dingge'></div>
          <v-row justify="start" class="wrap"><iframe class="pdf-iframe" :src="allUrlBazm" id="pdfIframe" ref="pdfIframe"></iframe></v-row>
        </v-list>
        <v-divider></v-divider>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog_img" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeimgDialog">
            <v-icon large>mdi-close</v-icon>
          </v-btn>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-list three-line subheader>
          <v-row justify="start" class="wrap">
            <v-img :src="imgUrl"></v-img>
          </v-row>
        </v-list>
        <v-divider></v-divider>
      </v-card>
    </v-dialog>
    <v-dialog v-model="transferResultDialog" max-width="500">
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">过户结果</v-card-title>
        <v-card-text>
          <div>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="transferResult.water">
              <bit-input disabled auto-grow label="自来水" :value="transferResult.water.isFinish? transferResult.water.type=='success'?'过户成功':`过户失败(${transferResult.water.msg})`:'未完成过户'"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="transferResult.electricity">
              <bit-input disabled auto-grow label="供电" :value="transferResult.electricity.isFinish? transferResult.electricity.type=='success'?'过户成功':`过户失败(${transferResult.electricity.msg})`:'未完成过户'"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="transferResult.gas">
              <bit-input disabled auto-grow label="天然气" :value="transferResult.gas.isFinish? transferResult.gas.type=='success'?'过户成功':`过户失败(${transferResult.gas.msg})`:'未完成过户'"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="transferResult.heating">
              <bit-input disabled auto-grow label="供暖" :value="transferResult.heating.isFinish? transferResult.heating.type=='success'?'过户成功':`过户失败(${transferResult.heating.msg})`:'未完成过户'"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="transferResult.tv">
              <bit-input disabled auto-grow label="有限电视" :value="transferResult.tv.isFinish? transferResult.tv.type=='success'?'过户成功':`过户失败(${transferResult.tv.msg})`:'未完成过户'"></bit-input>
            </v-col>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="transferResultDialog = false">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="payStepDio" max-width="500">
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">贷款审批进度</v-card-title>
        <v-card-text>
        <v-stepper outlined light  v-model="payStepValue" vertical>
          <template v-for="(item,index) in payStepInfo">
            <v-stepper-step  :rules="[() => item!='已退回']" :complete="payStepValue >= (index+1)"   :step="index+1" :key="'aa'+index">
            {{item}}
          </v-stepper-step>
          <v-stepper-content v-if="index<payStepInfo.length-1"  :step="index+1" :key="item+index+'tt'"></v-stepper-content>
        </template>
         
        </v-stepper>
      </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="payStepDio = false">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import axios from 'axios';
export default {
  components: {},
  data() {
    return {
      tab: '',
      nameExit,
      zongYongShi: 0,
      jysp: '',
      swsp: '',
      djsp: '',
      cqzOfdUrl: '',
      allUrlBazm: null,
      dialog_xiazai: false,
      dialog: false,
      dialog_img: false,
      imgUrl: null,
      isLoad: true,
      paramData: null,
      ywbh: '',
      ywmc: '',
      hdbh: '',
      ywdy: null,
      ywxh: '',
      spyjData: [],
      ifTL: false,
      ifLYG: false,
      dialog_zzhxx: false,
      formRules,
      canEdit: false,
      dialog_dzje: false,
      isAppear: false,
      isoldAppear: false,
      bcskje: null,
      processData: [
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '申请',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '受理',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '交款',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '审批',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '出证',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '审核',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: '初审',
          tips: '', //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: '', //业务序号
          zt: null, //状态
          sfyx: '0'
        }
      ],
      processHtData: [],
      zzhdkxxData: [],
      jyzje: null,
      indexBz: 0,
      //602新增
      versionType: window.baseConfig.versionType,
      lb: window.baseConfig.lb,
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      isTongLing: window.baseConfig.versionType.indexOf('铜陵') != -1,
      isBeihai: window.baseConfig.versionType.indexOf('北海') != -1,
      isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
      isYanAn: window.baseConfig.versionType.indexOf('延安') != -1,
      showFileList: ['商品房预售方案备案申请审批表'],

      //完税证明链接
      wszmlj: '',

      ydKdxx: "",
      jdKdxx: "",
      rzData: [],
      czr: '',
      paymentCode: '',
      transferResult: '',
      transferResultDialog: false,
      //重庆判断是否是线下签
      isOffline: false,
      payStepInfo:['未开始','已受理','审批通过','已放款'],
      payStepDio:false,
      payStepValue:''
    };
  },
  async mounted() {
    await this.$loading.show();
    if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
      this.ifTL = true;
    }
    if (window.baseConfig.versionType.indexOf('连云港') != -1) {
      this.ifLYG = true;
    }
    if (this.$route.query) {
      this.paramData = this.$route.query;
      await this.getProcessFn();
      await this.getProcessHt();
      //2022-9-15 判断是否有快递信息
      await this.hasExpress();
      //2022-11-29 缴款码
      await this.getPaymentCode()
    }

    let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
    console.log('获取登陆信息：', grInfo);
    if (grInfo.dqdwlb && grInfo.dqdwlb == '开发企业') {
      //if(grInfo.dqdwlb && grInfo.dqdwlb=="开发企业" && window.baseConfig.versionType.indexOf('盐城')!=-1){
      this.isAppear = true;
    }
    if (window.baseConfig.versionType.indexOf('宝鸡') != -1||window.baseConfig.versionType.indexOf('延安')!=-1) {
      await this.getTransferResult()
    }
    if (window.baseConfig.versionType.indexOf('重庆') != -1) {
      await this.getIsOffline()
    }
    await this.$loading.hide();
  },
  async created() {
    //
    if (this.$route.query.token) {
      localStorage.setItem('isToken', this.$route.query.token);
    }
    //this.ywxh=this.$route.query.ywxh;
    console.log('ywxh', this.ywxh);
    //根据ywxh获取ywdy
    await this.$api
      .getYwdy({ ywmcxh: this.$route.query.ywxh })
      .then(async res => {
        console.log('kkkkk', res);
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        /* if((this.ywdy.hddy.llywmc.indexOf('期房')!=-1) && (this.ywdy.hddy.hdmc=="交款") && (this.ywdy.hddy.sjywmc!='期房买卖抵(抵押)')){
        await this.$http.post("adiAllPost/yszjjg-check-sflsj",{ywbh:this.$route.query.ywbh}).then(async res => {
          await this.$loading.hide();
          console.log("-1判断期房转移是否老数据：",res);
          if(res && res.ywbh){//data有值则为新数据
            this.isoldAppear=false;
          }else{//无值则为老数据
            this.isoldAppear=true;
          }
        }).catch(async error => {
          await this.$loading.hide();
        });
      } */
      })
      .catch(async err => {
        await this.$loading.hide();
      });
  },
  methods: {
    // 获取银行贷款审批进度
    getinfo(){
      if(this.ywdy.hddy.sjywmc == '存量房买卖抵(抵押)'){
        this.$http.post('/clfzjjg/getDkjdByDyywbh',{YTHYWBH :'2023042800033'}).then(res=>{
          this.payStepInfo = ['未开始','已受理','审批通过','已放款']
          if(res.BLJD=='已受理'){
            this.payStepValue = 2
          }
          if(res.BLJD=='审批通过'){
            this.payStepValue = 3
          }
          if(res.BLJD=='已放款'){
            this.payStepValue = 4
          }
          if(res.BLJD=='已退回'){
            this.payStepInfo = ['未开始','已退回','已受理','审批通过','已放款']
            this.payStepValue = 2
          }
          
          this.payStepDio = true
          
        })
      }
    },
    async bdcqzBt() {
      //获取token
      let userinfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      await this.$http
        .post('/electronicPhotoLib/ahtl/getToken', {
          grqch: userinfo.grqch,
          zjhm: userinfo.zjhm
        })
        .then(res => {
          let token = res.token;
          //证件验证
          let Croods = window.croods;
          if (Croods) {
            Croods.customPlugin({
              action: 'CameraPlugin.zzAuthScan',
              params: { name: userinfo.grqch, code: userinfo.zjhm, zzkToken: token },
              success: res => {
                this.$message.success('认证成功');
                this.$http.post('/electronicPhotoLib/ahtl/getPhoto', {
                  type: 'bdcqz',
                  token: token,
                  grqch: userinfo.grqch,
                  lxdh: userinfo.lxdh
                },
                  { errorHandle: false }
                ).then(res => {
                  if (res.length > 0) {
                    this.$router.push({
                      name: 'previewImgBDC',
                      params: {
                        data: res
                      }
                    });
                  } else {
                    this.$confirm('暂未获取到相关照片', [
                      {
                        text: '知道了'
                      }
                    ]);
                  }
                });
              },
              fail: msg => {
                this.$message.error('认证失败');
              }
            });
          }
        });
    },
    getIsOffline() {
      if (this.ywdy.hddy.sjywmc.indexOf('存量房买卖') != -1 || this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵') != -1) {
        axios.get(window.baseConfig.baseUrl + `/query/is/offline?ywbh=${this.ywbh}`, { headers: { AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' } }).then(res => {
          this.isOffline = res.data.data
        })
      }

    },
    directionGet(index) {
      if (index == this.processData.length - 1) {
        //最后一个
        return 'top';
      } else {
        return 'bottom';
      }
    },
    btPositionGet(index) {
      if (index == '0') {
        //第一个
        return 'btPositionOne';
      } else {
        return 'btPositionNoOne';
      }
    },
    closeDialog() {
      this.dialog = false;
    },
    closeimgDialog() {
      this.dialog_img = false;
    },
    //查询子账号到账信息
    goQueryDKxx() {
      console.log('this.ywbh', this.ywbh);
      this.$http.get(`spfzjjg/getXnzzhDzxx?ywbh=${this.ywbh}`).then(async res => {
        await this.$loading.hide();
        console.log('获取子账户到账成功结果：', res);
        this.zzhdkxxData = res.jyls;
        this.jyzje = res.jyzje;
        if (this.zzhdkxxData.length > 0 && this.jyzje != 0) {
          this.dialog_zzhxx = true;
        } else {
          this.dialog_zzhxx = false;
          await this.$message.error('未查询到子账户到账信息。008ZYX');
        }
      })
        .catch(async error => {
          await this.$loading.hide();
          console.log('获取子账户到账失败结果：');
          this.dialog_zzhxx = false;
        });
    },
    saveDzje() {
      document.activeElement.blur();
      if (this.$refs.form.validate()) {
        let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
        let grxh = grInfo.grxh;
        console.log('打印个人信息', grxh);
        let saveParaData = {
          ywbh: this.ywbh,
          yhlsh: this.ywbh,
          bcskje: this.bcskje,
          jylx: '01',
          czzxh: grxh
        };
        this.$http.post('spfzjjg/saveQfmmFk', saveParaData).then(async res => {
          await this.$loading.hide();
          this.$message.success('保存成功！');
        })
          .catch(async error => {
            await this.$loading.hide();
          });
      } else {
        this.$bit.scrollToErr();
      }
    },

    dkxxClose() {
      this.dialog_zzhxx = false;
    },
    goTianxie() {
      (this.canEdit = true), (this.dialog_dzje = true);
    },
    cancelSave() {
      this.dialog_dzje = false;
    },
    wqHeTong(id) {
      //http://111.38.12.221/ii-ui/export/file/download?id=1005&ywbh=2020063000024
      let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html';
      let pdfUrlBazm = window.baseConfig.baseUrl + `/export/file/download?id=${id}&ywbh=${this.paramData.ywbh}`;
      console.log('pdfUrlBazm', pdfUrlBazm);
      this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
      this.dialog = true;
    },
    //铜陵清分
    qingFen(){
      this.$http.post('/pay/distribution',{
        ywbh:this.paramData.ywbh
      }).then(res=>{
        this.$confirm(res,[{
          text:'知道了'
        }])
      })
    },
    //去支付
    goPayPay() {
      // this.$router.push({
      // 	path: "/goPay",
      // 	query: {
      // 		ywbh:this.paramData.ywbh,
      // 		ywxh:this.paramData.ywxh
      // 	}
      // });
    },
    //pos支付
    goPosPay() {
      this.$router.push({
        path: '/goPosPay',
        query: {
          ywbh: this.paramData.ywbh,
          ywxh: this.$route.query.ywxh
        }
      });
    },
    goToPay() {
      //人脸识别----
      // let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      // window.bitPlugins.bitKyc({
      // grqch: grInfo.grqch,//姓名
      // zjhm: grInfo.zjhm//身份证号
      // }).then(res=>{
      // if(res.msg == "活体核验成功"){
      // 	if(window.baseConfig.version == "test"){
      // 		this.$router.push({
      // 		path: "/goPay",
      // 		query: {
      // 			ywbh:this.paramData.ywbh,
      // 			ywxh:this.paramData.ywxh
      // 		}
      // 		});
      // 	}else{
      // 		this.$bit.router.push('/pay',{ywbh:this.paramData.ywbh})
      // 	}
      // }else{
      // 	this.$message.error(res.msg);
      // }
      // }).catch(err=>{
      // this.$message.error(res);

      // })
      // if(window.baseConfig.version == "test"){
      //     this.$router.push({
      //     path: "/goPay",
      //     query: {
      // 		ywbh:this.paramData.ywbh,
      // 		ywxh:this.paramData.ywxh
      //     }
      //     });
      // }else{
      //     this.$router.push({
      //     path: "/pay",
      //     query: {
      // 		ywbh:this.paramData.ywbh,
      // 		ywxh:this.paramData.ywxh
      //     }
      //     });
      // }

      if (window.baseConfig.versionType.indexOf('连云港') != -1) {
        //连云港
        this.$router.push({
          path: '/goPay',
          query: {
            ywbh: this.paramData.ywbh,
            ywxh: this.paramData.ywxh
          }
        });
        //面对面业务去支付
        if (
          this.$bit.deviceType == 'PC' &&
          (JSON.parse(this.$bit.storage.getItem('_userinfo')).dqdwlb.indexOf('资规') != -1 || JSON.parse(this.$bit.storage.getItem('_userinfo')).dqdwlb.indexOf('住建') != -1)
        ) {
          if (this.$root.$children[0].$refs.externalDevices) {
            let externalDevices = this.$root.$children[0].$refs.externalDevices;
            let data = {
              ywbh: this.paramData.ywbh,
              uuid: this.$bit.uuid(),
              name: 'zf'
            };
            externalDevices.gozf(data).then(res => {
              console.log(res);
            });
          }
        }
      } else {
        this.$router.push({
          path: '/goPay',
          query: {
            ywbh: this.paramData.ywbh,
            ywxh: this.paramData.ywxh
          }
        });
        //面对面业务去支付
        if (
          this.$bit.deviceType == 'PC' &&
          (JSON.parse(this.$bit.storage.getItem('_userinfo')).dqdwlb.indexOf('资规') != -1 || JSON.parse(this.$bit.storage.getItem('_userinfo')).dqdwlb.indexOf('住建') != -1)
        ) {
          if (this.$root.$children[0].$refs.externalDevices) {
            let externalDevices = this.$root.$children[0].$refs.externalDevices;
            let data = {
              ywbh: this.paramData.ywbh,
              uuid: this.$bit.uuid(),
              name: 'zf'
            };
            externalDevices.gozf(data).then(res => {
              console.log(res);
            });
          }
        }
      }
    },
    //获取流程合同信息
    async getProcessHt() {
      await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: this.paramData.ywbh }).then(res => {
        console.log('流程合同信息=====');
        console.log(res);
        this.processHtData = res;
        for (let i = 0; this.processHtData.length > i; i++) {
          // this.processHtData[i].fab = false;
          this.$set(this.processHtData[i], 'fab', false);
        }

        if (this.ywdy.hddy.sjywmc.indexOf('测绘成果备案') != -1 || this.ywdy.hddy.sjywmc.indexOf('预售许可') != -1 || this.ywdy.hddy.llywmc.indexOf('预售方案') != -1) {
          let fileFilterArr = ['申请表', '受理单']
          this.processHtData.forEach(item => {
            item.wj = item.wj.filter(wjmc => {
              return fileFilterArr.indexOf(wjmc.mc) < 0
            })
          })
        }

        if (window.baseConfig.versionType.indexOf('延安') != -1) {
          if (this.ywdy.hddy.sjywmc.indexOf('存量房抵押') != -1 || this.ywdy.hddy.sjywmc.indexOf('期房买卖抵(买卖)') != -1 || this.ywdy.hddy.sjywmc.indexOf('期房买卖抵(抵押)') != -1 || this.ywdy.hddy.sjywmc.indexOf('存量房转移（买卖）') != -1
            || this.ywdy.hddy.sjywmc.indexOf('现房买卖') != -1 || this.ywdy.hddy.sjywmc.indexOf('现房买卖抵(抵押)') != -1) {
            let fileFilterArr = ['申请表', '受理单']
            this.processHtData.forEach(item => {
              item.wj = item.wj.filter(wjmc => {
                if (wjmc.lj && wjmc.lj.indexOf('downloadofd') != -1) {
                  wjmc.mc = '产权证(ofd下载)';
                }
                return fileFilterArr.indexOf(wjmc.mc) < 0
              })

            })
          }
        }

        //判断申请表或者受理单是否显示  李木20221019-001
        if (window.baseConfig.versionType.indexOf('邢台') != -1 || window.baseConfig.versionType.indexOf('盐城') != -1) {
          if (this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1 || this.ywdy.hddy.sjywmc.indexOf('在建工程') != -1 || this.ywdy.hddy.llywmc.indexOf('房屋权属查询证明') != -1 || this.ywdy.hddy.llywmc.indexOf('更内容') != -1) {
            let fileFilterArr = ['申请表', '受理单']
            this.processHtData.forEach(item => {
              item.wj = item.wj.filter(wjmc => {
                return fileFilterArr.indexOf(wjmc.mc) < 0
              })
            })
          }
          //张健彬20220407-007,不允许开发企业在【受理】环节看到【房屋测绘成果审核确认告知书】；住建局的角色可以看到。
          if (this.ywdy.hddy.sjywmc.indexOf('测绘成果备案新建') != -1 && this.grInfo.dwinfo.dwlb != '住建/房管') {
            let fileFilterArr = ['房屋测绘成果审核确认告知书']
            this.processHtData.forEach(item => {
              item.wj = item.wj.filter(wjmc => {
                return fileFilterArr.indexOf(wjmc.mc) < 0
              })
            })
          }
        }
       //莫可衡20220512-006,使用“存量房网签备案登记申请表”，为了避免前台用错，所以需要把“申请表”给去掉
       if (window.baseConfig.versionType.indexOf('北海') != -1 ) {
         if (this.ywdy.hddy.sjywmc.indexOf('存量房') != -1 || this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1 || this.ywdy.hddy.sjywmc.indexOf('现房买卖') != -1) {
           let fileFilterArr = ['申请表']
           this.processHtData.forEach(item => {
             item.wj = item.wj.filter(wjmc => {
               return fileFilterArr.indexOf(wjmc.mc) < 0
             })
           })
         }
       }
       
       if (window.baseConfig.versionType.indexOf('府谷') != -1 || window.baseConfig.versionType.indexOf('北海') != -1 ) {
         let fileFilterArr = ['受理单']
         this.processHtData.forEach(item => {
           item.wj = item.wj.filter(wjmc => {
             return fileFilterArr.indexOf(wjmc.mc) < 0
           })
         })
       }

        //吴冰20220525-003,使用“一窗受理申请表”，所以需要把“申请表”给去掉
        if (window.baseConfig.versionType.indexOf('连云港') != -1) {
          if (this.ywdy.hddy.sjywmc.indexOf('存量房') != -1) {
            let fileFilterArr = ['申请表']
            this.processHtData.forEach(item => {
              item.wj = item.wj.filter(wjmc => {
                return fileFilterArr.indexOf(wjmc.mc) < 0
              })
            })
          }
        }

        if (window.baseConfig.versionType.indexOf('重庆') != -1) {
          let fileFilterArr = ['申请表', '商品房预售方案备案申请审批表']
          this.processHtData.forEach(item => {
            item.wj = item.wj.filter(wjmc => {
              return fileFilterArr.indexOf(wjmc.mc) < 0
            })
            if (this.grInfo.dwinfo.dwlb != '住建/房管' || this.grInfo.dwinfo.dwlb != '房地产协会') {
              item.wj = item.wj.filter(wjmc => {
                return this.showFileList.indexOf(wjmc.mc) < 0
              })
            }
          })
        }

        //20230116把“申请表,受理单”给去掉
        if (window.baseConfig.versionType.indexOf('重庆') != -1) {
          if (this.ywdy.hddy.sjywmc.indexOf('存量房') != -1) {
            let fileFilterArr = ['申请表', '受理单']
            this.processHtData.forEach(item => {
              item.wj = item.wj.filter(wjmc => {
                return fileFilterArr.indexOf(wjmc.mc) < 0
              })
            })
          }
        }
      });
    },
    //获取流程 申请 受理 交款 审批 出证
    async getProcessFn() {
      await this.$api.getProcess({ ywbh: this.paramData.ywbh }).then(async res => {
        this.processData = res.ywlc;
        this.processData.forEach(val => {
          val.yjnr = [];
          val.sfyx = '1';
        })
        res.ywrz = res.ywrz.sort((a, b) => {
          return new Date(a.cjsj) - new Date(b.cjsj);
        });
        console.log(res.ywrz);
        res.ywrz.forEach(val => {
          if (+val.zt == 1 && this.processData[this.getIndex(val.hdmc)]) {
            //this.processData[this.getIndex(val.hdmc)].yjnr = val.yjnr+'';
            //2020-03-15重庆要求不展示正向流程意见
            console.log('这是2020-03-16')
            if (this.isChongQing) {
              if (val.tjfx == '打回') {
                this.processData[this.getIndex(val.hdmc)].yjnr.push(val.yjnr + '');
              }
            } else {
              this.processData[this.getIndex(val.hdmc)].yjnr.push(val.yjnr + '');
            }
            if (this.isChongQing) {
              this.processData[this.getIndex(val.hdmc)].testyjsj = val.wcsj + '';
            }

          }
        })
        if (window.baseConfig.versionType.indexOf('延安') != -1) {
          let fileFilterArr = ['登记受理']
          this.processData.forEach(item => {
            if (item.hdmc == '受理') {
              item.wcqk = item.wcqk.filter(wcqk => {
                return fileFilterArr.indexOf(wcqk.name) == 0
              })
            }
          })
        }
        if (window.baseConfig.versionType.indexOf('重庆') != -1) {
          //价格会商去掉前面的特殊标记
          this.processData.forEach(item => {
            if ((item.hdmc == '二审' && item.ywxh == '21417') || (item.ywxh == '80038' && item.hdmc == '一审')) {
              item.yjnr.forEach((yj, index) => {
                if (yj.split('-').length > 0) {
                  item.yjnr[index] = yj.split('-')[1]
                }
              })
            }
          })
          //重庆价格会商添加自定义流程
          let ywlcHdmcArr = []
          res.ywlc.forEach(item => {
            ywlcHdmcArr.push(item.hdmc)
          })
          let zidingyilc = []
          let charuxuhao = 0
          zidingyilc = res.ywrz.filter(item => {
            return ywlcHdmcArr.indexOf(item.hdmc) < 0
          })
          console.log(zidingyilc)
          zidingyilc.forEach(item => {
            item.sfyx = 1
            item.yjnr = [item.yjnr]
          })
          if (zidingyilc.length > 0) {
            this.processData.forEach((item, index) => {
              if (item.ywxh == zidingyilc[0].ywxh) {
                charuxuhao = index
              }
            })
            this.processData.splice(charuxuhao, 0, ...zidingyilc)
          }


        }
        if (window.baseConfig.versionType.indexOf('北海') !== -1 && this.getIndex('申请') > 0 && this.processData[this.getIndex('申请')].zt == 0 && !this.processData[this.getIndex('申请')].tips) {
          for (let i = 0; res.ywrz.length > i; i++) {
            if (res.ywrz[i].tjfx == '打回') {
              //是否打回
              this.processData[this.getIndex('申请')].tips = res.ywrz[i].yjnr.replace('网签备案系统', '');
              break;
            }
          }
        }
        this.zongYongShi = 0;
        for (let i = 0; this.processData.length > i; i++) {
          if (this.processData[i].wcsj) {
            let dateA = this.processData[i].cjsj.slice();
            dateA = dateA.replace(/-/g, '/');
            let dateB = this.processData[i].wcsj.slice();
            dateB = dateB.replace(/-/g, '/');
            dateA = new Date(dateA);
            dateB = new Date(dateB);
            // this.processData[i].yongShi = (new Date(this.processData[i].wcsj) - new Date(this.processData[i].cjsj))/1000;
            console.log('dateA');
            console.log(dateA);
            console.log('dateB');
            console.log(dateB);
            this.processData[i].yongShi = (dateB - dateA) / 1000;
            this.zongYongShi = this.zongYongShi + this.processData[i].yongShi;

            // this.processData[i].yongShi = (this.processData[i].yongShi/60).toFixed(2) + "分钟";
            if (this.processData[i].yongShi > 60) {
              this.processData[i].yongShi = parseInt(this.processData[i].yongShi / 60) + '分钟' + (this.processData[i].yongShi % 60) + '秒';
            } else {
              this.processData[i].yongShi = this.processData[i].yongShi + '秒';
            }
          } else {
            this.processData[i].yongShi = null;
          }
        }
        // this.zongYongShi = (this.zongYongShi/60).toFixed(2) + "分钟";
        if (this.zongYongShi > 60) {
          this.zongYongShi = parseInt(this.zongYongShi / 60) + '分钟' + (this.zongYongShi % 60) + '秒';
        } else {
          this.zongYongShi = this.zongYongShi + '秒';
        }
        this.spyjData = [];
        if (this.getIndex('审批') > 0 && this.processData[this.getIndex('审批')].zt) {
          if (this.processData[this.getIndex('审批')].zt == 1 && this.processData[this.getIndex('审批')].yjnr) {
            this.spyjData = this.processData[this.getIndex('审批')].yjnr;
            // let spyjStr = this.processData[this.getIndex('审批')].yjnr.slice();
            // spyjStr = spyjStr.split('/');
            // for (let i = 0; spyjStr.length > i; i++) {
            // 	if (spyjStr[i]) {
            // 		this.spyjData.push(spyjStr[i]);
            // 	}
            // }
          }
        }
        this.processData = this.processData.filter(val => { return +val.sfyx == 1 });
        console.log('processData');
        console.log(this.processData);

        this.ywbh = res.jbxx.ywbh;
        this.ywmc = res.jbxx.llywmc;
        this.hdbh = res.jbxx.hdbh;
        if (this.isBeihai) {
          try{
            this.cjr = res['cjrmc-dw'].indexOf('有房家庭') != -1 ? res['cjrmc-dw'].split('-')[0] : res['cjrmc-dw']
          }catch(e){}
          
          this.rzData = res['flow-status'] ? res['flow-status'].sort((a, b) => {
            return new Date(a.cjsj) - new Date(b.cjsj);
          }) : res.ywrz
        } else {
          this.rzData = res.ywrz
        }
        this.isLoad = false;
        await this.$loading.hide();
      });
    },
    //根据业务名称 查找ywlc index
    getIndex(lcmc) {
      if (this.processData.length > 0) {
        return this.processData.findIndex(val => val.hdmc && val.hdmc == lcmc);
      } else {
        return -1;
      }
    },
    //刷新
    async refreshFn() {
      await this.$loading.show();
      await this.getProcessFn();
    },
	//刷新登记费票
	async refreshDjfpFn() {
	  await this.$loading.show();
	  await this.getProcessHt();
	},
    //查看合同
    goPdfViewFn(url, htmc) {
      if (url != null && url.indexOf("einvoice.jsczt.cn") != -1) {
        window.location.href = url;
      } else if (url.indexOf("downloadimgtopdf") != -1) {
        this.imgUrl = window.baseConfig.baseUrl + url;
        this.dialog_img = true;
        //window.location.href = window.baseConfig.baseUrl + url;
      } else {
        if (this.versionType.indexOf('盐城') >= 0 && htmc == '完税证明') {
          this.wszmlj = window.baseConfig.baseUrl + url
          this.getNumPages(url);
          this.dialog = true
        } else if (this.versionType.indexOf('铜陵') >= 0 && htmc == '登记费票') {
			if(url.indexOf("ywbh") != -1 && url.indexOf("export") != -1){
				this.$http.post(`/adiAllPost/yth-dzpj-fsxt`, { ywbh: this.ywbh }).then(res => {
					console.log('登记费票调用结果',res)
					if(res && res.indexOf("成功") !=-1){
						this.$http.post('v1/business/queryPdfForWorkflow', { ywbh: this.ywbh }).then( res => {
							if(res && res.length>0){
								for(let i = 0; res.length > i; i++) {
									for (let j = 0; res[i].wj.length > j; j++) {
										if(res[i].wj[j].mc=='登记费票'){
											url=res[i].wj[j].lj;
										}
									}
								}
							}
						});
						console.log('查询登记费票结果结果',url)
					}else{
						this.goDjfpxx();
					}
					console.log('查询登记费票结果结果2222',url)
					if(url.indexOf("ywbh") != -1 && url.indexOf("export") != -1){
						this.goDjfpxx();
					}else{
						this.getNumPages(url);
						this.dialog = true	
					}
				})
			}else{
				console.log('已经存在登记费票，不需要调用',url)
				this.wszmlj = window.baseConfig.baseUrl + url
				this.getNumPages(url);
				this.dialog = true
			}
        } else if (this.versionType.indexOf('宝鸡') >= 0 && htmc == '登记费票' && url != null) {
			console.log('宝鸡已经存在登记费票，不需要调用',url)
			window.location.href = url;
        } else if (this.versionType.indexOf('宝鸡') >= 0 && (htmc == '抵押证明' || htmc == '产权证')) {
          this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc: htmc, ywbh: this.ywbh });
        } else if (this.versionType.indexOf('北海') >= 0) {
          this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc: htmc, ywbh: this.ywbh });
        } else if (this.versionType.indexOf('重庆') >= 0 && htmc == '买卖合同') {
          this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc: htmc, ywbh: this.ywbh });
        } else if (this.versionType.indexOf('重庆') >= 0 && htmc == '存量房交易服务协议(试行)') {
          this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc: "交易服务协议", ywbh: this.ywbh });
        } else if (this.versionType.indexOf('铜陵') >= 0 && (htmc == '不动产登记证明' || htmc == '不动产权证')) {
          let tzly = '/third_page/tldzqzh?ywbh=' + this.ywbh;
          let tzly2 = '&certificateType=' + htmc;
          let tzUrl = tzly + tzly2;
          this.$bit.router.push(tzUrl);
        } else {
          if (url.indexOf("downloadofd") != -1) {
            this.cqzOfdUrl = window.baseConfig.baseUrl + url;
            this.downloadOFD();
          } else {
            this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url) });
          }
        }
      }
    },
    //vue-pdf预览方法
    getNumPages(url) {
      let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
      let pdfUrlBazm = window.baseConfig.baseUrl + url
      //盐城加密
      if(this.versionType.indexOf('盐城') >= 0){
        let urlObj = this.$bit.transformUrlToObj(pdfUrlBazm);
				let paramsObj = {...urlObj};
				let requestUrl=pdfUrlBazm.split( '?' )[ 0 ];
				let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
				if(urlParamsStr.indexOf('?')!=-1){
					requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
          console.log("pdfUrlBazm", pdfUrlBazm)
          this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(requestUrl);
          this.dialog = true;
				}
      }else{
        console.log("pdfUrlBazm", pdfUrlBazm)
        this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
        this.dialog = true;
      }
    },
    wqHeTong1() {
      // let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
      // let pdfUrlBazm = window.baseConfig.baseUrl + `/export/file/download?id=1023&qlzl=ygdj&ywbh=${this.paramData.ywbh}`
      // console.log("pdfUrlBazm",pdfUrlBazm)
      // this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
      // this.dialog = true;

      let mbid = 1023;
      this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/export/file/download?id=${mbid}&qlzl=ygdj&ywbh=${this.paramData.ywbh}`) });
    },
    wqHeTong2() {
      let mbid = 1023;
      this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/export/file/download?id=${mbid}&qlzl=dyyg&ywbh=${this.paramData.ywbh}`) });
    },
    //申请提取监管资金 连云港
    goTqjgzjFn() {
      window.bitPlugins.bitWebView(`http://218.92.10.26:8090/unicloudinlet.html`);
    },
    //
    godbsqFn() {
      this.$confirm('此功能正在开发中!', [{ text: '知道了' }]);
      //window.bitPlugins.bitWebView(`http://218.92.10.26:8090/unicloudinlet.html`);
    },
    goDjfpxx(){
		this.$confirm('暂未查到登记费票，请重试！', [{text: '知道了',onPress: async () => {
					this.refreshDjfpFn();
				}
			}
		]);
	},
    //支付结果状态查询
    payReload() {
      if(window.baseConfig.versionType.indexOf('宝鸡') != -1||window.baseConfig.versionType.indexOf('延安') != -1){
        let data = { ywbh: this.ywbh,serviceName:"sxBaojiPay" };
        this.$http.post('/pay/queryPayResult',data).then(res=>{
          this.$confirm(res.msg, [
            {
              text: '确定',
              onPress: () => { }
            }
          ]);
        })
      }else{
        let data = { ywbh: this.ywbh };
        this.$http.post('/pay/queryPayResultYwbh', data).then(res => {
          this.$confirm(res.msg, [
            {
              text: '确定',
              onPress: () => { }
            }
          ]);
        });
      }
    },
    //下载产权证OFD文件
    downloadOFD() {
      function checkMobile() {
        var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
          "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
          "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
          "Opera Mini", "Opera Mobi",
          "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
          "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
          "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
        var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
        var user_agent = navigator.userAgent.toString();
        for (let i = 0; i < pda_user_agent_list.length; i++) {
          if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
            return true;
          }
        }
        var appName = navigator.appName.toString();
        for (let i = 0; i < pda_app_name_list.length; i++) {
          if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
            return true;
          }
        }
        return false;
      }
      if (checkMobile()) {
        //移动端------
        let u = navigator.userAgent;
        let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
        let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if (isAndroid) {
          //这个是安卓操作系统
          axios.get(this.cqzOfdUrl, {
            responseType: 'arraybuffer',
            headers: { AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' }
          }).then(res => {
            this.$loading.hide()
            let blob = new Blob([res.data], { type: 'application/ofd;charset=UTF-8' })
            let fileNamet = '不动产登记证明证书.ofd'
            var link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = fileNamet;
            link.click();
            window.URL.revokeObjectURL(link.href) //释放内存
          })
        }
        if (isIOS) {
          //这个是ios操作系统
          this.dialog_xiazai = true;//使用复制链接的方法
        }
      } else {
        let pdfViewer = document.querySelector('.pdfViewer')
        //pc端------------
        axios.get(this.cqzOfdUrl, {
          responseType: 'arraybuffer',
          headers: { AITTUSERTOKEN: window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '' }
        }).then(res => {
          this.$loading.hide()
          let blob = new Blob([res.data], { type: 'application/ofd;charset=UTF-8' })
          let fileNamet = '不动产登记证明证书.ofd'
          var link = document.createElement('a');
          link.href = window.URL.createObjectURL(blob);
          link.download = fileNamet;
          link.click();
          window.URL.revokeObjectURL(link.href) //释放内存
        })
      }
    },
    //完税证明下载
    downloadPDf() {//下载文件
      function checkMobile() {
        var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
          "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
          "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
          "Opera Mini", "Opera Mobi",
          "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
          "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
          "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
        var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
        var user_agent = navigator.userAgent.toString();
        for (let i = 0; i < pda_user_agent_list.length; i++) {
          if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
            return true;
          }
        }
        var appName = navigator.appName.toString();
        for (let i = 0; i < pda_app_name_list.length; i++) {
          if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
            return true;
          }
        }
        return false;
      }
      if (checkMobile()) {
		//盐城加密处理
		if(window.baseConfig.versionType.indexOf('盐城') != -1){
			let urlObj = this.$bit.transformUrlToObj(this.wszmlj);
			let paramsObj = {...urlObj};
			let requestUrl=this.wszmlj.split( '?' )[ 0 ];
			let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
			if(urlParamsStr.indexOf('?')!=-1){
				requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
				this.wszmlj=requestUrl
			}
		}
        //移动端------
        let u = navigator.userAgent;
        let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
        let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if (isAndroid) {
          //这个是安卓操作系统
          if (window.baseConfig.versionType == '连云港') {//连云港市 我的连云港
            window.bitPlugins.openInBrowseLyg(this.wszmlj).then(res3 => {//打开外部浏览器
            })
          } else {
            window.location.href = this.wszmlj;
          }
        }
        if (isIOS) {
          //这个是ios操作系统
          this.dialog = true;//使用复制链接的方法
        }
      } else {
		//盐城加密处理
		if(window.baseConfig.versionType.indexOf('盐城') != -1){
			let urlObj = this.$bit.transformUrlToObj(this.wszmlj);
			let paramsObj = {...urlObj};
			let requestUrl=this.wszmlj.split( '?' )[ 0 ];
			let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
			if(urlParamsStr.indexOf('?')!=-1){
				requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
				this.wszmlj=requestUrl
				let pdfViewer = document.querySelector('.pdfViewer')
				//pc端------------
				window.open(this.wszmlj);
				
			}
		}else{
			//pc端------------
			window.open(this.wszmlj);
		}
      }
    },
    copy() {
      var copycode = document.getElementById("form_tone");
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
    },
    async hasExpress() {
      await this.$http
        .post("/adiAllPost/yth-ems-isExist", {
          ywbh: this.paramData.ywbh
        }).then(res => {
          this.ydKdxx = res.ydxx ? res.ydxx : ''
          this.jdKdxx = res.jdxx ? res.jdxx : ''
        })
    },
    goExpressDetail(kdxx, type) {
      this.$router.push(`/expressDetail?ywbh=${kdxx.ywbh}&waybillNo=${kdxx.waybillNo}&type=${type}`)
    },
    async getPaymentCode() {
      await this.$http
        .post("/sfzj/getJksbm", {
          ywbh: this.paramData.ywbh
        }).then(res => {
          this.paymentCode = res
        })
    },
    copyPaymentCode() {
      const el = document.createElement('input')
      // 给input元素赋值需要复制的文本
      el.setAttribute('value', this.paymentCode)
      // 将input元素插入页面
      document.body.appendChild(el)
      // 选中input元素的文本
      el.select()
      // 复制内容到剪贴板
      document.execCommand('copy')
      // 删除input元素
      document.body.removeChild(el)
      this.$message.success('已复制缴款码到剪贴板！')
    },
    //2022-12-20 查询过户结果
    async getTransferResult() {
      await this.$http.post('/adiAllPost/yth-ldgh-ghjg', {
        ywbh: this.paramData.ywbh
      }).then(res => {
        this.transferResult = res
      })
    },
    //20230112 铜陵 工作人员资规 交款时可手动提交到下一步
    //20230112 体验区 工作人员资规或则住建 交款时可手动提交到下一步
    async jkbzsubmitFn(lc) {
      if (((this.isTongLing||this.isYanAn)&& this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) || (this.versionType.indexOf('体验区') != -1 && (this.grInfo.dwinfo.dwlb.indexOf('资规') != -1 || this.grInfo.dwinfo.dwlb.indexOf('住建') != -1))) {
        await this.$confirm('是否确定已完成线下交款,并提交到下一步骤?', [{ text: '取消' }, {
          text: '确定', onPress: async () => {
            await this.$http.post('/workflow/jkbzsubmit', {
              hdxh: this.paramData.ywxh,
              ywbh: this.paramData.ywbh,
              yijian: '同意,已线下交款!'
            }).then(async res => {
              await this.$message.success('提交成功!');
              await this.$bit.router.back();
            })
          }
        }])
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.yjnr-span {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
}
.yjnr-span-l {
  white-space: nowrap;
  margin-right: 5px;
}
.yjnr-span-r {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
}
.yjnr-span-item {
  display: inline-block;
}
.bz {
  font-size: 17px;
  font-weight: 600;
  line-height: 24px;
}
.sj {
  font-size: 15px;
  opacity: 0.85;
  margin-bottom: 6px;
  padding: 0 3px;
}
.zw {
  min-height: 30px;
}
.pdf-iframe {
  width: 100%;
  height: calc(100vh - 60px);
  padding: 0;
  margin: 0;
  background-color: black;
}
.btPosition {
  display: block;
  position: absolute;
  right: 0;
  max-width: 65%;
}
.btPosition2 {
  position: absolute;
  right: 0;
  // z-index: 11!important;
}
.btPositionOne {
  position: absolute;
  right: 0;
  z-index: 11;
}
.btPositionNoOne {
  position: absolute;
  right: 0;
  z-index: 2;
}
.speed_dial {
  margin-top: 28px;
  margin-right: 22px;
  // z-index: 55!important;
}
.zzhxxStyle {
  margin-top: 10px;
  background-color: #66cdaa;
}
.head_line {
  font-size: 17px;
  margin-left: 10px;
  height: 30px;
  line-height: 30px;
}
.payReload {
  font-size: 14px;
  text-decoration: underline;
  color: #64b5f6;
}
.dingge {
  width: 100%;
  height: 35px;
  background: #f3f3f3;
  position: absolute;
  top: 0px;
  left: 0px;
}
</style>
