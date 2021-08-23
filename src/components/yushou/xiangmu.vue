<template>
  <v-form ref="form1" lazy-validation>
    <div class="modules-div">
      <v-card flat>
        <div class="modules-content">
          <div>
            <div class="bit-title">
              <bit-title title="业务"></bit-title>
            </div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div class="bit-title">
            <bit-title title="项目"></bit-title>
          </div>
          <div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <add-ress v-if='!isChongQing' :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}" @areaChange="areaChangeFn"></add-ress>
                <v-row class="pa-0 ma-0">
                  <v-col v-if='isChongQing' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="市" disabled v-model="shi" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col v-if='isChongQing' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="区" :disabled="!canEdit" :items="shilist" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.qx"></bit-select>
                  </v-col>
                   <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="开发处项目建档编号" :disabled="!canEdit" v-model='data.jd_f.xmbh' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="用地规划项目名称" :disabled="!canEdit" v-model='data.jd_f.jsydghxmmc' clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目编号" :disabled="!canEdit" v-model="data.jd_f.xmbh"  clearable auto-grow></bit-input></v-col> -->
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称编制单位"  v-model="data.jd_f.xmmcbzdw"    clearable auto-grow></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="工程规划项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="项目推广名" :disabled="!canEdit" v-model="data.jd_f.xmtgm" clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落编制单位"  :items="xmuzlbzdw" itemText="dickey" itemValue="id"  v-model="data.jd_f.xmzlbzdw"  ></bit-select></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="规划项目坐落" :disabled="!canEdit" v-model="data.jd_f.xmzl" clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落1编制单位"   :items="xmuzlbzdw" itemText="dickey" itemValue="id"  v-model="data.jd_f.xmzl1bzdw"  ></bit-select></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="公安机关项目坐落" :disabled="!canEdit" v-model="data.jd_f.xmzl1" clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"   clearable auto-grow></bit-input></v-col> -->

                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div v-if='showzijin' class="bit-title">
            <bit-title title="项目-用地规划"></bit-title>
          </div>
          <div v-if='showzijin'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="建设用地规划许可证号码" :disabled="!canEdit" v-model="data.jd_f.jsydghxkzh" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="项目地块数" :disabled="!canEdit" v-model='data.jd_f.xmdks' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="土地出让合同编号" :disabled="!canEdit" v-model="data.jd_f.tdhtgphtbh" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="土地划拨文件编号" :disabled="!canEdit" v-model="data.jd_f.gyjsydhbjdsbh" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="计容总建筑面积" :disabled="!canEdit" v-model="data.jd_f.jzmj" clearable suffix="㎡" auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="容积率" :disabled="!canEdit" v-model="data.jd_f.rjl" clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="计容总建筑面积" v-model='jirongmianji' disabled  clearable auto-grow suffix="㎡"></bit-input></v-col> -->
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼面单价（万元/平米）" :disabled="!canEdit" :rules="formRules.moneyRules" suffix="万元"  clearable auto-grow></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="取得价格（万元）" :disabled="!canEdit" v-model="data.jd_f.qdjg" clearable auto-grow :rules="formRules.moneyRules" suffix="万元"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>

            </v-card>
          </div>
          <div v-if='showzijin' class="bit-title">
            <bit-title title="项目-宗地信息"></bit-title>
          </div>
          <div v-if='showzijin'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="国有土地使用证号码" :disabled="!canEdit" v-model="data.jd_f.tdsyzh" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="宗地不动产单元号码" :disabled="!canEdit" v-model="data.jd_f.zddm" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="宗地坐落" :disabled="!canEdit" v-model="data.jd_f.zl" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="街道办" :disabled="!canEdit" v-model='data.jd_f.jdb' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="路街巷" :disabled="!canEdit" v-model="data.jd_f.ljx" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="社区" :disabled="!canEdit" v-model='data.jd_f.sq1' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="东至" :disabled="!canEdit" v-model="data.jd_f.dz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="西至" :disabled="!canEdit" v-model="data.jd_f.xz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="南至" :disabled="!canEdit" v-model="data.jd_f.nz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="北至" :disabled="!canEdit" v-model="data.jd_f.bz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="土地使用权取得方式" :disabled="!canEdit" v-model="data.jd_f.tdsyqqdfs" clearable :items="qudefangshi" itemText="text" itemValue="value"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="宗地面积（平米）" :disabled="!canEdit" v-model="data.jd_f.zdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="土地用途" :disabled="!canEdit" v-model="data.jd_f.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="土地使用权起始日期" :disabled="!canEdit" v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="土地使用权结束日期" :disabled="!canEdit" v-model="data.jd_f.zzrq" clearable auto-grow :today='false'></bit-date>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地挂牌设计要点文件编号"  v-model="data.jd_f.tdgpsjydwjbh" clearable auto-grow></bit-input></v-col> -->
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div v-if='showzijin' class="bit-title">
            <bit-title title="宗地规划方案"></bit-title>
          </div>
          <div v-if='showzijin'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">

                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="建设工程规划许可证号码" :disabled="!canEdit" v-model="data.jd_f.jsgcghxkzh" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="规划总幢数" :disabled="!canEdit" v-model="data.jd_f.zzs" clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总建筑面积（平米）" :disabled="!canEdit"  v-model="data.jd_f.jzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"   clearable auto-grow></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="规划总面积" :disabled="!canEdit" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中住宅（平米）" :disabled="!canEdit" v-model="data.jd_f.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" :disabled="!canEdit" v-model="data.jd_f.zttlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中住宅（套数）" :disabled="!canEdit" v-model="data.jd_f.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中商业（平米）" :disabled="!canEdit" v-model="data.jd_f.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）" :disabled="!canEdit"  v-model="data.jd_f.sytnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col> -->
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）" :disabled="!canEdit"  v-model="data.jd_f.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中办公（平米）" :disabled="!canEdit" v-model="data.jd_f.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）" :disabled="!canEdit"  v-model="data.jd_f.bgtnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col> -->
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）" :disabled="!canEdit"  v-model="data.jd_f.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中停车位（平米）" :disabled="!canEdit" v-model="data.jd_f.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位套内（平米)" :disabled="!canEdit" v-model="data.jd_f.cwtnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中停车位（个）" :disabled="!canEdit" v-model="data.jd_f.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="机动车停车位地面个数（个）" :disabled="!canEdit" v-model="data.jd_f.jdctcwdmgs" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="机动车停车位地下个数（个）" :disabled="!canEdit" v-model="data.jd_f.jdctcwdxgs" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="机械立体式车位个数（个）" :disabled="!canEdit"  v-model="data.jd_f.jxltscwgs"   :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中其他（平米）" :disabled="!canEdit" v-model="data.jd_f.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）" :disabled="!canEdit"  v-model="data.jd_f.qttnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）" :disabled="!canEdit"  v-model="data.jd_f.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	 -->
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
          <div v-if='showzijin' class="bit-title">
            <bit-title title="项目配套用房"></bit-title>
          </div>
          <div v-if='showzijin'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="物业服务用房（平米）" :disabled="!canEdit" v-model="data.jd_f.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="社区用房（平米）" :disabled="!canEdit" v-model="data.jd_f.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="道路面积" :disabled="!canEdit" v-model="data.jd_f.dlmj" suffix="㎡"   clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="公厕面积" :disabled="!canEdit" v-model="data.jd_f.gcmj" suffix="㎡" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="幼儿园面积" :disabled="!canEdit" suffix="㎡" v-model="data.jd_f.yeymj" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="养老用房面积" :disabled="!canEdit" suffix="㎡" v-model="data.jd_f.ylyfmj" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化面积" :disabled="!canEdit" suffix="㎡" v-model="data.jd_f.lhmj"   clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="垃圾转运站面积" :disabled="!canEdit" suffix="㎡" v-model="data.jd_f.ljzyzmj" clearable></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="会所面积" :disabled="!canEdit" suffix="㎡" v-model="data.jd_f.hsmj"   clearable></bit-input></v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其他配套用房（平米）" :disabled="!canEdit" v-model="data.jd_f.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div v-if='showzijin' class="bit-title">
            <bit-title title="项目特征"></bit-title>
          </div>
          <div v-if='showzijin'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="片区" :disabled="!canEdit" v-model="data.jd_f.pq" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="商圈" :disabled="!canEdit" :items="cqsq" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.sq"></bit-select>
                  </v-col>

                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="江景" :disabled="!canEdit" :items="cqjj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.jj"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="轨道交通" :disabled="!canEdit" :items="cqgdjt" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.gdjt"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="公园" :disabled="!canEdit" v-model="data.jd_f.gy" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="CBD" :disabled="!canEdit" :items="cqcbd" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.cbd"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="绿地率（%）" :disabled="!canEdit" suffix="%" v-model="data.jd_f.ldl" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="绿化率（%）" :disabled="!canEdit" suffix="%" v-model="data.jd_f.lhl" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="海绵城市规划条件" v-model='data.jd_f.hmcsghtj'  clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="工程项目数字化建造试点"  v-model='data.jd_f.sfszhjzsd'  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   clearable></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="绿色节能等级" :disabled="!canEdit" :items="lsjndj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.lsjndj" clearable></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="智慧小区等级" :disabled="!canEdit" :items="zhxqdj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.zhxqdj" clearable></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="装配式建筑比例" :disabled="!canEdit" suffix="%" v-model="data.jd_f.zpsjzbl" clearable></bit-input>
                  </v-col>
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
import { formRules, NOEmpty, mjRulesCanNull } from '@/common/validate-rules.js';
import addRess from '@/components/address/index.vue';

export default {
  components: { addRess },
  name: "xiangmu",

  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    canEdit: {
      type: Boolean,
      default: () => {
        return false
      }
    },
    showzijin: {
      type: Boolean,
      default: () => {
        return true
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
  async mounted() {

    this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
    this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
    this.cqsq = JSON.parse(localStorage.getItem('tempSelectList')).cqsq;
    this.cqjj = JSON.parse(localStorage.getItem('tempSelectList')).cqjj;
    this.cqgdjt = JSON.parse(localStorage.getItem('tempSelectList')).cqgdjt;
    this.lsjndj = JSON.parse(localStorage.getItem('tempSelectList')).lsjndj;
    this.cqcbd = JSON.parse(localStorage.getItem('tempSelectList')).cqcbd;
    this.zhxqdj = JSON.parse(localStorage.getItem('tempSelectList')).zhxqdj;
    JSON.parse(localStorage.getItem('allXZQH')).forEach(item => {
      if (item.dickey == '重庆市') {
        this.shilist = item.shiList[0].qxList
      }
    })
    try {
      if (this.data.jd_f.qx == '' || this.data.jd_f.qx == null) {
        this.$api.xzqhByBdcdyh({ bdcdyh: this.data.jd_f.zhlist[0].hlist[0].hdjdydm }).then(res => {
          this.data.jd_f.sheng = res.sh1dm ? res.sh1dm : '';
          this.data.jd_f.shi = res.sh2dm ? res.sh2dm : '';
          this.data.jd_f.qx = res.qxdm ? res.qxdm : '';
        })
      } else {
        if (this.data.jd_f.qx.substring(0, 2) == '50') {
          this.data.jd_f.sheng = this.data.jd_f.qx.substring(0, 2) + '0000';
          this.data.jd_f.shi = '500000';
        } else {
          this.data.jd_f.sheng = this.data.jd_f.qx.substring(0, 2) + '0000';
          this.data.jd_f.shi = this.data.jd_f.qx.substring(0, 4) + '00';
        }
      }

    } catch (e) {

    }

    //暂时兼容其他城市

    //   try{
    //         this.jirongmianji = (this.data.jd_f.rjl * this.data.jd_f.jzmj)/100
    //         if (isNaN(this.jirongmianji)) {
    //                         this.jirongmianji = 0
    //         }
    //   }catch(e){
    //        this.jirongmianji = 0
    //   }


  },
  data() {
    return {
      formRules,
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      jslbOpts: [
        { text: '独建', value: '独建' },
        { text: '联建', value: '联建' },
        { text: '主建', value: '主建' },
        { text: '从建', value: '从建' },
      ],

      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      validateRules: {
        NOEmpty,
        mjRulesCanNull,
      },
      xmuzlbzdw: [],
      cqsq: [],
      cqjj: [],
      cqgdjt: [],
      cqcbd: [],
      lsjndj: [],
      zhxqdj: [],
      shilist: [],
      shi: '重庆市',

      jirongmianji: 0,

      qudefangshi: [{ text: '出让', value: '出让' }, { text: '划拨', value: '划拨' }],

      diqu: {
        sheng: '',
        shi: '',
        xian: '',
      }
    };
  },
  methods: {
    areaChangeFn(data) {

      this.data.jd_f.sheng = data.sheng;
      this.data.jd_f.shi = data.shi;
      this.data.jd_f.qx = data.qx;

    },
    // watchMoneyInput(v, index) {

    // 	this.$nextTick(() => {
    // 		this.jirongmianji = (this.data.jd_f.rjl * this.data.jd_f.jzmj)/100
    //         if (isNaN(this.jirongmianji)) {
    // 			this.jirongmianji = 0
    // 		}
    // 	});
    // },
  },
}
</script>

<style lang="scss" scoped>
</style>