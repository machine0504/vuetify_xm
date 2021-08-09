<template>
    <v-form ref="form1" lazy-validation>
        <div class="modules-div">
            <v-card flat>
                <div class="modules-content">
                    <div >
                        <div class="bit-title"><bit-title title="业务"></bit-title></div>
                        <v-card outlined >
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
                    <div class="bit-title"><bit-title title="项目"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="市" disabled v-model="shi"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="区"   :items="shilist" itemText="dickey" itemValue="id"  v-model="data.jd_f.qx"  ></bit-select></v-col>
                                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总项目名称" v-model='data.jd_f.jsydghxmmc'    clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目编号" v-model="data.jd_f.xmbh"  clearable auto-grow></bit-input></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称编制单位"  v-model="data.jd_f.xmmcbzdw"    clearable auto-grow></bit-input></v-col> -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称"   v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目推广名" v-model="data.jd_f.xmtgm"   clearable auto-grow></bit-input></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落编制单位"  :items="xmuzlbzdw" itemText="dickey" itemValue="id"  v-model="data.jd_f.xmzlbzdw"  ></bit-select></v-col> -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划项目坐落"   v-model="data.jd_f.xmzl" clearable auto-grow></bit-input></v-col>
                                     <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落1编制单位"   :items="xmuzlbzdw" itemText="dickey" itemValue="id"  v-model="data.jd_f.xmzl1bzdw"  ></bit-select></v-col> -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公安机关项目坐落"   v-model="data.jd_f.xmzl1" clearable auto-grow></bit-input></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"   clearable auto-grow></bit-input></v-col> -->
                                    
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目-用地规划"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号码"  v-model="data.jd_f.jsydghxkzh" clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目地块数" v-model='data.jd_f.xmdks'  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地出让合同编号" v-model="data.jd_f.tdhtgphtbh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地划拨文件编号" v-model="data.jd_f.gyjsydhbjdsbh"   clearable auto-grow></bit-input></v-col>
                                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="计容总建筑面积"   clearable auto-grow suffix="㎡"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率" v-model="data.jd_f.rjl"  clearable suffix="%" auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼面单价（万元/平米）"  :rules="formRules.moneyRules" suffix="万元"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得价格（万元）" v-model="data.jd_f.qdjg"  clearable auto-grow :rules="formRules.moneyRules" suffix="万元"></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目-宗地信息"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码"   v-model="data.jd_f.tdsyzh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地不动产单元号码" v-model="data.jd_f.zddm"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地坐落" v-model="data.jd_f.zl"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"  v-model='data.jd_f.jdb' clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" v-model="data.jd_f.ljx"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"  v-model='data.jd_f.sq'  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="东至" v-model="data.jd_f.dz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="西至" v-model="data.jd_f.xz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="南至" v-model="data.jd_f.nz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="北至" v-model="data.jd_f.bz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式" v-model="data.jd_f.tdsyqqdfs"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（平米）"   v-model="data.jd_f.zdmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途"  v-model="data.jd_f.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权起始日期"   v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权结束日期"  v-model="data.jd_f.zzrq"  clearable auto-grow :today='false'></bit-date></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地挂牌设计要点文件编号"  v-model="data.jd_f.tdgpsjydwjbh" clearable auto-grow></bit-input></v-col> -->
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目规划方案"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码"  v-model="data.jd_f.jsgcghxkzh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总幢数"  v-model="data.jd_f.zzs" clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总建筑面积（平米）"  v-model="data.jd_f.jzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"   clearable auto-grow></bit-input></v-col>
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）" v-model="data.jd_f.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" v-model="data.jd_f.zttlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="data.jd_f.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="data.jd_f.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）"  v-model="data.jd_f.sytnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="data.jd_f.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="data.jd_f.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）"  v-model="data.jd_f.bgtnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="data.jd_f.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（平米）"  v-model="data.jd_f.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位套内（平米）" v-model="data.jd_f.cwtnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（个）"  v-model="data.jd_f.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="机动车停车位地面个数（个）"  v-model="data.jd_f.jdctcwdmgs"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="机动车停车位地下个数（个）"  v-model="data.jd_f.jdctcwdxgs"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="机械立体式车位个数（个）"  v-model="data.jd_f.jxltscwgs"   :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="data.jd_f.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）"  v-model="data.jd_f.qttnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="data.jd_f.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中工业（平米）" v-model="data.jd_f.gymj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中工业套内（平米）" v-model="data.jd_f.gytnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中工业（间数）" v-model="data.jd_f.gysl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中仓储（平米）"  v-model="data.jd_f.ccmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中仓储套内（平米）" v-model="data.jd_f.cctnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中仓储（间数）" v-model="data.jd_f.ccsl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	 -->
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>	
                    <div class="bit-title"><bit-title title="项目配套用房"></bit-title></div>
                    <div >
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1" >
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房（平米）" v-model="data.jd_f.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区用房（平米）" v-model="data.jd_f.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="道路面积" v-model="data.jd_f.dlmj" suffix="㎡"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公厕面积" v-model="data.jd_f.gcmj" suffix="㎡"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幼儿园面积" suffix="㎡" v-model="data.jd_f.yeymj"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化面积" suffix="㎡" v-model="data.jd_f.lhmj"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="垃圾转运站面积" suffix="㎡" v-model="data.jd_f.ljzyzmj"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="会所面积" suffix="㎡" v-model="data.jd_f.hsmj"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他配套用房（平米）" v-model="data.jd_f.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目特征"></bit-title></div>
                    <div >
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1" >
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="片区"  v-model="data.jd_f.pq"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="商圈" :items="cqsq" itemText="dickey" itemValue="id" v-model="data.jd_f.sq" ></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海景"   v-model="data.jd_f.hj"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="江景" :items="cqjj" itemText="dickey" itemValue="id"  v-model="data.jd_f.jj"  ></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="轨道交通" :items="cqgdjt" itemText="dickey" itemValue="id"  v-model="data.jd_f.gdjt"  ></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公园" v-model="data.jd_f.gy"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="CBD" :items="cqcbd" itemText="dickey" itemValue="id"  v-model="data.jd_f.cbd"   ></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率（%）" suffix="%" v-model="data.jd_f.ldl" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率（%）" suffix="%" v-model="data.jd_f.lhl" clearable></bit-input></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海绵城市规划条件"    clearable></bit-input></v-col> -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="绿色节能等级" :items="lsjndj" itemText="dickey" itemValue="id"  v-model="data.jd_f.lsjndj"   clearable></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="智慧小区等级" :items="zhxqdj" itemText="dickey" itemValue="id"    v-model="data.jd_f.zhxqdj"  clearable></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例" suffix="%" v-model="data.jd_f.zpsjzbl"  clearable></bit-input></v-col>
                                   
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                </div>
            </v-card>
        </div>
</v-form>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';


export default {
  components: { },
  name:"xiangmu",
  
  props: {
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		}
	},
    mounted(){
      
      this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
      this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
      this.cqsq = JSON.parse(localStorage.getItem('tempSelectList')).cqsq;
      this.cqjj = JSON.parse(localStorage.getItem('tempSelectList')).cqjj;
      this.cqgdjt = JSON.parse(localStorage.getItem('tempSelectList')).cqgdjt;
      this.lsjndj = JSON.parse(localStorage.getItem('tempSelectList')).lsjndj;
      this.cqcbd = JSON.parse(localStorage.getItem('tempSelectList')).cqcbd;
      this.zhxqdj = JSON.parse(localStorage.getItem('tempSelectList')).zhxqdj;
      JSON.parse(localStorage.getItem('allXZQH')).forEach(item=>{
        if(item.dickey == '重庆市'){
          this.shilist = item.shiList[0].qxList
        }
      })
     
  },
    data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            jslbOpts:[
				{ text:'独建',value:'独建' },
				{ text:'联建',value:'联建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
            xmuzlbzdw:[],
            cqsq:[],
            cqjj:[],
            cqgdjt:[],
            cqcbd:[],
            lsjndj:[],
            zhxqdj:[],
            shilist:[],
            shi:'重庆市'

		};
	},   
}
</script>

<style lang="scss" scoped>

</style>