<template>
     <div>
        <v-form ref="submitform" lazy-validation>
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
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务名称" v-model="ywdy.ywdy.sjywmc"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select  :disabled='!canEdit' label="业务细类名称" :rules="formRules.NOEmpty" v-model="saveObj.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                                    </v-col>
                                    <v-col v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh == 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date label="备案证明开始日期" required auto-grow v-model="saveObj.qlqsrq" clearable :rules="formRules.NOEmpty" :today="false" :disabled='!canEdit'></bit-date>
                                    </v-col>
                                    <v-col  v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh == 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date label="备案证明结束日期" required auto-grow v-model="saveObj.qljsrq" clearable :today="false" :rules="formRules.NOEmpty" :disabled='!canEdit'></bit-date>
                                    </v-col>
                                    <v-col  v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh == 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input :disabled='!canEdit' required auto-grow label="备案证号" :rules="formRules.NOEmpty" v-model="saveObj.jyywzmzshm"></bit-input></v-col>
                                    <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='saveObj.hd.zxyy'  :rules="formRules.NOEmpty" required auto-grow  :disabled='!zxcanEdit' label="注销原因" ></bit-input>
                                    </v-col>
                                    <v-col v-if="ywdy.hddy.sjywmc.indexOf('变更')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='saveObj.bgnr'  :rules="formRules.NOEmpty" required auto-grow  :disabled='!canEdit' label="备案变更内容" ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select  disabled label="是否重新制证" noDefault  v-model="saveObj.sfcz" :items="$selectList.boolean" itemText="dickey" itemValue="dickey"></bit-select>
                                    </v-col>
                                    <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='saveObj.tsdh'  :rules="formRules.NOEmpty" required auto-grow  :disabled='!canEdit' label="投诉电话" ></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                     
                    </div>
                </v-tab-item>
                <v-tab href="#tab_budongchan"  key="tab_budongchan" title="房地产经纪机构">
					<span>房地产经纪机构</span>
				</v-tab>
                <v-tab-item  value="tab_budongchan" key="tab_budongchan">
                    <v-card outlined >
                        <bit-title :title="'机构信息'">
                        </bit-title>
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                            
                               
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.dwxx.dwqch'  :rules="formRules.NOEmpty" required  :disabled='!canEdit' auto-grow label="机构名称" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.dwxx.zjhm'  :rules="formRules.NOEmpty"  required disabled auto-grow label="统一社会信用代码" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.dwxx.jyfw' :rules="formRules.NOEmpty" required   :disabled='!canEdit' auto-grow label="经营范围" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.dwxx.dz'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="办公地址" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select :disabled="!canEdit" required :rules="formRules.NOEmpty" noDefault label="所在区县" :items="areaData" item-text="dickey" item-value="dicvalue" v-model="saveObj.otherInfo.dwxx.szqx"></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date :disabled='!canEdit'  :today="false" auto-grow date label="成立日期" :rules="formRules.NOEmpty" v-model='saveObj.otherInfo.dwxx.clrq'></bit-date>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.dwxx.cdmj'  :rules="formRules.NOEmpty" suffix="㎡" required :disabled='!canEdit' auto-grow label="场地面积" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.dwxx.zczj'  :rules="formRules.NOEmpty" suffix="万元" required  :disabled='!canEdit' auto-grow label="注册资金" ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>

                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fddbr.grqch' :disabled='!canEdit' required :rules="formRules.NOEmpty"   auto-grow label="法定代表人(执法合伙人)或者负责人" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fddbr.zjhm' :disabled='!canEdit' required :rules="formRules.NOEmpty"   auto-grow label="证件号码" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fddbr.lxdh'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="移动电话" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fddbr.bgdh'   :disabled='!canEdit' auto-grow label="办公电话" ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>

                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.lxrxx.grqch'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="联系人" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.lxrxx.zjhm'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="证件号码" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.lxrxx.lxdh'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="移动电话" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.lxrxx.bgdh'   :disabled='!canEdit' auto-grow label="办公电话" ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>

                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select noDefault :disabled='!canEdit' label="经纪机构是否为分支机构" v-model="saveObj.otherInfo.fzjgxx.sffzjg" :items="shifou" itemText="text"  itemValue="value"></bit-select>
                                </v-col>
                                <v-col v-if="saveObj.otherInfo&&saveObj.otherInfo.fzjgxx&&saveObj.otherInfo.fzjgxx.sffzjg&&saveObj.otherInfo.fzjgxx.sffzjg == '是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fzjgxx.zbjgmc'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="总部机构名称" ></bit-input>
                                </v-col>
                                <v-col v-if="saveObj.otherInfo&&saveObj.otherInfo.fzjgxx&&saveObj.otherInfo.fzjgxx.sffzjg&&saveObj.otherInfo.fzjgxx.sffzjg == '是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fzjgxx.zbjgzh'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="总部机构备案证书编号" ></bit-input>
                                </v-col>
                                <v-col v-if="saveObj.otherInfo&&saveObj.otherInfo.fzjgxx&&saveObj.otherInfo.fzjgxx.sffzjg&&saveObj.otherInfo.fzjgxx.sffzjg == '是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.fzjgxx.zbzjhm'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="总部统一社会信用代码" ></bit-input>
                                </v-col>
                               
                            </v-row>
                        </v-card-text>
                    </v-card>

                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select noDefault :disabled='!canEdit' label="经纪机构是否为加盟机构" v-model="saveObj.otherInfo.jmjgxx.sfjmjg" :items="shifou" itemText="text"  itemValue="value"></bit-select>
                                </v-col>
                                <v-col v-if="saveObj.otherInfo&&saveObj.otherInfo.jmjgxx&&saveObj.otherInfo.jmjgxx.sfjmjg&&saveObj.otherInfo.jmjgxx.sfjmjg == '是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='saveObj.otherInfo.jmjgxx.jmjgmc'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="品牌授权方" ></bit-input>
                                </v-col>
                               
                               
                            </v-row>
                        </v-card-text>
                    </v-card>

                    <v-card outlined >
                        <bit-title :title="'录入发起人信息'">
                            <template slot="btn">
                                <!-- 代理人模式 所有权-->
                                <template >
                                    <v-btn v-if="canEdit" title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addfqr"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                </template>
                            </template>
                        </bit-title>
                        <v-card-text v-for="(item,index) in  saveObj.otherInfo.zyfqrxx" :key="index+'fqr'" class="pa-1 pb-3 pt-1"  >
                            <div class="tool-btn-div" v-if=" saveObj.otherInfo.zyfqrxx.length>1&&canEdit">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delfqr(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                            </div>
                            <v-row  class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='item.zyfqr'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="主要发起人姓名" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='item.gfbl'  :rules="formRules.NOEmpty"  required :disabled='!canEdit' auto-grow label="股份比例" ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <no_ywbh_fileup :ywbh="ywbh" :uploadAble="uploadAble" :uoloadList="jjjg_file"></no_ywbh_fileup>
                </v-tab-item>

                <v-tab href="#tab_diyaren"  key="tab_diyaren" title="经纪从业人员">
					<span>经纪从业人员</span>
				</v-tab>
                <v-tab-item  value="tab_diyaren" key="tab_diyaren">
                    <v-card outlined >
                        <bit-title :title="'录入经纪人信息'">
                            <template slot="btn">
                                <!-- 代理人模式 所有权-->
                                <template >
                                    <v-btn v-if="canEdit" title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                </template>
                            </template>
                        </bit-title>
                        <v-card-text  v-for='(gr,index) in saveObj.cyryxx' :key="index+'jiafang'" class="margin-card pa-1 pb-3 pt-1"  >
                            <div class="tool-btn-div" v-if=" saveObj.cyryxx.length>1&&canEdit">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                            </div>
                            <v-row class="pa-0 ma-0"  >
                                <v-col v-if="ywdy.hddy.sjywmc=='经纪机构备案变更'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select :disabled="!canEdit"  noDefault label="变更状态" :items="bgzt" item-text="text" item-value="value" v-model="gr.bgzt"></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.grqch' :disabled='!canEdit' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select   noDefault auto-grow required :disabled='!canEdit'  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.zjhm' required :disabled='!canEdit' :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="证件号码" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.lxdh' required :disabled='!canEdit' :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input>
                                </v-col>

                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.zw' required :disabled='!canEdit' :rules="formRules.NOEmpty" auto-grow label="职务"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date :disabled='!canEdit'  :today="false" required auto-grow date label="任职时间" :rules="formRules.NOEmpty" v-model='gr.rzsj'></bit-date>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.lxdh' required :rules="formRules.NOEmpty" auto-grow label="任职时间"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.zyzc' required :disabled='!canEdit' :rules="formRules.NOEmpty" auto-grow label="资格证名称"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.zyzs'  :disabled='!canEdit' auto-grow label="资格证号"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select noDefault :disabled='!canEdit' label="人员类别" required :rules="formRules.NOEmpty" v-model="gr.grlb" :items="rylb" itemText="text"  itemValue="value"></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select   noDefault auto-grow required  label="学历"  v-model="gr.xl" :items="xuele" itemValue="text" itemText="value" :rules="formRules.NOEmpty"></bit-select>
                                </v-col>
                                <v-col v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh == 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.cyrybh' required :rules="formRules.NOEmpty"  :disabled='!canEdit' auto-grow label="从业人员编号"></bit-input>
                                </v-col>
                                <v-col v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh == 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.gzpbh' required :rules="formRules.NOEmpty"  :disabled='!canEdit' auto-grow label="工作牌编号"></bit-input>
                                </v-col>
                                <v-col v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh != 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.cyrybh'  disabled auto-grow label="从业人员编号"></bit-input>
                                </v-col>
                                <v-col v-if="saveObj.hd.ywxlxh&&saveObj.hd.ywxlxh != 820906" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.gzpbh'  disabled auto-grow label="工作牌编号"></bit-input>
                                </v-col>
                            </v-row>
                            
                            <no_ywbh_fileup :ywbh="ywbh" :grxx="true" :zjhm="gr.zjhm" :grqc="gr.grqch" :uploadAble="uploadAble" :uoloadList="cyry_file"></no_ywbh_fileup>

                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#tab_mendian"  key="tab_mendian" title="门店">
					<span>门店</span>
				</v-tab>
                <v-tab-item  value="tab_mendian" key="tab_mendian">
                    <v-card outlined >
                        <bit-title :title="'录入门店信息'">
                            <template slot="btn">
                                <!-- 代理人模式 所有权-->
                                <template >
                                    <v-btn v-if="canEdit" title="添加" class="add-btn px-0 ml-3" @click="addMdxx" depressed text color="primary" ><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                </template>
                            </template>
                        </bit-title>
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div  v-for='(mendian,index) in saveObj.mdxx' :key="index+'mendian'">
                                <div class="tool-btn-div" v-if=" saveObj.mdxx.length>1&&canEdit">
                                        <v-btn title="移除" @click="delMdxx(mendian,index)" class="del-btn" depressed text color="error"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                </div>
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='mendian.dwqch' :disabled='!canEdit' required :rules="formRules.NOEmpty"  auto-grow label="门店名称" ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='mendian.zl' :disabled='!canEdit' required :rules="formRules.NOEmpty"  auto-grow label="门店地址" ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='mendian.rs' :disabled='!canEdit' required :rules="formRules.NOEmpty"  auto-grow label="门店规模(人数)" ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='mendian.fzr' :disabled='!canEdit' required :rules="formRules.NOEmpty"  auto-grow label="门店负责人" ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='mendian.lxdh' :disabled='!canEdit' required :rules="formRules.mobileRules"  auto-grow label="联系电话" ></bit-input>
                                    </v-col>
                                   
                                </v-row>
                        
                                
                            </div>
                        </v-card-text>
                    </v-card>

                </v-tab-item>
            
            </v-tabs>
       
        </div>
        </v-form>
         <btn ref="btn" :btnType="btnType"></btn>
    </div>
   
</template>

<script>
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import no_ywbh_fileup from '@/components/no_ywbh_fileup/no_ywbh_fileup';
import { formRules } from '@/common/validate-rules.js';
export default {
    name:'detail_sglr',
    components:{
        btn,upLoad,no_ywbh_fileup
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                hd:{},
                cyryxx:[],
                mdxx:[]
            },
            ifShow:true,
            shifou: [{ text: '是', value: '是' }, { text: '否', value:'否' }],
            rylb: [{ text: '经纪人', value: '经纪人' }, { text: '经纪人协理', value:'经纪人协理' }, { text: '其他经纪人员', value:'其他经纪人员' }],
            formRules:formRules,
            tab:null,
            showTabItem:false,
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
           
            canEdit:false,
            zxcanEdit:false,
            fileList:[],

            jjjg_file:[],
            cyry_file:[],
            uploadAble:false,
            areaData: [],
            xuele:[{text:'小学',value:'小学'},
                    {text:'初中',value:'初中'},
                    {text:'中职',value:'中职'},
                    {text:'高中',value:'高中'},
                    {text:'高职',value:'高职'},
                    {text:'大专',value:'大专'},
                    {text:'本科',value:'本科'},
                    {text:'硕士研究生',value:'硕士研究生'},
                    {text:'博士研究生',value:'博士研究生'},
                    {text:'其他',value:'其他'},
                ],
                bgzt:[
                    {text:'新增',value:'新增'},
                    {text:'删减',value:'删减'},
                    {text:'变更',value:'变更'},
                    {text:'无变化',value:'无变化'},
                ]
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        this.getFileList()
        this.ywdy =  await this.getYwdy()
        this.saveObj = await this.getDeatil()
        
        if(this.saveObj.cyryxx&&this.saveObj.cyryxx.length&&this.saveObj.cyryxx.length<1){
            this.saveObj.cyryxx = [{}]
        }
        if(this.saveObj.mdxx&&this.saveObj.mdxx.length&&this.saveObj.mdxx.length<1){
            this.saveObj.mdxx = [{}]
        }
        if(!(this.saveObj.otherInfo.zyfqrxx&&this.saveObj.otherInfo.zyfqrxx.length)){
            this.saveObj.otherInfo.zyfqrxx = [{}]
        }
        try {
            let xzqh = JSON.parse(Vue.prototype.$bit.storage.getItem('allXZQH'))
            xzqh.forEach(item=>{
                if(item.dickey=='广西壮族自治区'){
                    item.shiList.forEach(s=>{
                        if(s.dickey == '北海市'){
                            this.areaData = s.qxList
                        }
                    })
                 
                }
            })
        } catch (error) {
            console.log(error)
        }
     
        this.btnTypeFn()
       
      
    },
    methods:{
        addGrFn(){
            this.saveObj.cyryxx.push({})
        },
        delGrFn(gr,index){
            this.saveObj.cyryxx.splice(index,1);
        },
        addfqr(){
            this.saveObj.otherInfo.zyfqrxx.push({})
        },
        delfqr(gr,index){
            this.saveObj.otherInfo.zyfqrxx.splice(index,1);
        },
        addMdxx(){
            this.saveObj.mdxx.push({})
        },
        delMdxx(gr,index){
            this.saveObj.mdxx.splice(index,1);
        },
        upload(){
            this.$refs.files.click()
        },
        getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        getDeatil(){
            return  this.$http.post("/v2/business/queryJjjgbaData", {ywbh:this.ywbh }, { bitload: false })
        },
         //获取附件
         getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
                this.jjjg_file = this.fileList.filter(item=>{
                    return item.wjmc.indexOf('机构信息')>=0
                })
                this.cyry_file = this.fileList.filter(item=>{
                    return item.wjmc.indexOf('从业人员')>=0
                })
         
            })
        },
         //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            this.uploadAble = false
            if(this.ywdy.hddy.hdwzh=='首活动'){
                this.uploadAble = true
                this.canEdit = true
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
                                        this.$http.post("/v2/business/saveJjjgbaData", {...this.saveObj }, { bitload: false }).then(res=>{
                                            this.$loading.hide()
                                        })
                                    }else{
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
                                        this.$http.post("/v2/business/saveJjjgbaData", {...this.saveObj }, { bitload: false }).then(res=>{
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                this.$loading.show()
                                                this.$message.success('提交业务成功')
                                                this.$router.push({path:"/index"})
                                            })
                                        })
                                    }else{
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            }
                        ]
                }
            }
            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                this.canEdit = false
                if(this.ywdy.hddy.hdwzh=='首活动'){
                    this.zxcanEdit = true
                }
            }
            this.ifShow = false
            this.isLoad = false;
		    this.$loading.hide()
			
		},
        fileCheck(){
            //从业人员修改
            this.cyry_file.forEach(item=>{
                
            })
            let fileCheck = {
				isPass:true,
				fileName:[]
			}
        },
    }
    
}
</script>

<style scoped >
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height:  calc(100% - 140px)
}
.page{
    padding-bottom: 100px;
}
.renyuan{
    position: relative;
}
.margin-card{
    margin-bottom: 20px;
    min-height: 100px;
}
</style>