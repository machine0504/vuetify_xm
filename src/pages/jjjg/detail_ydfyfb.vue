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
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select  :disabled='!canEdit' label="业务细类名称" :rules="formRules.NOEmpty" v-model="modulesData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                                        </v-col>
                                        <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input v-model='modulesData.hd.zxyy'  :rules="formRules.NOEmpty" required auto-grow  :disabled='!zxcanEdit' label="注销原因" ></bit-input>
                                        </v-col>
                                        <v-col v-if="state==2" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">  <bit-date :disabled='!canEdit' required :today="false"  auto-grow date label="发布截止日期" :noDefault='true' :rules="formRules.NOEmpty" v-model='modulesData.yd_ql.syq[0].qljsrq'></bit-date></v-col>
                                           
                                    </v-row>
                                </v-card-text>
                            </v-card>
                            <div v-if="modulesData.hd.hdwzh=='尾活动'&&modulesData.hd.zt==1&&ywdy.hddy.sjywmc.indexOf('注销')<0">
                                <div class="bit-title">
                                    <bit-title title="房源核验码编号"></bit-title>
                                </div>
                                <div  >
                                    <div v-if="modulesData.hd.ywxlxh == '80038'">CZHY{{ywbh}}</div>
                                    <div v-else>CSHY{{ywbh}}</div>
                                </div>
                              
                                <div class="bit-title">
                                    <bit-title title="房源核验码"></bit-title>
                                </div>
                                <canvas id="qrCanvas"></canvas>
                                <img 
                                    v-show="false"
                                    ref="centerImg" 
                                    style="display: none;" 
                                    src="@/assets/codeZJ.png" 
                                    alt="中间图片"
                                > 
                                <img 
                                    v-show="false"
                                    ref="grimg" 
                                    style="display: none;" 
                                    src="@/assets/codeGR.png" 
                                    alt="中间图片"
                                > 
                            </div>
                        </div>
                    </v-tab-item>
                    <v-tab href="#tab_diyaren"  key="tab_diyaren" title="权利人">
                        <span>权利人</span>
                    </v-tab>
                    <v-tab-item :eager='showTabItem'  value="tab_diyaren" key="tab_diyaren">
                    
                        <div class="modules-div">
                            <div>
                                <div class="bit-title"><bit-title title="权利人信息"></bit-title></div>
                                <v-form ref="submitgr" lazy-validation>
                                <div  v-for="(gr, index) in modulesData.yd_gr"  :key="'index1_'+index" class="modules-content">
                                    <v-card v-if="gr.qllb=='所有权'" outlined>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <v-col v-if="grInfo.dwinfo.dwlb=='住建/房管'&&modulesData.hd.hdmc=='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="姓名" v-model="gr.grqch" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件号码" v-model="gr.zjhm" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件类型" v-model="gr.zjlb" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :noDefault='true' :disabled='!canEdit' v-model="gr.lxdh" required auto-grow label="联系电话" ></bit-input>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                
                                    </v-card>
                                </div>
                                </v-form>
                            </div>
                        </div>
                    
                    </v-tab-item>
                    
                    <v-tab v-if="state==1||state==3" href="#tab_qixian"  key="tab_qixian" title="委托期限">
                        <span>委托内容</span>
                    </v-tab>
                    <v-tab-item :eager='showTabItem'  value="tab_qixian" key="tab_qixian">
                    
                        <div class="modules-div">
                            <div>
                                <div class="bit-title"><bit-title title="委托内容"></bit-title></div>
                                <v-form ref="submitform1" lazy-validation>
                                    <v-card  outlined>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">  <bit-date :disabled='!canEdit' required :today="false"  auto-grow date label="开始日期" :noDefault='true' :rules="formRules.NOEmpty" v-model='modulesData.yd_ql.syq[0].qlqsrq'></bit-date></v-col> -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">  <bit-date :disabled='!canEdit' required :today="false"  auto-grow date label="结束日期" :noDefault='true' :rules="formRules.NOEmpty" v-model='modulesData.yd_ql.syq[0].qljsrq'></bit-date></v-col>
                                           
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :noDefault='true' :disabled='!canEdit'  :rules="formRules.NOEmpty" v-model="modulesData.businessinfo.fyfbwtnr" required auto-grow label="其他委托内容" ></bit-input>
                                                </v-col>
                                            </v-row>
                                            <v-row class="pa-0 ma-0">
                                            
                                                
                                                <v-col v-if="modulesData.hd.ywxlxh == '80038'" cols="12" md="12" lg="6">
                                                    <!-- 优化后的容器：Flex布局保证垂直居中 -->
                                                    <div class="d-flex align-center">
                                                        <!-- 下拉框区域：固定宽度，去掉了臃肿的padding -->
                                                         <div class=" text-body-2 grey--text text--darken-2">
                                                            委托方式:
                                                        </div>
                                                        <div style="width: 130px; flex-shrink: 0;;margin-left: 5px;">
                                                            <v-select
                                                                required
                                                                :items="quanli"
                                                                :noDefault='true'
                                                                itemValue="dicvalue"
                                                                itemText="dickey"
                                                                :disabled='!canEdit'
                                                                :rules="formRules.NOEmpty"
                                                                v-model="modulesData.businessinfo.fyfbqlnr"
                                                                variant="outlined"
                                                                dense
                                                                outlined
                                                                hide-details
                                                                class="pt-0 mt-0"
                                                            ></v-select>
                                                        </div>
                                                        <!-- 右侧描述文字：紧跟下拉框，灰色字体 -->
                                                        
                                                    </div>
                                                    <!-- 新增提示语：放在下方，红色小字 -->
                                                    <div class="mt-1 text-caption error--text">
                                                        <v-icon small color="error" class="mr-1">mdi-alert-circle-outline</v-icon>
                                                        填写提醒：若选择“独家委托”，委托期限不能超过90天。
                                                    </div>
                                                </v-col>
                                                <v-col v-else cols="12" md="12" lg="6">
                                                    <!-- 优化后的容器 -->
                                                    <div class="d-flex align-center">
                                                        <div class="text-body-2 error--text font-weight-medium">
                                                            委托方式:
                                                        </div>
                                                        <!-- 下拉框区域 -->
                                                        <div style="width: 130px; flex-shrink: 0;margin-left: 5px;">
                                                            <v-select
                                                                required
                                                                :items="quanli"
                                                                :noDefault='true'
                                                                itemValue="dicvalue"
                                                                itemText="dickey"
                                                                :disabled='!canEdit'
                                                                :rules="formRules.NOEmpty"
                                                                v-model="modulesData.businessinfo.fyfbqlnr"
                                                                variant="outlined"
                                                                dense
                                                                outlined
                                                                hide-details
                                                                class="pt-0 mt-0"
                                                            ></v-select>
                                                        </div>
                                                        <!-- 右侧描述文字：红色高亮（保留原意） -->
                                                      
                                                    </div>
                                                    <!-- 新增提示语 -->
                                                    <div class="mt-1 text-caption error--text">
                                                        <v-icon small color="error" class="mr-1">mdi-alert-circle-outline</v-icon>
                                                        填写提醒：若选择“独家委托”，委托期限不能超过90天。
                                                    </div>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                    </v-card>
                                </v-form>
                            </div>
                        </div>
                    
                    </v-tab-item>
                    <v-tab v-if="state==1||state==3" href="#tab_jingjiren"  key="tab_jingjiren" title="房地产经纪机构">
                        <span>房地产经纪机构</span>
                    </v-tab>
                    <v-tab-item :eager='showTabItem' value="tab_jingjiren" key="tab_jingjiren">
                        <v-form ref="submitform6" lazy-validation>
                        <div class="modules-div" v-if="state!=3">
                            <div>
                                <div class="bit-title"><bit-title title="受托方信息"></bit-title></div>
                                <div  v-for="(gr, index) in modulesData.zjr"  :key="'index1_'+index" class="modules-content">
                                    <v-card v-if="gr.zjrlb=='经纪企业'" outlined>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="经纪机构名称" v-model="gr.dwqch" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="备案证书编号" v-model="modulesData.businessinfo.jjjgbazh" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="从业人员姓名" v-model="gr.grqch" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件类型" v-model="gr.zjlb" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件号码" v-model="gr.zjhm" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="联系方式" v-model="gr.lxdh" disabled></bit-input></v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="从业人员编号" v-model="modulesData.businessinfo.jjjgcyrybh"  disabled></bit-input></v-col>
                                            </v-row>
                                        </v-card-text>
                                
                                    </v-card>
                                </div>
                            </div>
                            
                        </div>
                        <!-- state=3时：经纪机构模糊查询+经纪人下拉联动 -->
                        <div class="modules-div" v-if="state==3">
                            <div>
                                <div class="bit-title"><bit-title title="受托方信息"></bit-title></div>
                                <div style="font-weight: bold;margin-bottom: 10px;font-size: 20px;">⚠️ 申请业务无中介时无需填写下方信息!</div>
                                <div  v-for="(gr, index) in modulesData.zjr"  :key="'index1_'+index" class="modules-content">
                                    <v-card v-if="gr.zjrlb=='经纪企业'" outlined>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <v-col v-if="grInfo.dwinfo.dwlb=='住建/房管'&&modulesData.hd.hdmc=='申请'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                                </v-col>
                                                <!-- 1. 经纪机构模糊查询（v-autocomplete实现） -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-autocomplete :value="selectedDw" required  label="经纪机构名称（模糊查询）" v-model="selectedDw" select :items="handleDwInput"  @change="handleDwSelect(gr, selectedDw)" item-text="dwqch" item-value="dwqch"  auto-grow></bit-autocomplete>
                                                </v-col>

                                                <!-- 2. 经纪人下拉列表（关联选中的经纪机构） -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <v-select
                                                        v-model="gr.grqch"
                                                        :items="grOptions"
                                                        :loading="grLoading"
                                                        :disabled="!canEdit || !selectedDwObj.dwqch"
                                                        :rules="[formRules.NOEmpty, v => !!gr.grqch || '请选择从业人员']"
                                                        required
                                                        label="从业人员姓名"
                                                        item-text="grqch"
                                                        item-value="grqch"
                                                        variant="outlined"
                                                        hide-details
                                                        @change="handleGrSelect(gr, $event)"
                                                    >
                                                        <template #loading>
                                                            <v-progress-linear indeterminate height="2"></v-progress-linear>
                                                        </template>
                                                    </v-select>
                                                </v-col>

                                                <!-- 3. 证件类型（保留原有逻辑） -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select 
                                                        required 
                                                        label="证件类型" 
                                                        v-model="gr.zjlb" 
                                                        :items="$selectList.personzjlb" 
                                                        :disabled="!canEdit || !gr.grqch" 
                                                        item-text="dickey" 
                                                        item-value="dickey" 
                                                        :rules="formRules.NOEmpty" 
                                                    ></bit-select>
                                                </v-col>

                                                <!-- 4. 证件号码（选中经纪人后自动填充） -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input 
                                                        auto-grow 
                                                        label="证件号码" 
                                                        v-model="gr.zjhm" 
                                                        :disabled="!canEdit || !gr.grqch" 
                                                        :rules="formRules.NOEmpty" 
                                                        required
                                                    ></bit-input>
                                                </v-col>

                                                <!-- 5. 联系方式（选中经纪人后自动填充） -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input 
                                                        auto-grow 
                                                        label="联系方式" 
                                                        v-model="gr.lxdh" 
                                                        :disabled="!canEdit || !gr.grqch" 
                                                        :rules="formRules.NOEmpty" 
                                                        required
                                                    ></bit-input>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                    </v-card>
                                </div>
                            </div>
                        </div>
                        </v-form>
                    </v-tab-item>
                    <v-tab v-if="state==1||state==2||state==3||state==4" href="#tab_fangwu"  key="tab_fangwu" title="房屋发布信息">
                        <span>房屋发布信息</span>
                    </v-tab>
                    <v-tab-item :eager='showTabItem'  value="tab_fangwu" key="tab_fangwu">
                        <v-form ref="submitform2" lazy-validation>
                        <div class="modules-div">
                            <div>
                                <div class="bit-title"><bit-title title="房屋发布信息"></bit-title></div>
                                <v-card outlined >
                                    <v-card-text v-for="zh in modulesData.yd_f.zhlist" :key="zh.zxh" class="pa-1 pb-3 pt-1"  >
                                        <v-row v-for="(h,index) in zh.hlist" :key="h.fbm"  class="pa-0 ma-0" style="margin-top:30px"  >
                                            <v-col  v-if="modulesData.hd.ywxlxh == '80038'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input required :rules="formRules.moneyRules" :disabled='!canEdit' auto-grow label="月租价格"  suffix="元"  v-model='modulesData.yd_ql.syq[index].cjjg'></bit-input>
                                            </v-col>
                                            <v-col  v-else class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input required :rules="formRules.moneyRules" :disabled='!canEdit' auto-grow label="拟售价格"  suffix="元"  v-model='modulesData.yd_ql.syq[index].cjjg'></bit-input>
                                            </v-col>
                                            
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input 
                                                    auto-grow 
                                                    label="小区名称" 
                                                    required 
                                                    v-model="zh.xqyh" 
                                                    :disabled='!canEdit' 
                                                    :rules="formRules.NOEmpty"
                                                ></bit-input>
                                                <!-- 新增提示语 -->
                                                <div style="color: red; font-size: 12px; line-height: 1.5; margin-top: -5px; padding-left: 4px;">
                                                    填写提示：请从坐落中选取正确小区名称填写。
                                                </div>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="规划用途" v-model='h.ghyt'></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select label="户型" required  :noDefault='true' :disabled='!canEdit' :rules="formRules.NOEmpty"  v-model="h.hxjg"   :items="huxing" itemValue="dicvalue" itemText="dickey"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" @click='showHouse=true' cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="坐落" v-model='h.zl'></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="建筑面积" v-model='h.jzmj'></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="套内面积" v-model='h.tnjzmj'></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select auto-grow :noDefault='true' required label="房屋朝向" v-model="h.chx" :disabled='!canEdit' :items="$selectList.fwcx" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select auto-grow :noDefault='true' required label="装修水平" v-model="h.zxsp" :disabled='!canEdit' :items="$selectList.zxqk" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :noDefault='true' :disabled='!canEdit' v-model="modulesData.businessinfo.fyfbfyxq" required auto-grow label="房源详情" ></bit-input>
                                            </v-col>
                                            <v-col v-if="modulesData.hd.ywxlxh == '80038'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :noDefault='true' :disabled='!canEdit' v-model="modulesData.businessinfo.czbw"  auto-grow label="出租部位" ></bit-input>
                                            </v-col>
                                            <v-col v-if="modulesData.hd.ywxlxh == '80038'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :noDefault='true' :disabled='!canEdit' v-model="modulesData.businessinfo.czmj"  auto-grow label="出租面积" ></bit-input>
                                            </v-col>
                                            
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </div>
                        </v-form>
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
                    <v-tab v-if="state==1||state==2||state==3||state==4" href="#tab_fujian"  key="tab_fujian" title="上传附件">
                        <span>上传附件</span>
                    </v-tab>
                    <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                        <up-load v-if='zjlbData.length>0' :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'"  :zjlbData="zjlbData"></up-load>
                    </v-tab-item>
                </v-tabs>
         
        </div>
         <btn ref="btn" v-if="!ifShow&&ywdy.hddy.hdwzh =='首活动'" :btnType="btnType"></btn>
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
import QRCode from 'qrcode';
export default {
    components:{htcol,htwh,htyl,budongchan,upLoad,btn},
    name:'detail_ydfyfb',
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
            modulesData:{},
            quanli:[
                {
                    dickey:'非独家委托',
                    dicvalue:'非独家委托'
                },
                {
                    dickey:'独家委托',
                    dicvalue:'独家委托'
                }
            ],
            huxing:[{
                    dickey:'一室',
                    dicvalue:'一室'
                },
                {
                    dickey:'二室',
                    dicvalue:'二室'
                },
                {
                    dickey:'三室',
                    dicvalue:'三室'
                },
                {
                    dickey:'四室',
                    dicvalue:'四室'
                },
                {
                    dickey:'五室',
                    dicvalue:'五室'
                },
                {
                    dickey:'其他',
                    dicvalue:'其他'
                }],
            zxcanEdit:false,
            canEdit:false,
            state:0,
            isGrOrZJ:'zj',

            // ========== 新增：经纪机构/经纪人查询相关变量 ==========
            dwqchInput: '', // 经纪机构名称输入值（模糊查询用）
            dwOptions: [], // 经纪机构下拉选项（接口返回）
            dwLoading: false, // 经纪机构查询loading
            selectedDw: '', // 选中的经纪机构名称
            selectedDwObj: {}, // 选中的经纪机构完整信息（含zjhm、dwxh）
            grOptions: [], // 经纪人下拉选项（接口返回）
            grLoading: false, // 经纪人查询loading
            // =====================================================

            externalDevices:null,
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}
        this.getRight()
        this.getYwdyFn(async ()=>{
            this.getDetailDataFn(()=>{
                this.getHtFn(()=>{
                    this.getfujian()
                    this.btnTypeFn()
                
                    
                })
            })
        })
    },
    methods:{
        getRight(){
            this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res=>{
                res.items.forEach(element => {
                    if(element.qlrsfty == '同意'&&element.qllb == '所有权'){
                        this.showSubmit = true
                    }
                });
            })
        },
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
                            if(this.ywdy.hddy.sjywmc=='存量房房源核验注销'){
                                this.canEdit = false;
                            }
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
                  //初始化一下权力起始日期
                  const now = new Date();
                const date1 = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // 时分秒默认设为00:00:00
                const date2 = new Date(this.modulesData.yd_ql.syq[0].qljsrq);
                // 计算两个日期之间的毫秒差，并转换为天数
                const timeDiff = Math.abs(date1.getTime() - date2.getTime());
                const dayDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
                if(dayDiff >= 3000){
                    this.modulesData.yd_ql.syq[0].qlqsrq = null
                     this.modulesData.yd_ql.syq[0].qljsrq = null
                }
                this.state = this.modulesData.hd.state
                //经纪机构发起默认状态为0 用户授权变成1
                if(this.state == ''||this.state == undefined||this.state == null){
                    this.state = 0
                }
                //个人发起为2
                if(this.modulesData.zjr.length<1&&this.modulesData.xgr.yd_xgr.dwlb!='住建/房管'){
                    this.state = 2
                }
                //住建为3
                if(this.modulesData.xgr.jd_xgr&&this.modulesData.xgr.jd_xgr.dwlb&&this.modulesData.xgr.jd_xgr.dwlb=='住建/房管'){
                    this.state = 3
                }
                if(this.modulesData.xgr.yd_xgr&&this.modulesData.xgr.yd_xgr.dwlb&&this.modulesData.xgr.yd_xgr.dwlb=='住建/房管'){
                    this.state = 3
                }
                 //住建在审核阶段 没有经纪企业状态为4 
                if(this.modulesData.xgr.yd_xgr&&this.modulesData.xgr.yd_xgr.dwlb&&this.modulesData.xgr.yd_xgr.dwlb=='住建/房管'&&this.modulesData.zjr.length<1&&this.modulesData.hd.hdmc!='申请'){
                    this.state = 4 
                }
                //住建发起默认给他添加一个经济企业
                if(this.state==3&&this.modulesData.zjr.length<1){
                    let zjrObj = {
                        dwlb:  '经纪企业',
                        dwqch: '',
                        grqch:'',
                        zjhm: '',
                        zjlb: '',
                        zjrlb:  '经纪企业',
                        dwxh: ''
                    
                    }
                    this.modulesData.zjr.push(zjrObj)
                }
                //查询经纪企业人员信息
                if(this.state === 3 && this.modulesData.zjr.length > 0){
                    this.initJjjgGrData();
                }
                if(this.state==3&&this.modulesData.zjr.length>0&&this.modulesData.zjr[0].dwqch!=''&&this.modulesData.zjr[0].dwqch!=null&&this.modulesData.zjr[0].dwqch!=undefined){
                    this.selectedDw = this.modulesData.zjr[0].dwqch
                    this.dwOptions = await this.$http.post('v2/business/queryYxJjjgBaDwInfo', {dwqch:this.modulesData.zjr[0].dwqch,zjhm: '' })
                    this.dwOptions.forEach(item=>{
                        if(item.dwqch==this.selectedDw){
                            this.selectedDwObj = item
                        }
                    })
                    this.handleDwSelect(this.modulesData.zjr[0],this.selectedDw);
                }
                //不同意授权为下方
                if(this.modulesData.hd.sqsfty&&this.modulesData.hd.sqsfty=='不同意'&&this.grInfo.dqdwlb == '经纪企业'){
                    this.$confirm('权利人不同意您发起该业务！请及时删除该业务或联系权利人处理!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                }
                //经纪企业注销
                if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.modulesData.zjr.length>0){
                    this.state = 1
                    if(this.grInfo.dqdwlb == '有房家庭'){
                         this.$confirm('经纪从业人员发起该房屋的房源核验注销业务，办结后房源核验码失效、房源信息从北海市房地产交易管理网下架',[{text:'确认',onPress: ()=>{}}])
                    }
                }
                if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.modulesData.zjr.length<1&&this.modulesData.xgr.yd_xgr.dwlb!='住建/房管'){
                    this.state = 2
                }
             
             
            
			})
			if (callback) {
				callback();
			}
		},
        //根据ywbh获取合同
		async getHtFn(callback) {
            if(this.modulesData.zjr&&this.modulesData.zjr.length>0&&this.state==0){
                this.htwh = [];
			    this.htyl = [];
                callback();
                return false
            }
            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                this.htwh = [];
			    this.htyl = [];
                callback();
                return false
            }
            /* if(this.modulesData.zjr&&this.modulesData.zjr.length<1){
                this.htwh = [];
			    this.htyl = [];
                callback();
                return false
            } */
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
                this.zjlbData = res.total
                this.zjlbData = this.zjlbData.filter(item=>{
                    return item.wjmc!='房源核验码'
                })
                if(this.state == 2){
                    this.zjlbData = this.zjlbData.filter(item=>{
                        return item.wjmc!='委托协议'
                    })
                }
            })
        },
  
        btnTypeFn(){
            let shareConfig2={
				config1: '坐落:',
				config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
				config11: '业务编号:',
				config22: this.ywbh,
				config3: `请委托人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
			}
            if(this.ywdy.hddy.hdwzh!='首活动'){
                this.btnType = {
                   backFn:'否',
                }
            }
            if(this.ywdy.hddy.hdwzh=='首活动'){
                //显示提交按钮
                if(this.grInfo.dqdwlb == '经纪企业'||this.modulesData.zjr.length==0){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        //这里添加业务序号
                                        this.initDate()
                                        this.$loading.show()
                                        this.$api.saveData(this.modulesData).then(res=>{
											this.getHtFn();//预刷新合同
                                            this.$loading.hide()
                                        })
                                    }
                                
                                }
                            },
                            {
                                str: `提交`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        if(this.$bit.deviceType=='PC'){
                                            this.$confirm('请使用手机认证签字',[{text:'知道了',onPress: ()=>{
                                                this.$api.saveData(this.modulesData)
                                                }}])
                                        }else{
                                            //这里添加业务序号
                                            this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(res=>{
                                                this.$loading.show()
                                                this.initDate()
                                                this.$api.saveData(this.modulesData).then(res=>{
													this.getHtFn();//预刷新合同
                                                    this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
														this.$loading.show()
                                                        this.$message.success('提交业务成功')
                                                        this.$router.push({path:"/index"})
                                                    })
                                                })
                                            })
                                        }
                                    }
                                
                                }
                            }
                        ]
                    }
                    if(this.grInfo.dqdwlb == '经纪企业'){
                        this.btnType.btns =  [{
                            str: `提交`,
                            color: '#1976d2',
                            fn: async () => {
                                this.$loading.show()
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.initDate()
                                    this.getHtFn();//预刷新合同
                                    this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                        this.$loading.show()
                                        this.$message.success('提交业务成功')
                                        this.$router.push({path:"/index"})
                                    })
                                })
                            }
                        }]
                    }
                }
                //经纪机构发起且卖方未授权
                if(this.state == 0&&this.grInfo.dqdwlb == '经纪企业'&&this.modulesData.zjr.length>0){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `请等待委托人确认`,
                                color: '#1976d2',
                                fn: async () => {
                                   
                                   
                                }
                            }
                        ]
                    }
                }
                if(this.state == 0&&this.grInfo.dqdwlb == '有房家庭'&&this.modulesData.zjr.length>0){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: '不同意授权',
                                color: 'primary',
                                fn: async () => {
                                    this.$loading.show()
                                    this.modulesData.hd.sqsfty = '不同意'
                                    await this.$api.saveData(this.modulesData)
                                    this.$loading.hide()
                                    this.$confirm('不同意确认成功!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                }
                            },
                            {
                                str: '同意授权',
                                color: 'primary',
                                fn: async () => {
                                    this.$loading.show()
                                    this.modulesData.hd.state = 1
                                    this.$api.saveData(this.modulesData).then(res=>{
                                        this.$loading.hide()
                                        this.$confirm('同意该经纪从业人员对该房屋发起房源核验业务!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                    })
                                }
                            }
                        ]
                    }
                }
                 //经纪机构发起且卖方未签字
                if(this.state==1&&!this.showSubmit&&this.grInfo.dqdwlb == '经纪企业'){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.initDate()
                                        this.$api.saveData(this.modulesData).then(res=>{
											this.getHtFn();//预刷新合同
                                            this.$loading.hide()
                                        })
                                    }
                                
                                }
                            },
                            {
                                str: `签字确认`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        if(this.$bit.deviceType=='PC'){
                                            this.$confirm('请使用手机认证签字',[{text:'知道了',onPress: ()=>{
                                                }}])
                                        }else{
                                            //这里添加业务序号
                                            this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(res=>{
                                                this.initDate()
                                                this.$loading.show()
                                                this.modulesData.hd.jjrsfty = '同意'
                                                this.$api.saveData(this.modulesData).then(res=>{
													this.getHtFn();//预刷新合同
                                                    this.$loading.hide()
                                                    this.$confirm('确认成功,请等待权利人签字!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                                })
                                            })
                                        }
                                    }
                                
                                }
                            }
                        ]
                    }
                    if(this.modulesData.hd.jjrsfty&&this.modulesData.hd.jjrsfty=='同意'){
                        this.btnType.btns = [
                              {
                                str: `请等待权利人签字`,
                                color: '#1976d2',
                                fn: async () => {
                                   
                                }
                            }
                        ]
                    }
                }
                if(this.state==1&&!this.showSubmit&&this.grInfo.dqdwlb == '有房家庭'&&this.modulesData.zjr.length>0){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: '不同意',
                                color: 'primary',
                                fn: async () => {
                                    this.modulesData.hd.jjrsfty = ''
                                    this.$loading.show()
                                    this.initDate()
                                    await this.$api.saveData(this.modulesData)
                                    this.$loading.hide()
                                    this.$confirm('不同意确认成功!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                }
                            },
                            {
                                str: '同意',
                                color: 'primary',
                                fn: async () => {
                                    if(this.$bit.deviceType=='PC'){
                                        this.$confirm('请使用手机认证签字',[{text:'知道了',onPress: ()=>{}}])
                                    }
                                    else{
                                        let str = '您已选择独家委托，即委托期内，只有该经纪机构能发起您房屋的出售房源核验及房屋买卖合同网签备案业务！'
                                        if(this.modulesData.hd.ywxlxh == '80038'){
                                            str = '您已选择独家委托，即委托期内，只有该经纪机构能发起您房屋的出租房源核验及房屋租赁登记备案业务！'
                                        }
                                        if(this.modulesData.businessinfo.fyfbqlnr == '独家委托'){
                                            this.$confirm(str,[
                                                {text:'取消',onPress: ()=>{
                                                    this.$loading.hide()
                                                }},
                                                {text:'确定',onPress: ()=>{
                                                    this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
                                                        //这里存一下开始时间
                                                        this.modulesData.yd_ql.syq[0].qlqsrq = this.getDay()
                                                        await this.$loading.show();
                                                        this.initDate()
                                                        await this.$api.saveData(this.modulesData)
                                                        await this.$loading.show();
                                                        await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登',qllb:'所有权',grlb:"出让方"}).then(async res4=>{
                                                            await this.$loading.hide();
                                                            this.$confirm('确认成功!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                                        })
                                                    })
                                                }}
                                            ])
                                        }else{
                                            await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
                                                await this.$loading.show();
                                                await this.$bit.ywConfirm(this.ywbh,{sfyd:'已登',qllb:'所有权',grlb:"出让方"}).then(async res4=>{
                                                    await this.$loading.hide();
                                                    this.$confirm('确认成功!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                                })
                                            })
                                        }
                                        
                                      
                                     
                                       
                                    }
                                }
                            }
                        ]
                    }
                }

                //3 4都是住建发起的业务 3为有经纪企业参与 4没有
                if(this.state == 3||this.state == 4){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.initDate()
                                        this.$api.saveData(this.modulesData).then(res=>{
											this.getHtFn();//预刷新合同
                                            this.$loading.hide()
                                        })
                                    }
                                
                                }
                            },
                            {
                                str: `提交`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.initDate()
                                        this.$api.saveData(this.modulesData).then(res=>{
                                            this.getHtFn();//预刷新合同
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                this.$loading.show()
                                                this.$message.success('提交业务成功')
                                                this.$router.push({path:"/index"})
                                            })
                                        })
                                        
                                    }
                                
                                }
                            }
                        ]
                    }
                }
                //注销三个模式
                if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){

                    //经纪企业开始
                    if(this.state==1&&this.grInfo.dqdwlb == '经纪企业'){
                        this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$api.saveData(this.modulesData).then(res=>{
											this.getHtFn();//预刷新合同
                                            this.$loading.hide()
                                        })
                                    }
                                
                                }
                            },
                            {
                                str: `确认注销`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.validateFn()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.modulesData.hd.jjrsfty = '同意'
                                        this.$api.saveData(this.modulesData).then(res=>{
                                            this.getHtFn();//预刷新合同
                                            this.$loading.hide()
                                             this.$confirm('确认成功,请等待委托人确认!',[{text:'知道了',onPress: ()=>{this.$bit.router.replace('/list_history');}}])
                                        })
                                           
                                        
                                    }
                                
                                }
                            }
                        ]
                        }
                        if(this.modulesData.hd.jjrsfty&&this.modulesData.hd.jjrsfty=='同意'){
                            this.btnType.btns = [
                                {
                                    str: `请等待委托人确认`,
                                    color: '#1976d2',
                                    fn: async () => {
                                        
                                    }
                                }
                            ]
                        }
                    }
                    if(this.state == 1 &&this.grInfo.dqdwlb == '有房家庭'){
                        if(this.modulesData.hd.jjrsfty&&this.modulesData.hd.jjrsfty=='同意'){
                            this.btnType = {
                                backFn:'否',
                                btns:[
                                
                                    {
                                        str: `同意注销核验`,
                                        color: '#1976d2',
                                        fn: async () => {
                                            if(this.validateFn()){
                                                //这里添加业务序号
                                                
                                                this.$loading.show()
                                                this.$api.saveData(this.modulesData).then(res=>{
                                                    this.getHtFn();//预刷新合同
                                                    this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                        this.$loading.show()
                                                        this.$message.success('提交业务成功')
                                                        this.$router.push({path:"/index"})
                                                    })
                                                })
                                            }
                                        
                                        }
                                    }
                                ]
                            }
                        }else{
                            this.btnType = {
                                backFn:'否',
                                btns:[
                                    {
                                        str: `等待经纪企业确认注销`,
                                        color: '#1976d2',
                                        fn: async () => {}
                                    }
                                ]
                            }
                       }
                    }
                    //经纪企业结束
                    //个人和住建开始
                    if(this.state!=1){
                        this.btnType = {
                            backFn:'否',
                            btns:[
                            
                                {
                                    str: `同意注销核验`,
                                    color: '#1976d2',
                                    fn: async () => {
                                        if(this.validateFn()){
                                            //这里添加业务序号
                                            this.$loading.show()
                                            this.$api.saveData(this.modulesData).then(res=>{
                                                this.getHtFn();//预刷新合同
                                                this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                    this.$loading.show()
                                                    this.$message.success('提交业务成功')
                                                    this.$router.push({path:"/index"})
                                                })
                                            })
                                        }
                                    
                                    }
                                }
                            ]
                        }
                    }
                }
            }
            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                this.canEdit = false
                if(this.ywdy.hddy.hdwzh=='首活动'){
                    this.zxcanEdit = true
                }
                if(this.modulesData.hd.jjrsfty&&this.modulesData.hd.jjrsfty=='同意'){
                    this.zxcanEdit = false
                }
            }

            if(this.modulesData.hd.sqsfty&&this.modulesData.hd.sqsfty=='不同意'){
                  this.btnType = {}
            }
            if(this.modulesData.hd.jjrsfty&&this.modulesData.hd.jjrsfty=='同意'){
                this.canEdit = false
                this.zxcanEdit = false  
            }
            this.ifShow = false
            let that = this
            setTimeout(()=>{
                if(that.modulesData.hd.hdwzh=='尾活动'&&that.modulesData.hd.zt==1&&that.ywdy.hddy.sjywmc.indexOf('注销')<0){
                    that.initerweima()
                }
            },50)
           
        },
        initDate(){
            this.modulesData.yd_ql.syq.forEach(item=>{
                item.qljsrq = this.modulesData.yd_ql.syq[0].qljsrq
            })
        },
        async initerweima() {
            let urltext = window.baseConfig.baseUrl
            let url = urltext.split('/ii-ui')[0] 
            let wxtext = ''
			wxtext = url + '/ii/#/queryCqHouse?ywbh='  + this.ywbh+'&ywxlxh=' + this.modulesData.hd.ywxlxh 
            // 1. 获取 Canvas 元素和 Logo 图片
            const canvas = document.getElementById('qrCanvas');
            let logoImg = this.$refs.grimg;
            
            if(this.modulesData.hd.ywxlxh == '80038'){
                logoImg = this.$refs.centerImg;
            }
            // 2. 等待 Logo 图片加载完成
            await new Promise((resolve) => {
                if (logoImg.complete) {
                resolve();
                } else {
                logoImg.onload = resolve;  // 图片加载完成后执行
                }
            });
            // 3. 生成基础二维码（绘制到 Canvas）
            const qrSize = 200;  // 二维码尺寸（宽高）
            await QRCode.toCanvas(
                canvas,
                wxtext,  // 二维码内容（链接/文本）
                {
                width: qrSize,  // 二维码宽度
                margin: 1,      // 二维码边距（可选）
                color: {
                    dark: '#333333',  // 二维码深色块颜色
                    light: '#ffffff'  // 二维码浅色块颜色（背景）
                }
                }
            );
            // 4. 将 Logo 图片融入二维码中心（Canvas 绘制）
            const ctx = canvas.getContext('2d');
            const logoSize = qrSize * 0.2;  // Logo 尺寸（建议为二维码的 1/5 ~ 1/4，避免影响识别）
            const x = (qrSize - logoSize) / 2;  // Logo 水平居中位置
            const y = (qrSize - logoSize) / 2;  // Logo 垂直居中位置
            // 绘制 Logo 到二维码中心（直接融入 Canvas）
            ctx.drawImage(logoImg, x, y, logoSize, logoSize);
        },
       
        validateFn(){
            let form  = true
            // 获取当前日期（去除时分秒，仅保留年月日）
            const now = new Date();
            const currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // 时分秒默认设为00:00:00

            const date1 = currentDate; // 使用格式化后的当前日期
            const date2 = new Date(this.modulesData.yd_ql.syq[0].qljsrq);

            // 计算两个日期之间的毫秒差，并转换为天数
            const timeDiff = Math.abs(date1.getTime() - date2.getTime());
            const dayDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

            if(this.modulesData.businessinfo.fyfbqlnr == '独家委托' && dayDiff >= 92){
                this.$message.error('已选择“独家委托”，委托期限不能超过90天!')
                this.tab = 'tab_qixian'
                form = false
            }
           
            if(!this.$refs.submitform1.validate()&&this.modulesData.zjr.length>0){
                this.tab = 'tab_qixian'
                form =  false
                this.$message.error('必填信息未填写完整，或格式错误')
            }
            if(!this.$refs.submitform2.validate()){
                this.tab = 'tab_fangwu'
                form =  false
                this.$message.error('必填信息未填写完整，或格式错误')
            }
            if(!this.$refs.submitgr.validate()){
                this.tab = 'tab_diyaren'
                form =  false
                this.$message.error('必填信息未填写完整，或格式错误')
            }
            // state=3时验证经纪机构/经纪人表单
            // if(this.state === 3 && !this.$refs.submitform6.validate()){
            //     this.tab = 'tab_jingjiren'
            //     form =  false
            //     this.$message.error('经纪机构/从业人员信息未填写完整，或格式错误')
            // }
            return form
        },

        // ========== 新增：经纪机构/经纪人查询相关方法 ==========
        /**
         * 初始化state=3时的经纪机构/经纪人数据
         */
        initJjjgGrData(){
            this.dwqchInput = '';
            this.dwOptions = [];
            this.selectedDw = '';
            this.selectedDwObj = {};
            this.grOptions = [];
        },

        /**
         * 经纪机构名称输入事件（触发模糊查询）
         */
        async handleDwInput(v){
            // 接口要求：机构名称大于2字才查询
            if(v.trim().length < 2){
                this.dwOptions = [];
                return;
            }
            this.dwLoading = true;
            let res = await this.$http.post('v2/business/queryYxJjjgBaDwInfo', {
                dwqch:v,
                zjhm: '' // 非必须参数，留空
            })
                this.dwOptions = res;
                this.selectedDwObj = res[0];
                return this.dwOptions
        },

        /**
         * 选中经纪机构事件（触发查询该机构下的经纪人）
         */
        async handleDwSelect(gr, selectedDw){
            // 给当前zjr对象赋值机构名称
            gr.dwqch = selectedDw;
            gr.dwxh = this.selectedDwObj.dwxh; // 机构序号
            // 调用接口：通过选中的机构查询经纪人（文档2）
            this.grLoading = true;
            try{
                const res = await this.$http.post('v2/business/queryYxJjjgBaGrInfoList', {
                    dwqch: this.selectedDwObj.dwqch, // 选中机构的全称
                    zjhm: this.selectedDwObj.zjhm,  // 选中机构的备案证书编号
                    grqch: '', // 非必须，留空
                    grZjhm: '', // 非必须，留空
                    grxh: '' // 非必须，留空
                });
                this.grOptions = res;
                
            }catch(err){
                this.grOptions = [];
                this.$message.error('从业人员查询失败：' + (err.message || '系统异常'));
            }finally{
                this.grLoading = false;
            }
        },

        /**
         * 选中经纪人事件（自动填充证件号、联系方式）
         */
        handleGrSelect(gr, selectedGrName){
            // 找到选中的经纪人完整信息
            const selectedGr = this.grOptions.find(item => item.grqch === selectedGrName);
            if(selectedGr){
                // 自动填充证件号、联系方式（不修改原有字段赋值逻辑，仅同步数据）
                gr.zjhm = selectedGr.zjhm;
                gr.lxdh = selectedGr.lxdh;
                gr.zjlb = selectedGr.zjlb; // 自动填充证件类型
            }
        },
        // =====================================================
         //外设签名(先实名在签名)
		signature(gr) {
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
                this.$bit.autoUpLoadFn(arr, this.ywbh).then(async (res) => {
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
            
             
		},

        getDay(){
            var date = new Date();
            var year = date.getFullYear();  // 年份
            var month = date.getMonth() + 1;  // 月份，返回值为0-11，所以需要加1
            var day = date.getDate();  // 日期

            // 对月份和日期进行补零
            month = month < 10 ? '0' + month : month.toString();
            day = day < 10 ? '0' + day : day.toString();

            var currentDate = year + '-' + month + '-' + day;
            return currentDate;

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
/* 外层v-col内部的容器，用flex实现排列 */
.select-container {
  display: flex;
  flex-direction: row;  /* 水平排列 */
  align-items: center;  /* 垂直居中 */
  gap: 10px;  /* 选择器与label的间距 */
  width: 100%;  /* 占满v-col宽度 */
}
/* 选择器占满容器主要空间 */
.select-component {
  flex: 1;  /* 自动填充剩余宽度 */
}
/* 后置label样式（匹配Vuetify设计风格） */
.select-label {
  font-size: 0.875rem;  /* 与Vuetify默认label字体大小一致 */
  color: rgba(0, 0, 0, 0.6);  /* 半透黑色，符合Material Design规范 */
  white-space: nowrap;  /* 防止label换行 */
  padding-right: 4px;  /* 右侧微间距，优化视觉 */
}
.option-item, .v-select {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  font-size: 14px; /* 界面常用舒适字号 */
  line-height: 1.5; /* 优化行高，提升可读性 */
}
/* 选项标签样式 */
.option-label {
  color: #333333; /* 深灰主色，比纯黑更柔和 */
  font-weight: 500; /* 轻微加粗，区分于选项文本 */
  margin-right: 8px;
}
/* 强调文本（原红色部分） */
.emphasis-text {
  color: #dc3545; /* 规范强调色（替代刺眼的亮红） */
  font-weight: 500;
}
/* 下拉选择器字体样式 */
.option-select {
  color: #495057; /* 选项文本用稍浅灰色，层级更清晰 */
  font-weight: 400;
}
/* 下拉选项 hover 优化 */
::v-deep .v-list-item-title {
  font-family: inherit;
  font-size: 14px;
}
/* 新增： autocomplete/select 样式统一 */
::v-deep .v-autocomplete,
::v-deep .v-select {
  width: 100%;
  margin-bottom: 0 !important;
}
</style>