<template>
    <div>
        <div class="page-zjjg" :class="{'page-zjjg-two':(ywdy.hddy.hdwzh!='首活动'&&ywdy.hddy.hdmc!='发起结算')}" ref="pageZjjg" v-if="!ifShow">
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
                    <!-- 20240312北海注销展示修改 -->
                    <v-card v-if="ywdy.hddy.sjywmc=='存量房资金监管'"  outlined>
                        <v-card-text v-for='(dw,indext) in  maimaidata.yd_gr'  :key="dw.dwqch+indext"  class="pa-2 pb-3 pt-1">
                            <v-row  v-if="dw.qllb == '所有权'"     class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="姓名" v-model="dw.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件名称" v-model="dw.zjlb"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件号码" v-model="dw.zjhm"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="电话号码" v-model="dw.lxdh"></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="联系地址" v-model="dw.dz"></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <v-card v-else-if="ywdy.hddy.sjywmc=='存量房资金监管注销'"  outlined>
                        <v-card-text v-for='(dw,indext) in  maimaidata.yd_gr'  :key="dw.dwqch+indext"  class="pa-2 pb-3 pt-1">
                            <v-row  v-if="dw.qllb == '所有权'"     class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="姓名" v-model="dw.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件名称" v-model="dw.zjlb"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件号码" v-model="dw.zjhm"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="电话号码" v-model="dw.lxdh"></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="联系地址" v-model="dw.dz"></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <v-card v-else  outlined>
                        <v-card-text v-for='(dw,indext) in  data.yd_gr'  :key="dw.dwqch+indext"  class="pa-2 pb-3 pt-1">
                            <v-row  v-for='(gr,index) in  dw.grxx'  :key="gr.zjhm+index"    class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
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
                        </v-card-text>
                    </v-card>

                     <div class="bit-title">
                        <bit-title title="买方"></bit-title>
                    </div>
                  
                    <v-card v-if="ywdy.hddy.sjywmc=='存量房资金监管'" outlined>
                        <v-card-text v-for='(dw,indext) in maimaidata.jd_gr' :key="dw.dwqch+indext" class="pa-2 pb-3 pt-1">
                            <v-row  v-if="dw.qllb == '所有权'"     class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="姓名" v-model="dw.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件名称" v-model="dw.zjlb"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件号码" v-model="dw.zjhm"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="电话号码" v-model="dw.lxdh"></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="联系地址" v-model="dw.dz"></bit-input>
                                </v-col>
                            </v-row>
                            
                        </v-card-text>
                    </v-card>
                    <v-card v-else-if="ywdy.hddy.sjywmc=='存量房资金监管注销'" outlined>
                        <v-card-text v-for='(dw,indext) in maimaidata.jd_gr' :key="dw.dwqch+indext" class="pa-2 pb-3 pt-1">
                            <v-row  v-if="dw.qllb == '所有权'"     class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="姓名" v-model="dw.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件名称" v-model="dw.zjlb"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件号码" v-model="dw.zjhm"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="电话号码" v-model="dw.lxdh"></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="联系地址" v-model="dw.dz"></bit-input>
                                </v-col>
                            </v-row>
                            
                        </v-card-text>
                    </v-card>

                    <v-card v-else outlined>
                        <v-card-text v-for='(dw,indext) in data.jd_gr' :key="dw.dwqch+indext" class="pa-2 pb-3 pt-1">
                            <v-row v-for='(gr,indext) in dw.grxx' :key="gr.zjhm+indext"   class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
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
                            
                        </v-card-text>
                    </v-card>
                   
                </v-tab-item>

                <v-tab href="#tab_zijin"  key="tab_zijin" title="资金监管">
					<span>资金监管</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zijin" key="tab_zijin">
                     <zjjg_clf :clfdkje="clfdkje" :sscjjg='sszjjgjg' :bg_mmcjjg='bg_mmcjjg' :sfkje='sfkje' :maimaidata='maimaidata' :tuikuandata='tuikuandata' ref='zjjg_clf'  :datainfo="data" :caneditinfo ='canEdit' :ywdy="ywdy" :ywbh="ywbh"   :htyl="ht" ></zjjg_clf>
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

                <template  v-for="(ht, index) in zxmm">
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

                <v-tab v-if="(sfdlr||!mmface||!faceStatus)&&isChongQing&&(grInfo.dwinfo.dwlb=='保证企业'||grInfo.dwinfo.dwlb=='银行')" href="#tab_fujian"  key="tab_fujian" title="附件">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                    
                    <div v-if="zjlbData.length>0" class="modules-content" >
                        <!-- <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div> -->
                        <up-load  :ywbh="ywbh" :xczupload ='false' :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
                    </div>
                </v-tab-item>

                <v-tab v-if="ywdy.hddy.sjywmc.indexOf('退款')<0"  href="#tab_xgfujian"  key="tab_xgfujian" title="相关附件">
                    <span>买卖业务附件</span>
                </v-tab>
                <v-tab-item :eager='showTabItem' value="tab_xgfujian" key="tab_xgfujian">
                    <div v-if="xiangguan.length>0" class="modules-content" >
                        <up-load  :ywbh="ywbh"  :uploadAble="false" :zjlbData="xiangguan"></up-load>
                    </div>
                    <div v-else>买卖业务未上传相关附件</div>
                </v-tab-item>
            </v-tabs>

        </div>
        
        <btn ref="btn"  :btnType="btnType"></btn>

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
import zjjg_clf from '../cq_clf/components/zjjg_clf.vue'
import cq_qianzimixin from '../cq_clf/cq_qianzimixin.js'
import QRCode from "qrcodejs2";
export default {
    components: { btn,upLoad,xuanfukuang,htyl,qzhSearch,zjjg_clf},
    name:'detail_clf_zijin',
    mixins: [cq_qianzimixin],
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.$loading.show()

        await this.getYwdy()
        await this.initHT()
        await this.getRight()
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

        if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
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
            versionType: window.baseConfig.versionType,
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
            faceStatus:true,
            
            //是否需要电子签名签名
            needQianZi:true,

            grlb:'',
            sfyd:"",
            //判断经纪人是否开始进行签名或者进行分享同意阶段
			acceptObj:{},

            yinhangselect:[],
            //买卖业务附件
            xiangguan:[],

            tuikuandata:{},
            maimaidata:{},

            //上手资金监管的价格
            sszjjgjg:'',
           
            //未成年人代理人
            sfdlr:false,
            mmface:true,
            mmzt:true,

            //北海代理人模式
            jdyddlr:false,
            externalDevices:null,

            //如果上手业务时存量房买卖抵 查询的首付款金额
            sfkje:0,
            //查询的买卖的成交加个
            bg_mmcjjg:0,

            //查询买卖业务的贷款金额
            clfdkje:0,

            //查询买卖注销的合同
            zxmm:[],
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
            if(this.data.hd.sjywmc=='存量房资金监管注销'){
                if(this.data.hd.mmzxywbh){
                    this.$api.getZjList({ ywbh: this.data.hd.mmzxywbh }).then(res=>{
                        this.xiangguan =  res.total
                        this.xiangguan = this.xiangguan.filter(file=>{
                            return  file.uploadList.length && file.uploadList.length>0
                        })
                    })
                }
             
            }else{
                this.$api.getZjList({ ywbh: this.data.glywbh }).then(res=>{
                    this.xiangguan =  res.total
                    this.xiangguan = this.xiangguan.filter(file=>{
                        return  file.uploadList.length && file.uploadList.length>0
                    })
                })
            }
          
        },
        //获取业务数据
        getdata(callback){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(async rest=>{
                let res = rest
                this.tuikuandata = rest

                if(this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
                    res = await this.$api.queryDetailData({ywbh:res.ssywbh})
                }
                this.data = res
                
                if(this.ywdy.hddy.sjywmc=='存量房资金监管'){
                    this.maimaidata = await this.$api.queryDetailData({ywbh:res.glywbh})
                    if(this.maimaidata.hd.hdmc=='申请'){
                        this.mmzt = false
                    }
                    //如果是存量房买卖抵押业务 需要查询合同里面的首付款金额
                    if(this.maimaidata.hd.sjywmc.indexOf('抵')>=0){
                        let sfk = await this.$http.get('/query/sfkje?ywbh='+this.ywbh)
                        this.sfkje = sfk.sfkje
                    }
                }
                if(this.ywdy.hddy.sjywmc=='存量房资金监管注销'){
                    if(res.hd.mmzxywbh){
                        this.maimaidata = await this.$api.queryDetailData({ywbh:res.hd.mmzxywbh})
                        this.initmmzxHT(res.hd.mmzxywbh)
                    }
                }
                if(this.ywdy.hddy.sjywmc=='存量房资金监管变更'){
                    this.$api.queryDetailData({ ywbh: res.ssywbh }).then(async zjjg=>{
                        if(zjjg.zjjg&&zjjg.zjjg.jgxx&&zjjg.zjjg.jgxx.cjjg){
                            this.sszjjgjg = zjjg.zjjg.jgxx.cjjg
                        }
                        this.clfdkje = await this.$http.get('/v2/business/get/dkje?ywbh='+this.ywbh)
                    })
                    let sfk = await this.$http.get('/query/sfkje?ywbh='+this.ywbh)
                    this.sfkje = sfk.sfkje
                    this.bg_mmcjjg = sfk.cjjg
                }

                
                
                if(!(this.data.zjjg&&this.data.zjjg.ydzhxx)){
                    this.data.zjjg.ydzhxx = {}
                }
                if(!(this.data.zjjg&&this.data.zjjg.jdzhxx)){
                    this.data.zjjg.jdzhxx = {}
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
                    if(jd.grqch==this.grInfo.grqch&&jd.zjhm==this.grInfo.zjhm){
                        this.sfyd = '将登'
                        this.grlb = jd.grlb
                    }
                })

                this.data.yd_gr.forEach(yd=>{
                    if(yd.grqch==this.grInfo.grqch&&yd.zjhm==this.grInfo.zjhm){
                        this.sfyd = '已登'
                        this.grlb = yd.grlb
                    }
                })

                 //判断人脸识别是否失败
                if(this.data.hd&&this.data.hd.faceStatus){
                    for(let key in this.data.hd.faceStatus){
                        if(!this.data.hd.faceStatus[key]){
                            this.faceStatus = false
                        }
                    }
                }
                if(this.data.hd&&this.data.hd.faceStatus){
                    for(let key in this.data.hd.faceStatus){
                        if(!this.data.hd.faceStatus[key]){
                            this.faceStatus = false
                        }
                    }
                }
                //判断买卖业务的人脸识别是否成果
                if(this.maimaidata.hd&&this.maimaidata.hd.faceStatus){
                    for(let key in this.maimaidata.hd.faceStatus){
                        if(!this.maimaidata.hd.faceStatus[key]){
                            this.mmface = false
                        }
                    }
                }
               
                //判断是否是代理人模式
                this.data.zjr.forEach(item=>{
                    if(item.grlb=='法定代理人'){
                        this.sfdlr = true
                    }
                    if(this.data.hd.sjywmc.indexOf('注销')>=0&&(item.zjrlb=='将登代理人'||item.zjrlb=='已登代理人')){
                        this.jdyddlr = true
                    }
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

        initmmzxHT(zxmmywbh){
			this.$loading.show()
            this.$api.queryhtpage({ywbh:zxmmywbh}).then(res=>{
                this.zxmm = res.htyl.filter(item=>{return item.mc == '解除买卖合同协议书'})
                this.$loading.hide()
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
        async jiesuanpost(){
            this.$loading.show()
            if(this.versionType.indexOf('重庆')>=0){
                let pass =  await this.$http.get('/validate/validate/original/complete?ywbh='+this.ywbh)
                if(pass&&!pass.isPass){
                    this.$message.error(pass.mesg)
                    this.$loading.hide()
                    return false
                }
            }
            this.$loading.show()
            //校验是否完成过户
            http_no_response.get(`/validate/${this.ywbh}/${this.qzh}`).then(res=>{
                if(res.data.data){
                    this.$loading.show()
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
            if(!this.mmzt){
                // this.btnType = {backFn:'否',btns:[{str: `请先完成买卖合同签署`,color: '#1976d2',backFn:'否'}]}
                this.$loading.hide()
                this.ifShow = false
                return false
            }
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"){
                //单独资金监管业务新建 人脸认证失败
                if(!this.faceStatus&&this.isChongQing&&this.QianZiZhuangTai.status==1){
                    this.xxqms()
                    return false
                }
                if(this.data.hd.sjywmc.indexOf('注销')>=0&&this.versionType.indexOf('北海')>=0){
                    this.btnType = {
                        btn:[]
                    }
                    this.$loading.hide()
                    this.ifShow = false
                    return false
                }
                //买卖业务是代理人模式 或者人脸认证失败
                if((this.sfdlr||!this.mmface)&&this.isChongQing){
                    this.zjxxqms()
                    return false
                }
                //退款业务按钮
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
                if(this.ywdy.hddy.llywmc.indexOf('变更')>=0&&(this.QianZiZhuangTai.status==0||!this.needQianZi)){
                    this.canEdit = true;
                    this.changgebtnTypeFn()
                    return false
                }
                //北海注销业务 窗口模式
                // if(this.jdyddlr&&this.versionType.indexOf('北海')>=0){
                //     this.bhckzx()
                //     return false
                // }
                
                //先判断是否拥有监管资金子账号 没有则显示获取按钮  判断是否为注销业务  注销业务直接开始签名
                if(this.data.zjjg.jgzzh!=''&&this.data.zjjg.jgzzh!=null&&this.data.zjjg.jgzzh!=undefined){
                    //判断是否需要电子签名签名 不需要电子签名签名 就走系统的同意流程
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
                                //判断当前登录人是否同意 同意则展示分享二维码签名 如果为不同意的状态则展示同意按钮
                                if(this.loginUser){
                                    this.shareCodeBtnFn()
                                }else{
                                    this.btnType = {
                                        tip: `请确认以上信息,如实无误!`,
                                        btns:[{
                                                str: `同意`,color: '#FF9652',backFn:'否',fn: async () =>{
                                                    await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'准所有权',grlb:this.grlb}).then(async res4=>{
                                                            await this.$loading.hide();
                                                            await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
                                                                await this.$bit.router.replace('/list_history');
                                                            }}])
                                                        })
                                                    })
                                                }
                                            }]
                                    }
                                }
                            }
                        }
                    }else{
                        //判断签名是否完成且判断是否需要第三方签名
                        if(this.QianZiZhuangTai.status==1){
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    backFn:'否',
                                    btns:[
                                        {
                                            str: `分享签名二维码`,
                                            color: '#FF9652',
                                            fn: async () =>{
                                                let shareConfig={
                                                        config1: `扫码前往电子签名页面:`,
                                                        config2: '有待签署的文件',
                                                        config11: '业务编号:',
                                                        config22: this.ywbh,
                                                        config3: `请您确认签名信息是否无误`
                                                        }
                                                this.$bit.shareCodeFn(shareConfig, '/detail_clf_zijin', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                            }
                                        },
                                        {
                                            str: `前往电子签名页面`,
                                            color: '#FF9652',
                                            fn: async () =>{
                                                this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请资金监管'}})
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
                                            str: `分享签名二维码给买卖双方`,
                                            color: '#FF9652',
                                            fn: async () =>{
                                                let shareConfig={
                                                        config1: `扫码前往电子签名页面:`,
                                                        config2: '有待签署的文件',
                                                        config11: '业务编号:',
                                                        config22: this.ywbh,
                                                        config3: `请您确认签名信息是否无误`
                                                        }
                                                this.$bit.shareCodeFn(shareConfig, '/detail_clf_zijin', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                            }
                                        },
                                    ]
                                }
                            }
                            
                        }else if(this.QianZiZhuangTai.status==2){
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
                        }else{
                            this.btnType = {
                                tip: `请确认以上信息,如实无误!`,
                                backFn:'否',
                                btns:[
                                    {tip: `请确认以上信息,如实无误!`,
                                        str: `开始签名任务`,
                                        color: '#FF9652',
                                        fn: async () =>{
                                        this.BeginnewQianZi(()=>{
                                            this.$loading.show()
                                            this.getdata(()=>{
                                                this.$loading.show()
                                                this.btnTypeFn()
                                            })
                                        })
                                        }
                                    },
                                
                                ]
                            }  
                        }
                    }
                }
                else{
                    let str1 = '生成监管子账号'
                    let str2 = '监管子账号生成后，将不能随意更改买卖双方银行账号信息，确认继续操作吗？'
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
                                str: str1,
                                color: '#FF9652',
                                fn: async () =>{
                                if(!this.$refs.zjjg_clf.validate()&&this.status==3){
                                    this.$message.error('资金监管信息填写完整')
                                    return false
                                }
                                this.$confirm(str2,[ 
                                    {
                                        text:'取消',
                                        onPress:()=>{
                                        }
                                    },
                                    {
                                        text:'确定',
                                        onPress:async ()=>{
                                            this.jgyhData.forEach(item=>{
                                                if(item.dwqch == this.data.zjjg.jgxx.dwqch){
                                                    this.data.zjjg.jgxx.dwxh = item.dwxh
                                                }
                                            })
                                            this.$loading.show()
                                            await this.$api.saveData(this.data)
                                            this.$loading.show()
                                            this.$api.getXnzzh({ywbh: this.ywbh}).then(res=>{
                                                this.$message.success('操作成功')
                                                this.$loading.show()
                                                //生成监管子账号之后再发起签章签名任务
                                                if(this.needQianZi){
                                                    this.BeginnewQianZi(()=>{
                                                        this.$loading.show()
                                                        this.getdata(()=>{
                                                            this.$loading.show()
                                                            this.btnTypeFn()
                                                        })
                                                    })
                                                }else{
                                                    //不需要电子签名签名就保存个信息为1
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
            } 
            if(this.ywdy.hddy.hdmc == "签字完成"&&!this.beihai){
                if(this.data.zjjg.dzje==0||this.data.zjjg.dzje==null||this.data.zjjg.dzje==undefined||this.data.zjjg.dzje==''){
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
                }else if(this.data.zjjg.dzje!=this.data.zjjg.jgxx.cjjg){
                    if(this.data.zjjg.dzje>this.data.zjjg.jgxx.cjjg&&this.grInfo.dwinfo.dwlb=='有房家庭'){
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
                    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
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
                    
                }
            } 
            if(this.ywdy.hddy.hdmc == "结算一审"||this.ywdy.hddy.hdmc == "结算二审"||this.grInfo.dwinfo.dwlb=='保证企业'||this.grInfo.dwinfo.dwlb=='银行'){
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


            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.sjywmc == '存量房资金监管'&&this.versionType.indexOf('北海')>=0){
                this.btnType = {
                    tip: `请等待不动产登簿`,
                    btns:[]
                }
            }
            
            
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

                                this.data.hd.clfzjjgYhkhJdYhmc  = this.data.zjjg.jdzhxx.khyh
                                this.data.hd.clfzjjgYhkhJdYhkh  = this.data.zjjg.jdzhxx.yhzh

                                this.data.hd.clfzjjgYhkhYdYhmc = this.data.zjjg.ydzhxx.khyh
                                this.data.hd.clfzjjgYhkhYdYhkh = this.data.zjjg.ydzhxx.yhzh
                            }catch(e){

                            }
                            if(this.versionType.indexOf('重庆')>=0){
                                this.$refs.zjjg_clf.changeData()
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
                            if(this.versionType.indexOf('重庆')>=0){
                                this.$refs.zjjg_clf.changeData()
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
                    //北海存量房资金是否足额到账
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
                    await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                    await this.$http.post('/jgdzqz/sealBindSign',{ywbh:this.$route.query.ywbh})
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
        //线下签写模式
        xxqms(){
            this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns:[{str: `线下签`,color: '#FF961976d252',backFn:'否',fn: async () =>{
                    // this.$confirm('使用线下签将删除电子签名数据,是否采用线下签署',[
                    //     {text:'取消',onPress:()=>{}},
                    //     {text:'确定',onPress:async ()=>{
                    //         this.$loading.show()
                    //         if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                    //             await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb})
                    //         }
                    //         await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                    //         this.QianZiZhuangTai  = {status : 0}
                    //         this.btnTypeFn()
                    //     }},
                    // ])
                    this.$confirm('资金监管线下签,需前往住建投或监管银行窗口线下办理！',[
                        {text:'确定',onPress:async ()=>{}},
                    ])
                }}]
            }
            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                this.btnType.push({
                    str: `前往电子签名页面`,color: '#FF9652',fn: async () =>{
                        this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请资金监管'}})
                    }
                })
            }
             if(this.grInfo.dwinfo.dwlb=='保证企业'||this.grInfo.dwinfo.dwlb=='银行'){
                this.zjxxqbtn()
            }
            this.$loading.hide()
            this.ifShow = false
            return false
        },
        zjxxqms(){
            this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns:[{str: `线下签`,color: '#FF9619',backFn:'否',fn: async () =>{
                    this.$confirm('资金监管线下签,需前往住建投或监管银行窗口线下办理！',[
                        {text:'确定',onPress:async ()=>{}},
                    ])
                }}]
            }
            if(this.grInfo.dwinfo.dwlb=='保证企业'||this.grInfo.dwinfo.dwlb=='银行'){
                this.zjxxqbtn()
            }
            this.$loading.hide()
            this.ifShow = false
            return false
        },
        //保证企业和银行帮助按钮
        zjxxqbtn(){
            this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns:[]
            }
            if(this.data.zjjg.jgzzh==''||this.data.zjjg.jgzzh==null||this.data.zjjg.jgzzh==undefined){
                this.btnType.btns.push({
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
                })
            }
            if(this.ywdy.hddy.sjywmc=='存量房资金监管注销'){
                this.btnType.btns.unshift({
                    str: `协议文本签章下载`,
                    color: '#FF9652',
                    fn: async () =>{
                        await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                        await this.$api.queryhtpage({ ywbh:this.ywbh})
                        await this.$http.post('/jgdzqz/sealBindSign',{ywbh:this.ywbh})
                        let data =  await this.$http.post('/adiAllPost/dsj-dzyq-sealBindSign', {ywbh: this.ywbh})
                        this.downloadFn(data.data[0].base64)
                    }
                })
            }else{
                this.btnType.btns.unshift({
                    str: `协议文本签章下载`,
                    color: '#FF9652',
                    fn: async () =>{
                        if(this.data.zjjg.jgzzh==''||this.data.zjjg.jgzzh==null||this.data.zjjg.jgzzh==undefined){
                            this.$confirm('下载签章文件将生成电子印章,生成电子印章之后将不能继续修改信息,请确认信息是否无误!',[
                                {text:'取消',onPress:()=>{}},
                                {text:'确定',onPress:async ()=>{
                                    this.$loading.show()
                                    await this.$api.saveData(this.data)
                                    await this.$api.getXnzzh({ywbh: this.ywbh})
                                    this.getdata(async ()=>{
                                        if(this.data.zjjg.jgzzh==''||this.data.zjjg.jgzzh==null||this.data.zjjg.jgzzh==undefined){
                                                this.$loading.hide()
                                                this.$confirm('业务数据异常!',[
                                                    {text:'取消',onPress:()=>{
                                                        this.btnTypeFn()
                                                    }},
                                                ])
                                        }else{
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                            await this.$api.queryhtpage({ ywbh:this.ywbh})
                                            await this.$http.post('/jgdzqz/sealBindSign',{ywbh:this.ywbh})
                                            let data =  await this.$http.post('/adiAllPost/dsj-dzyq-sealBindSign', {ywbh: this.ywbh})
                                            this.downloadFn(data.data[0].base64)
                                        }
                                    })
                                
                                }},
                            ])
                        }else{
                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                            await this.$api.queryhtpage({ ywbh:this.ywbh})
                            await this.$http.post('/jgdzqz/sealBindSign',{ywbh:this.ywbh})
                            let data = await this.$http.post('/adiAllPost/dsj-dzyq-sealBindSign', {ywbh: this.ywbh})
                            this.downloadFn(data.data[0].base64)
                        }
                        
                    }
                })
            }
           
            this.btnType.btns.push({
                str: `提交`,
                color: '#FF9652',
                fn: async () =>{
                    let fujianvalidate = true
                    this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'){
                            fujianvalidate = false
                        }
                    })
                    if(this.ywdy.hddy.sjywmc!='存量房资金监管注销'&&!this.$refs.zjjg_clf.validate()&&this.status==3){
                        this.$message.error('资金监管信息填写完整')
                        return false
                    }
                    if(!fujianvalidate){
                        this.$message.error('请先上传附件！')
                        return false
                    }
                    this.$loading.show()
                    this.jgyhData.forEach(item=>{
                        if(item.dwqch == this.data.zjjg.jgxx.dwqch){
                            this.data.zjjg.jgxx.dwxh = item.dwxh
                        }
                    })
                    
                    await this.$api.saveData(this.data)
                    if(this.data.zjjg.jgzzh==''||this.data.zjjg.jgzzh==null||this.data.zjjg.jgzzh==undefined){
                        await this.$api.getXnzzh({ywbh: this.ywbh})
                        this.getdata(()=>{
                           if(this.data.zjjg.jgzzh==''||this.data.zjjg.jgzzh==null||this.data.zjjg.jgzzh==undefined){
                                this.$loading.hide()
                                this.$confirm('业务数据异常!',[
                                    {text:'取消',onPress:()=>{
                                        this.btnTypeFn()
                                    }},
                                ])
                           }
                        })
                    }
                    this.$loading.show()
                    this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                        await this.$loading.hide();
                        await this.$message.success("成功!");
                        this.$bit.router.replace("/index");
                    })

                }
            })
        },

        //签章文件保存下载
        downloadFn(data){
            let byteString = atob(data);
            let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
            let intArray = new Uint8Array(arrayBuffer); //创建视图
                for (let i = 0; i < byteString.length; i++) {
                    intArray[i] = byteString.charCodeAt(i);
                }
            let blob = new Blob([intArray],{type: 'application/pdf;charset=UTF-8'})
            let objectUrl = URL.createObjectURL(blob);
            let aLink =  document.createElement('a');//新添加的  尝试
            let evt = document.createEvent("HTMLEvents");
            evt.initEvent("click",true,true);
            if(this.ywdy.hddy.sjywmc=='存量房资金监管注销'){
                aLink.download = '解除协议确认书';//新添加的  尝试
            }else{
                aLink.download = '资金监管协议';//新添加的  尝试
            }
            
            aLink.href=objectUrl;
            aLink.click() 
        },
        //北海窗口办理注销
        bhckzx(){
            if(this.grInfo.dwinfo.dwlb=='住建/房管'){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns:[{str: `提交`,color: '#FF9652',backFn:'否',fn: async () =>{
                        this.$confirm('确定买卖双方已签名确认!',[
                            {text:'取消',onPress:()=>{
                                this.tab = 'tab_danwei'
                            }},
                            {text:'确定',onPress:()=>{
                                this.$loading.show();
                                this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                    this.$loading.hide();
                                    this.$message.success("成功!");
                                    this.$bit.router.replace("/index");
                                })
                            }},
                        ])
                           
                    }}]
                }
            }else{
                // this.btnType = {
                //     tip: `请确认以上信息,如实无误!`,
                //     btns:[{str: `窗口办理`,color: '#FF9652',backFn:'否',fn: async () =>{
                //         this.$confirm('存在代理人时,需前往线下窗口办理!',[
                //             {text:'确定',onPress:()=>{}},
                //         ])
                //     }} ]
                // }
            }
            this.$loading.hide()
            this.ifShow = false
            return false
        },
        
        //外设签名(先实名在签名)
		signature(gr) {
            if (this.data.ywbh) {
                //北海 延安线下不进行身份证固化
                //20210616 张老师指示铜陵线下不进行人证固化
                if(this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('铜陵')!=-1){
                    let params = {
                        gr: {
                            grqch: gr.grqch,
                            zjhm: gr.zjhm,
                            zjlb: gr.zjlb,
                        },
                        name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
                        uuid: this.$bit.uuid(),
                    };
                        this.externalDevices.signature(params).then(async (res1) => {
                            this.$loading.show();
                            let arr = [
                                {
                                zjmc: "电子签名",
                                czzt: gr.grqch,
                                czztdm: gr.zjhm,
                                suffix: "png",
                                imgdata: res1.value.img,
                                },
                            ];
                            if (params.name == "signbitKycFn") {
                                arr.unshift({
                                zjmc: "现场照",
                                czzt: gr.grqch,
                                czztdm: gr.zjhm,
                                imgdata: res1.value.cameraImage,
                                });
                            }
                            console.log(arr);
                            this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
                                try {
                                this.$parent.$parent.$children[
                                    this.$parent.$parent.$children.length - 1
                                ].$children[0].refresh();
                                await this.$loading.hide();
                                } catch (e) {
                                await this.$loading.hide();
                                }
                            });
                        }).catch(err=>{
                            console.log(err)
                        });
                }
            } else {
                this.$confirm("未获取到业务编号!", [{ text: "知道了" }]);
            }
		},

         //添加开启线下签时发送短信
        sendMessage(){
            let phone = []
            this.modulesData.jd_gr.forEach(jd=>{
                jd.grxx.forEach(people=>{
                    if(phone.indexOf(people.lxdh)<0){
                        phone.push(people.lxdh)
                    }
                })
            })
            this.modulesData.yd_gr.forEach(yd=>{
                yd.grxx.forEach(people=>{
                    if(phone.indexOf(people.lxdh)<0){
                        phone.push(people.lxdh)
                    }
                })
            })
            this.$http.get('/send/mesg/onOffline?phones='+phone.toString())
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

::v-deep .v-messages__message{
    text-align: left !important;
    font-size: 12px;
}


</style>