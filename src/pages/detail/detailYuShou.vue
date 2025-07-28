<template>
  <div class="page-apply-yuShou" v-if="ifShow">
    <!-- 上一步、下一步 -->
    <div v-if="isOtherVersion" class="step-tools">
      <span class="tool" title="上一步" v-if="Step != 0" @click="stepBack">
        <v-icon>mdi-arrow-left</v-icon>
      </span>
      <span class="tool_none" title="上一步" v-else></span>
      <span class="tool" title="下一步" v-if="(Step != 15)&&(this.ywbh == '') || (Step != 15)&&(!htwh&&(this.ywbh != '')) || (Step != 16)&&(htwh&&(this.ywbh != ''))" @click="stepNext">
        <v-icon>mdi-arrow-right</v-icon>
      </span>
      <span class="tool_none" title="上一步" v-else></span>
    </div>
    <div class="step">
      <div>
        <v-tabs v-if="isOtherVersion" v-model="Step" center-active left>
          <v-tabs-slider color="#F6844A"></v-tabs-slider>
          <v-tab :value="0">1.业务</v-tab>
          <v-tab :value="1">2.开发企业</v-tab>
          <v-tab :value="2">3.项目</v-tab>
          <v-tab :value="3">4.商品房</v-tab>
          <v-tab :value="4">5.进度</v-tab>
          <v-tab :value="5">6.销售方式</v-tab>
          <v-tab :value="6">7.抵押情况</v-tab>
          <v-tab :value="7">8.价格备案情况</v-tab>
          <v-tab :value="8">9.预售资金监管</v-tab>
          <v-tab :value="9">10.物业服务</v-tab>
          <v-tab :value="10">11.白蚁防治和质量责任承担</v-tab>
          <v-tab :value="11">12.预售节能环保</v-tab>
          <v-tab :value="12">13.信息公开</v-tab>
          <v-tab :value="13">14.预售行为承诺</v-tab>
          <v-tab :value="14" v-if="this.ywbh != ''">15.附件上传</v-tab>
        </v-tabs>
        <v-tabs v-if="isBHVersion" center-active left>
          <v-tabs-slider color="#F6844A"></v-tabs-slider>
          <v-tab @click='Step=0' :value="0">1.业务</v-tab>
          <v-tab @click='Step=1' :value="1">2.开发企业</v-tab>
          <v-tab @click='Step=3' :value="3">3.商品房</v-tab>
          <v-tab @click='Step=8' :value="8">4.预售资金监管</v-tab>
          <v-tab @click='Step=14' :value="14" v-if="this.ywbh != ''">5.附件上传</v-tab>
        </v-tabs>
      </div>
    </div>

    <div>
      <div class="pa-2" v-if="Step == 0">
        <v-form ref="form" lazy-validation>
          <!-- 活动 -->
          <template v-if="ywdy">
            <div class="modules-div">
              <v-card flat>
                <div class="modules-content" style="margin-top: 20px;">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                        </v-col>
                        <!-- 20220916曾彦宁20220908 -->
                        <v-col v-if="isBHVersion && ywData.jd_ql.syq[0].jyywzmzshm !='' " class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="预售许可证号" v-model="ywData.jd_ql.syq[0].jyywzmzshm"></bit-input>
                        </v-col>
                        <v-col v-if="isBHVersion && ywData.jd_ql.syq[0].qlqsrq" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date disabled auto-grow label="发证日期" v-model="ywData.jd_ql.syq[0].qlqsrq" :today="false"></bit-date>
                        </v-col>
                        <v-col v-if="ywdy.ywdy.llywmc.indexOf('注销') !=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input required auto-grow label="注销原因" :disabled="!canEdit_zx" v-model="ywData.jd_ql.syq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </v-card>
            </div>
          </template>
        </v-form>
      </div>

      <div class="pa-2" v-if="Step == 1">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
              <div class="modules-content">
                <div class="bit-title">
                  <bit-title title="企业信息"></bit-title>
                </div>
                <div style="margin-top: 20px;" v-for="(gr, index) in jdrDataz" :key="'index1_' + index">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业全称" v-model="gr.dwqch" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业统一信用代码" auto-grow v-model="gr.zjhm" disabled></bit-input>
                        </v-col>
                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="企业资质等级" v-model="gr.zzzjhm" :items="[{dickey:'暂定二级',dicvalue:'暂定二级'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col> -->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业资质证书号码" auto-grow v-model="gr.zzzjhm" :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业资质等级" auto-grow v-model="gr.zzzjqc" :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date label="资质有效开始日期" auto-grow v-model="gr.zzsx1rq" clearable :today="false" :disabled="!canEdit_dw"></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date label="资质有效结束日期" auto-grow v-model="gr.zzsx2rq" clearable :today="false" :disabled="!canEdit_dw"></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业电话号码" auto-grow v-model="gr.lxdh" :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业地址" auto-grow v-model="gr.dz" :disabled="!canEdit_dw"></bit-input>
                        </v-col>

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业法人代表全称" v-model="fr.grqch" :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业法人代表身份证号码" v-model="fr.zjhm" auto-grow :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业法人代表电话号码" v-model="fr.lxdh" auto-grow :disabled="!canEdit_dw"></bit-input>
                        </v-col>

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业委托代理人全称" v-model="dlr.grqch" :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业委托代理人身份证号码" v-model="dlr.zjhm" auto-grow :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业委托代理人电话号码" v-model="dlr.lxdh" auto-grow :disabled="!canEdit_dw"></bit-input>
                        </v-col>

                        <v-col v-if="isOtherVersion" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="项目负责人全称" v-model="xmfzr.grqch" :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col v-if="isOtherVersion" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="项目负责人身份证号码" v-model="xmfzr.zjhm" auto-grow :disabled="!canEdit_dw"></bit-input>
                        </v-col>
                        <v-col v-if="isOtherVersion" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="项目负责人电话号码" v-model="xmfzr.lxdh" auto-grow :disabled="!canEdit_dw"></bit-input>
                        </v-col>

                      </v-row>
                    </v-card-text>
                  </v-card>
                  <!-- </v-card> -->
                </div>
                <!-- </template> -->
              </div>
            </v-card>
          </div>
        </v-form>
      </div>

      <!-- 项目 -->
      <div class="pa-2" v-if="Step == 2">
        <v-form ref="form" lazy-validation>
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
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                    <v-row class="pa-0 ma-0">
                      <template v-if="versionType.indexOf('盐城')==-1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="街道办(乡镇)" :disabled="!canEdit" v-model="jsxmData.xzjdb" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="片区" :disabled="!canEdit" v-model="jsxmData.pq" clearable auto-grow></bit-input>
                        </v-col>
                      </template>
                      <template v-if="versionType.indexOf('盐城')!=-1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select label="街道办(乡镇)" :disabled="!canEdit" v-model="jsxmData.xzjdb" :items="jdbData" item-text="dickey" item-value="dicvalue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select label="片区" :disabled="!canEdit" v-model="jsxmData.pq" :items="pqData" item-text="dickey" item-value="dicvalue"></bit-select>
                        </v-col>
                      </template>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="项目名称" required :disabled="!canEdit" v-model="jsxmData.xmmc" clearable auto-grow></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="项目坐落编制单位" :disabled="!canEdit" v-model="jsxmData.xmzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="项目坐落" required :disabled="!canEdit" v-model="jsxmData.xmzl" clearable auto-grow></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="项目宣传推广名" :disabled="!canEdit" v-model="jsxmData.xmtgm" clearable auto-grow></bit-input>
                      </v-col>
					  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('盐城')!=-1">
					    <bit-input label="项目序号" disabled v-model="jsxmData.xh"  auto-grow></bit-input>
					  </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
                <div class="bit-title">
                  <bit-title title="项目-土地执行"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="土地使用权取得方式" :disabled="!canEdit" v-model="jsxmData.qdfs" :items="$selectList.qlxz" item-text="dickey" item-value="dicvalue"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="占地面积（平米）" :disabled="!canEdit" v-model="jsxmData.zdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="土地用途" :disabled="!canEdit" v-model="jsxmData.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="土地挂牌设计要点文件编号" :disabled="!canEdit" v-model="jsxmData.tdgpsjydwjbh" clearable auto-grow></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="土地不动产权证编号" :disabled="!canEdit" v-model="jsxmData.tdsyqzh" clearable auto-grow></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
                <div class="bit-title">
                  <bit-title title="项目-幢汇总计划"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="规划总幢数" v-model="jsxmData.zzs" clearable auto-grow :disabled="!canEdit"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="总建筑面积（平米）" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="jsxmData.jzmj" :disabled="!canEdit" clearable auto-grow></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中住宅（平米）" :disabled="!canEdit" v-model="jsxmData.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中住宅（套数）" :disabled="!canEdit" v-model="jsxmData.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中商业（平米）" :disabled="!canEdit" v-model="jsxmData.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中商业（间数）" :disabled="!canEdit" v-model="jsxmData.syts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中办公（平米）" :disabled="!canEdit" v-model="jsxmData.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中办公（间数）" :disabled="!canEdit" v-model="jsxmData.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中停车位（平米）" :disabled="!canEdit" v-model="jsxmData.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中停车位（个）" :disabled="!canEdit" v-model="jsxmData.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中人防面积（平米）" :disabled="!canEdit" v-model="jsxmData.rfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中其他（平米）" :disabled="!canEdit" v-model="jsxmData.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其中其他（套-间-个数）" :disabled="!canEdit" v-model="jsxmData.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
                <div class="bit-title">
                  <bit-title title="项目-幢汇总计划（配套）"></bit-title>
                </div>

                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="物业服务用房（平米）" :disabled="!canEdit" v-model="jsxmData.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="社区用房（平米）" :disabled="!canEdit" v-model="jsxmData.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="其他配套用房（平米）" :disabled="!canEdit" v-model="jsxmData.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>

              </div>
            </v-card>
          </div>
        </v-form>
      </div>

      <!-- 商品房（幢） -->
      <div class="pa-2" v-if="Step == 3">
        <v-form ref="form" lazy-validation>

          <div class="modules-div">
            <v-card flat>
              <div class="modules-content">
                <div v-if="isOtherVersion">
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
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                    <v-row class="pa-0 ma-0">

                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="isBHVersion">
                        <bit-input label="项目坐落" :disabled="!canEdit" required v-model="jsxmData.xmzl" clearable auto-grow></bit-input>
                      </v-col>

                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="项目名称" :disabled="!canEdit" required v-model="jsxmData.xmmc" clearable auto-grow></bit-input>
                      </v-col>

                    </v-row>
                  </v-card-text>
                </v-card>

                <div class="bit-title">
                  <bit-title title="项目-幢计划"></bit-title>
                </div>
                <div style="margin-top: 10px;" v-for="(zmx, index) in zhlist" :key="'indexBcmx_' + index">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0" v-if="isOtherVersion">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select label="幢号编制单位" :disabled="!canEdit" v-model="zmx.zhbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢号" disabled v-model="zmx.lh" auto-grow clearable></bit-input>
                        </v-col>
                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落编制单位" :disabled="!canEdit" v-model="zmx.zzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col> -->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢坐落" disabled v-model="zmx.zl" auto-grow clearable></bit-input>
                        </v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('盐城')!=-1">
						  <bit-input label="幢编码" disabled v-model="zmx.zhbm" auto-grow clearable></bit-input>
						</v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="建设工程规划许可证号" v-model="zmx.ghxkzh" :disabled="!canEdit" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="建设工程施工许可证号" v-model="zmx.sgxkzh" :disabled="!canEdit" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="不动产测量报告编号" v-model="zmx.bdcclbgbh" :disabled="!canEdit" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="测绘公司全称" :disabled="!canEdit" v-model="zmx.chdwmc" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select label="是否为成品住房交付" :disabled="!canEdit" v-model="zmx.sfcpzfjf" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="交付样板房坐落" :disabled="!canEdit" v-model="zmx.jfybfzl" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select label="是否列入交房即发证范围" :disabled="!canEdit" v-model="zmx.sfjfjfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="建筑结构" :disabled="!canEdit" v-model="zmx.jzjg1" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="规划地上层数" :disabled="!canEdit" v-model="zmx.dscs" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="规划地下层数" :disabled="!canEdit" v-model="zmx.dxcs" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="本幢总建筑面积（㎡）" :disabled="!canEdit" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="zmx.jzmj" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="当前工程形象进度" :disabled="!canEdit" v-model="zmx.dqgcxxjd" clearable auto-grow></bit-input>
                        </v-col>
                      </v-row>
                      <v-row class="pa-0 ma-0" v-if="isBHVersion">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢号" disabled v-model="zmx.lh" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢坐落" disabled v-model="zmx.zl" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="建筑物状态" disabled v-model="zmx.jzhwzht" auto-grow clearable></bit-input>
                        </v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						  <bit-date label="交付日期" :disabled="!canEdit" required v-model="zmx.jfsj" auto-grow clearable :today="false"></bit-date>
						</v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>

                <div v-if="isBHVersion">
                  <div class="bit-title">
                    <bit-title title="国有土地使用权证"></bit-title>
                  </div>
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="国有土地使用权证号" disabled v-model="ywData.jd_f.tdsyzh" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="土地批准用途" disabled v-model="ywData.jd_f.tdyt" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="土地使用权面积" disabled v-model="ywData.jd_f.zdmj" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="权证类型" disabled v-model="ywData.jd_f.qllx" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						  <bit-date label="使用权起始日期" disabled v-model="ywData.jd_f.qsrq" :today="false"></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						  <bit-date label="使用权终止日期" disabled v-model="ywData.jd_f.zzrq" :today="false"></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="土地使用权取得方式" disabled v-model="ywData.jd_f.qdfs" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						  <bit-date label="发证日期" disabled v-model="ywData.jd_f.fzrq" :today="false"></bit-date>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>

                  <div class="bit-title">
                    <bit-title title="建设用地规划许可证"></bit-title>
                  </div>
                  <div style="margin-top: 10px;">
                    <v-card outlined>
                      <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="建设用地规划许可证" disabled v-model="jsxmData.jsydghxkzh" clearable auto-grow></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地面积" disabled v-model="ywData.jd_f.ydmj" clearable auto-grow></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>

                  <div class="bit-title">
                    <bit-title title="建设工程规划许可证"></bit-title>
                  </div>
                  <div style="margin-top: 10px;" v-for="(zmx, index) in zhlist" :key="'indexGcgh_' + index">
                    <v-card outlined>
                      <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="建设工程规划许可证" disabled v-model="zmx.ghxkzh" clearable auto-grow></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="建筑面积" disabled v-model="jsxmData.jzmj" clearable auto-grow></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="规划编号" disabled v-model="zmx.lbm" clearable auto-grow></bit-input>
                          </v-col>
						  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						    <bit-input label="容积率" auto-grow disabled v-model="jsxmData.rjl" clearable></bit-input>
						  </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>

                  <div class="bit-title">
                    <bit-title title="建设工程施工许可证"></bit-title>
                  </div>
                  <div style="margin-top: 10px;" v-for="(zmx, index) in zhlist" :key="'indexSgxk_' + index">
                    <v-card outlined>
                      <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="建筑工程施工许可证" disabled v-model="zmx.sgxkzh" clearable auto-grow></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="建筑规模" disabled v-model="jsxmData.xmztz" clearable auto-grow></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                </div>
                <div class="pa-2" v-if="versionType.indexOf('邢台') !== -1  && ywdy.hddy.hdmc.indexOf('申请') ==-1 && ywdy.hddy.hdwzh.indexOf('首活动') ==-1 && grInfo.dwinfo.dwlb == '住建/房管'">
                  <ysxklpb :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :zhlist="zhlist"></ysxklpb>
                </div>

                <div class="pa-2" v-if="(isBHVersion ||  versionType.indexOf('盐城') !== -1)">
                  <ysxklpb :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :zhlist="zhlist"></ysxklpb>
                </div>

                <div v-if="isOtherVersion" class="modules-content">
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <span style="color: forestgreen;">
                      <p>*本公司承诺：</p>
                      <p>1.住房为成品交付的，交付样板房装修标准及设备清单在售楼处和交付样板房处同步公示，同时在商品房买卖合同中约定和交付标准一致，如发生纠纷，由我公司按合同约定承担法律责任。</p>
                      <p>2.列入“交房即发证”范围的商品屋，在交房前，该商品房符合办理不动产转移登记条件，即我公司已履行完毕该商品房不动产转移登记应当由我公司履行的义务，买受人可在接收房屋的同时办理申请不动产登记。如我公司在具备不动产登记条件前交付房屋的，买受人可以拒绝接受。</p>
                      <p>我公司已认真阅读并理解，并且严格按上述承诺办事，如有违反承诺，自愿承担相应的法律、经济责任。</p>
                    </span>
                  </v-card-text>
                </div>
              </div>
            </v-card>
          </div>
        </v-form>
      </div>

      <!-- 进度 -->
      <div class="pa-2" v-if="Step == 4">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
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
            </v-card>
          </div>
          <div class="modules-div">
            <div class="bit-title">
              <bit-title title="项目"></bit-title>
            </div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                <v-row class="pa-0 ma-0">

                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="项目名称" :disabled="!canEdit" v-model="jsxmData.xmmc" required clearable auto-grow></bit-input>
                  </v-col>

                </v-row>
              </v-card-text>
            </v-card>
            <div class="bit-title">
              <bit-title title="项目-进度"></bit-title>
            </div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="开工日期" :disabled="!canEdit" v-model="jsxmData.kgrq" :today="false"></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="项目总期数" :disabled="!canEdit" v-model="jsxmData.xmkfzq" auto-grow clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="目前在建期数" :disabled="!canEdit" v-model="jsxmData.mqzjqs" auto-grow clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('合浦')<0">
                    <bit-date label="拟竣工日期" :disabled="!canEdit" v-model="jsxmData.jgrq" :today="false"></bit-date>
                  </v-col>

                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div class="modules-div">
            <div class="bit-title">
              <bit-title title="幢-进度"></bit-title>
            </div>
            <div style="margin-top: 10px;" v-for="(jd, index) in zhlist" :key="'indexjd_' + index">
              <v-card outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                  <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="幢号" disabled v-model="jd.lh" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="幢坐落" disabled v-model="jd.zl" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="所属项目期数" :disabled="!canEdit" v-model="jd.ssxmqs" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('合浦')<0">
                      <bit-date label="拟竣工时间" :disabled="!canEdit" v-model="jd.jgrq" :today="false"></bit-date>
                    </v-col>

                  </v-row>
                </v-card-text>
              </v-card>
            </div>
          </div>
          <div class="modules-content">
            <v-card-text class="pa-2 pb-3 pt-1">

            </v-card-text>
          </div>

        </v-form>
      </div>

      <!-- 6.销售计划 -->
      <div class="pa-4" v-if="Step == 5">
        <xsfa :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></xsfa>
      </div>

      <!-- 7.抵押 -->
      <div class="pa-2" v-if="Step == 6">
        <dyqk ref="dyqk" :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></dyqk>
      </div>

      <!-- 8.价格 -->
      <div class="pa-2" v-if="Step == 7">
        <v-form ref="form" lazy-validation>
          <template v-if="zhlist && zhlist.length > 0">
            <div class="modules-div" v-if="isOtherVersion">
              <v-card flat>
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
              </v-card>
            </div>
            <div class="modules-div" v-if="isOtherVersion">
              <v-card flat>
                <div class="bit-title">
                  <bit-title title="项目"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="项目名称" :disabled="!canEdit" v-model="jsxmData.xmmc" required clearable auto-grow></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-card>
            </div>
            <div class="modules-div" v-for="(item,i) in zhlist" :key="i">
              <v-card flat>
                <div class="bit-title">
                  <bit-title title="价格备案"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text v-if="isOtherVersion" class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢号" disabled v-model="item.lh" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢坐落" disabled v-model="item.zl" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="是否实行价格备案" :disabled="!canEdit" v-model="item.sfsxjgba" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="价格备案文件号" :disabled="!canEdit" v-model="item.jgbawh" @change="jgbawhChangeFn($event,i,item.jgbawh)" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="价格备案批准部门" :disabled="!canEdit" v-model="item.jgpzbm" clearable auto-grow></bit-input>
                      </v-col>
                      <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案特别说明" :disabled="!canEdit" v-model="item.tbsm" clearable></bit-input></v-col> -->
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的住宅毛坯均价" :disabled="!canEdit" v-model="item.pzzzmpjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的住宅装修均价" :disabled="!canEdit" v-model="item.pzzzzxjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的商业均价" :disabled="!canEdit" v-model="item.pzsyjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的办公均价" :disabled="!canEdit" v-model="item.pzbgjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的自行车车库（储藏室）均价" :disabled="!canEdit" suffix="元/㎡" v-model="item.zxckccsjj" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的汽车车位均价" :disabled="!canEdit" v-model="item.pzcwjj" suffix="元/个" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的其他均价" :disabled="!canEdit" v-model="item.pzqtjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                  <v-card-text v-if="isBHVersion" class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢号" disabled v-model="item.lh" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢坐落" disabled v-model="item.zl" auto-grow clearable></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-card>
              <v-card flat>
                <!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
                <div class="modules-content" style="margin-top: 20px;">
                  <v-row class="pa-0 ma-0">
                    <v-expansion-panels popout>
                      <v-expansion-panel style="max-width: calc(100% - 5px);margin-top: 10px;">
                        <v-expansion-panel-header style="margin-left: -24px;">
                          <template v-slot:default="{ open }">
                            <v-row no-gutters>
                              <div class="bit-title">
                                <bit-title title="楼盘表(一房一价)"></bit-title>
                              </div>
                              <v-col v-if="open" dense float class="float-right"></v-col>
                            </v-row>
                          </template>
                        </v-expansion-panel-header>
                        <v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
                          <!-- 颜色表 -->
                          <div>
                            <div class="color-div" ref="colorDiv" v-if="canAppearImportBtn(1)">
                              <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload'>
                                    <v-btn style="height:0px;color:#888;" @click.stop="exportExcel(item.zxh)"><span>
                                        导出拟售单价表</span></v-btn>
                                  </div>
                                </v-row>
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload'>
                                    <label for='shuju'></label>
                                    <input type="file" id="shuju" @change="uploadFile1($event,item.zxh,listData,item.zhdjdydm)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />拟售单价表单上传
                                  </div>
                                </v-row>
                              </v-row>
                            </div>
                            <div class="color-div" ref="colorDiv" v-if="canAppearImportBtn(2)">
                              <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload' style="background: aliceblue;">
                                    <v-btn style="height:0px;color:#888;margin-left: -5px;" @click.stop="exportExcel_zdxj(item.zxh)"><span style="margin-bottom: 3px;">
                                        导出最低限价表</span></v-btn>
                                  </div>
                                </v-row>
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload' style="background: aliceblue;">
                                    <label for='shuju'></label>
                                    <input type="file" id="shuju" @change="uploadFile_zjxj($event,listData)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />最低限价表单上传
                                  </div>
                                </v-row>
                              </v-row>
                            </div>
                          </div>
                          <v-card outlined style="margin-top: 10px;">
                            <v-card-text class="pa-1 pb-3 pt-1">
                              <v-row class="pa-0 ma-0">
                                <lpb :multipleChoice="false" :zl="item.zl" :data="$bit.housesGroupFn(item.hlist)" :hddy="ywdy.hddy" ref="lpb" :allzdProp="allzdProp" :showZDArrProp="showZDArrProp"></lpb>
                              </v-row>
                            </v-card-text>
                          </v-card>
                        </v-expansion-panel-content>
                      </v-expansion-panel>
                    </v-expansion-panels>
                  </v-row>
                </div>
              </v-card>
            </div>
          </template>
        </v-form>
      </div>

      <!-- 13.资金监管情况 -->
      <div class="pa-2" v-show="Step == 8">
        <zjjg ref="zjjg" :ywbh="ywbh" :ywdy="ywdy" :ywZT="ywZT" :data="ywData" :dwinfoData="dwinfoData" :jgxybh="jsxmData.jgxybh"></zjjg>
      </div>
      <!-- 11.预售物业管理 -->
      <div class="pa-2" v-if="Step == 9">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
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
            </v-card>
          </div>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="项目"></bit-title>
              </div>
              <!-- <div v-for="(jsxm, index) in jsxmData" :key="'inde20_' + index"> -->
              <v-card outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                  <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                  <v-row class="pa-0 ma-0">

                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="项目名称" v-model="jsxmData.xmmc" required clearable auto-grow :disabled="!canEdit"></bit-input>
                    </v-col>

                  </v-row>
                </v-card-text>
              </v-card>
            </v-card>
          </div>

          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="物业服务企业"></bit-title>
              </div>
              <div class="modules-content">
                <v-card outlined>
                  <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select label="是否实行前期物业管理" :disabled="!canEdit" v-model="qqwygl" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="物业服务企业全称" :disabled="!canEdit" v-model="wyfwqy.dwqch" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="物业服务企业信用代码" :disabled="!canEdit" v-model="wyfwqy.zjhm" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="物业服务企业选聘单位" :disabled="!canEdit" v-model="wyxpqy.dwqch" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="物业服务企业备案部门" :disabled="!canEdit" v-model="wybabm.dwqch" auto-grow clearable></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="物业服务企业备案编号" :disabled="!canEdit" v-model="wyfwqy.wyfwqybabh" @change="wybabmChangeFn($event,wyfwqy.wyfwqybabh)" auto-grow clearable></bit-input>
                    </v-col>
                  </v-row>
                </v-card>
              </div>
            </v-card>
          </div>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="幢-物业用房坐落"></bit-title>
              </div>
              <div class="modules-content">
                <div style="margin-top: 10px;" v-for="(wyfw, index) in zhlist" :key="'wyfwIndex_' + index">
                  <v-card outlined>
                    <!-- <v-card-text class="pa-2 pb-3 pt-1"> -->
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢号" disabled v-model="wyfw.lh" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢坐落" disabled v-model="wyfw.zl" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="物业服务用房坐落" :disabled="!canEdit" v-model="wyfw.wyyfzl" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="物业服务用房面积（平米）" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10" v-model="wyfw.wyyfmj" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="临时物业服务用房坐落" :disabled="!canEdit" v-model="wyfw.lswyyfzl" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="临时物业服务用房面积（平米）" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10" v-model="wyfw.lswyyfmj" auto-grow clearable></bit-input>
                      </v-col>
                    </v-row>
                    <!-- </v-card-text> -->
                  </v-card>
                </div>
              </div>
            </v-card>
          </div>
        </v-form>
      </div>

      <!-- 14.预售质量担保 -->
      <div class="pa-2" v-if="Step == 10">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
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
            </v-card>
          </div>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="项目"></bit-title>
              </div>
              <!-- <div v-for="(jsxm, index) in jsxmData" :key="'index22_' + index"> -->
              <v-card outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                  <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                  <v-row class="pa-0 ma-0">

                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="项目名称" :disabled="!canEdit" v-model="jsxmData.xmmc" required clearable auto-grow></bit-input>
                    </v-col>

                  </v-row>
                </v-card-text>
              </v-card>
              <!-- </div> -->
            </v-card>
          </div>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="项目-白蚁防治和质量担保情况说明"></bit-title>
              </div>
              <div class="modules-content">
                <div style="margin-top: 10px;" v-for="(byzl, index) in zhlist" :key="'byzlIndex_' + index">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢号" disabled v-model="byzl.lh" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢坐落" disabled v-model="byzl.zl" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="白蚁预防公共服务受理单号/合格证号" :disabled="!canEdit" v-model="byzl.byyfggfwdh" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="房屋质量担保企业全称" :disabled="!canEdit" v-model="byzl.zldbqyqc" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="房屋质量担保企业信用代码" :disabled="!canEdit" v-model="byzl.zldbqyzjhm" auto-grow clearable></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </div>
            </v-card>
          </div>
        </v-form>
      </div>
      <!-- 15.预售节能 -->
      <div class="pa-2" v-if="Step == 11">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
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
            </v-card>
          </div>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="项目"></bit-title>
              </div>
              <!-- <div v-for="(jsxm, index) in jsxmData" :key="'index24_' + index"> -->
              <v-card outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                  <add-ress :edit="canEditFn()" :area="{sheng:jsxmData.sheng,shi:jsxmData.shi,qx:jsxmData.qx}" @areaChange="areaChangeFn"></add-ress>
                  <v-row class="pa-0 ma-0">

                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input label="项目名称" :disabled="!canEdit" v-model="jsxmData.xmmc" required clearable auto-grow></bit-input>
                    </v-col>

                  </v-row>
                </v-card-text>
              </v-card>
              <!-- </div> -->
            </v-card>
          </div>

          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="建筑绿色设计"></bit-title>
              </div>
              <div style="margin-top: 10px;" v-for="(ysjn, index) in zhlist" :key="'ysjnIndex_' + index">
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢号" disabled v-model="ysjn.lh" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢坐落" disabled v-model="ysjn.zl" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="绿色星级目标" :disabled="!canEdit" v-model="ysjn.lsxjmb" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="节能水平" :disabled="!canEdit" v-model="ysjn.jnsp" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="土地污染防治情况" :disabled="!canEdit" v-model="ysjn.tdwrfzqk" auto-grow clearable></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </v-card>
          </div>
          <div class="modules-content"></div>
        </v-form>
      </div>
      <div class="pa-2" v-if="Step == 12">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="信息公开"></bit-title>
              </div>
              <div class="modules-content">
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <span style="color: forestgreen;">
                      <p>*按照规范要求做好预售现场相关信息对外公示，具体包括：</p>
                      <p>1.企业信息：开发企业营业执照、开发企业资质证书、代理销售的房地产经纪机构营业执照、物业服务企业营业执照等；</p>
                      <p>2.项目信息：土地使用权的不动产权证（国有土地使用权证）、项目规划总平图、公共配套设施情况；</p>
                      <p>3.批建批售信息：建设工程规划许可证、建筑工程施工许可证、商品房预售许可证或商品房现售备案证、商品房预售方案、预售资金监管协议；</p>
                      <p>4.物业管理信息：前期物业服务合同、临时管理规约、物业服务收费标准；</p>
                      <p>5.房源信息：房屋坐落（楼栋号、房号），建筑面积（套内、公摊），规划用途，发改委批复的“一房一价”表（如有），挂牌销售价格、优惠政策，房源动态销售情况（待售、订购、已备案、查封/抵押）；</p>
                      <p>6.装修信息：材料及设备的品牌、型号、等级等；</p>
                      <p>7.其他：商品房买卖合同文本、商品房销售管理办法、城市商品房预售管理办法、项目不利因素、代收代付项目（标准及收费依据）以及其他应公示的信息等。</p>
                    </span>
                  </v-card-text>
                </v-card>
              </div>
            </v-card>
          </div>
        </v-form>
      </div>

      <!-- 16.预售环保 -->
      <div class="pa-2" v-if="Step == 13">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
              <div class="bit-title">
                <bit-title title="预售行为承诺"></bit-title>
              </div>
              <div class="modules-content">
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <span style="color: forestgreen;">
                      <p>1.承诺严格按照本方案预售商品房。预售方案中主要内容发生变更时，及时报主管部门备案并公示。</p>
                      <p>2.承诺商品房销售手续合法。不通过任何方式销售或变相销售未取得预售许可证或现售备案证明的商品房，未取得预售许可证或现售备案证明前不收取任何形式或名目的款项。</p>
                      <p>3.承诺销售场所公示合规。按照规定在销售场所醒目位置公示各种证件、预售方案、合同文本、房源信息等相关信息。</p>
                      <p>4.承诺销售信息真实透明。取得预售许可证或经现售备案后10日内，一次性公开销预售全部准售房源，不捂盘惜售。</p>
                      <p>5.承诺合同条款公平合法。采用统一标准的示范文本签订商品房买卖合同，与消费者平等、自愿协商合同条款，不拖延备案。</p>
                      <p>6.承诺按约定履行义务。不损害购房者的合法权益，确保交付的商品房符合工程质量标准和合同约定，并已依法竣工验收备案；出现质量问题，在保修期内及时修复，造成损失的依法赔偿。</p>
                      <p>7.承诺允许购房人可以选择使用住房公积金贷款或公积金加商业组合贷款。</p>
                      <p>如违反以上承诺，本公司负全部责任。</p>
                      <v-row justify="center" align="center">
                        <v-checkbox v-model="checkbox" :rules="[v => !!v || '请同意预售承诺相关协议']" required color="green" :disabled="!canEdit">
                          <template v-slot:label>
                            <div @click.stop>
                              是否同意该预售行为承诺?
                            </div>
                          </template>
                        </v-checkbox>
                      </v-row>
                    </span>
                  </v-card-text>
                </v-card>
              </div>
            </v-card>
          </div>
        </v-form>
      </div>
      <!-- 17.pdf预览 -->
      <div class="pa-2" v-if="Step == 14&&this.ywbh != '' ">
        <v-form ref="form" lazy-validation>
          <!-- 上传资料 拉取-->
          <div class="modules-div">
            <template v-if="zjlbData && zjlbData.length>0">
              <up-load :ywbh="ywbh" :zjlbData="zjlbData" :uploadAble="ywdy.hddy.hdwzh == '首活动'"></up-load>
            </template>
          </div>
        </v-form>
      </div>

      <template v-if="ButtonIsHide">
        <!-- 按钮 -->
        <div class="classbts" v-if="(zjlbLoadSt == 'success')&&!htwh">
          <div class="btn-div">
            <v-row justify="center">
              <v-col class="px-0" cols="10" sm="7" md="6" lg="4">
                <bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
                <div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
                  <v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
                  <v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>
        <v-dialog v-model="dialog_xiazai" max-width="290">
          <v-card>
            <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>

            <v-card-text>
              <!-- {{allurl}} -->
              <v-textarea solo name="input-7-4" label="Solo textarea" :value="allurl" id="form_tone"></v-textarea>
              <!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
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
      </template>
    </div>

  </div>
</template>
<script>
import Vue from 'vue'
import { formRules, NOEmpty, mjRulesCanNull } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import lpb from '@/components/modules/lpb.vue';
import addRess from '@/components/address/index.vue';
import xsfa from '@/components/yushou/xsfa.vue';
import dyqk from '@/components/yushou/dyqk.vue';
import zjjg from '@/components/yushou/zjjg.vue';
import ysxklpb from '@/components/yushou/ysxklpb.vue'
import scanSubmit from '../qzsign/scanSubmit'
// import ysjn from '@/components/yushou/ysjn.vue';
// import yszldb from '@/components/yushou/yszldb.vue';
import upLoad from '@/components/uploads/zjdata';
import { http_no_response } from '@/common/http';
import axios from 'axios';
export default {
  watch: {
    Step: function () {
      console.log(this.Step)
    },
  },
  components: { lpb, addRess, upLoad, xsfa, dyqk, zjjg, ysxklpb },
  data() {
    return {
      nameExit,
      dialogm1: '',
      checkbox: false,
      dialogFWXX: false,
      itemsFWXX: {
        ywxl: "",
      },
      //楼盘表传值
      allzdProp: [{}],
      showZDArrProp: [],
      allurl: '',
      fileFirstName: '',
      dialog_xiazai: false,
      versionType: window.baseConfig.versionType,
      zh1Ix: null,
      bcysmj: 0,
      bcysts: 0,
      canEdit_zx: false,
      lh: "",
      zxsp: null,
      zxdj: null,
      mpjj: null,
      nsdj: null,//拟售单价
      zdxj: null,//最低限价
      htyl: null,
      dialog: false,
      zdxj_dialog: false,
      valid_piliang: true,
      Step: 0,
      grlbOpts: [],
      zxhItems: [],
      zl: null,
      zxh: '',
      ifShow: false,
      selectYwxl: null,
      qllxData: [],
      qlxzData: [],
      zhlist: [],
      qllxValue: "",
      qlxzValue: "",
      jdqlData: {
        "gyqk": "单独所有",
        "qlqsrq": null,
        "qljsrq": null,
        "qllx": "",
      },
      jdgrNum: 0,
      gyqkArr: ["单独所有"],
      jdrData: [],
      jdrDataz: [],
      //自销，代销判断
      jsxmData: {},
	  postIrl:{},
      gytdData: [{}],
      ysjbqkData: [{}],
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      dwinfoData: {},
      formRules,
      ywData: {},
      //校验规则
      validateRules: {
        NOEmpty,
        mjRulesCanNull,
      },
      showData: null,
      ywdy: null,
      ywxh: '',
      ywbh: '',
      ywZT: '',
      zjlbLoadSt: '',
      zjlbData: [],
      gyqkOpts: [{ text: '单独所有', value: '单独所有' }],
      htwh: null,
      isgetList: true,
      canEdit: false,
      canEdit_dw: false,
      ButtonIsHide: false,
      //楼盘表
      carouselModel: 0,
      danyuanIndex: [],
      danYuanHao: 0,
      listLpbData: [
        {
          c: [
            {
              "qsc": 0,
              "h": [
              ],
            },
          ],
          dy: "0"
        }
      ],
      allChoose: [],
      hasChoose: true,
      queryData: {},
      listData: {},
      choosedArr: [
        {
          hlist: []
        }
      ],
      choosedArrIndex: 0,
      grList: [],
      fr: {
        grlb: "法定代表人",
        lx: {}
      },
      dlr: {
        grlb: "法定代理人",
        lx: {}
      },
      xmfzr: {
        grlb: "项目负责人",
      },
      //sfsxjgba:'是',
      qqwygl: '是',
      wybabm: {
        dwlb: "住建/房管",
        grlb: "住建/房管",
        zjlb: "统一社会信用代码",
        js: "住建/房管"
      },
      wyxpqy: {
        dwlb: "业主委员会",
        grlb: "业主委员会",
        zjlb: "统一社会信用代码",
        js: "住建/房管"
      },
      wyfwqy: {
        dwlb: "物管企业",
        grlb: "物管企业",
        zjlb: "统一社会信用代码",
        js: "住建/房管"
      },
      jdbData: [],
      pqData: [],
      isfuzhi: true,
	  isBHVersion:false,
	  isOtherVersion:false,
    };
  },
  async activated() {
    await this.init();
    if (JSON.parse(window.localStorage.getItem('tempSelectList'))) {
      this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
      this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
    }
  },
  async beforeRouteLeave(to, from, next) {
    this.bcysmj = 0;
    this.bcysts = 0;
    this.nsdj = null;
    this.zdxj = null;
    this.zxsp = null;
    this.zxdj = null;
    this.mpjj = null;
    if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
      await this.$bit.session.setItem('apply', 'NoRefresh');
    } else {
      await this.$bit.session.removeItem('apply');
      if (this.$refs.form) {
        this.$refs.form.resetValidation();
      }
    }
    next();
  },
  methods: {
    //获取单位详细信息
    async getDwInfo(callback) {
      await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
        this.dwinfoData = res ? res : {};
      });
      if (callback) {
        callback();
      }
    },
    roundFun(value, n) {
      return Math.round(value * Math.pow(10, n)) / Math.pow(10, n)
    },
    seeAgreement() {
      this.$router.replace('/agreement?id=1')
    },
    stepBack() {
      // window.scrollTo(0, 0);
      this.$getTop()
      this.Step--;
    },
    async stepNext() {
      if (this.canEdit == true) {
        if (this.$refs.form.validate()) {
          this.$getTop()
          this.Step++;
        } else {
          await this.$scrollToError();
        }
      } else {
        this.$getTop()
        this.Step++;
      }

    },

    //是否可编辑
    canEditFn() {
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
        return true;
      } else {
        return false;
      }
    },
    //是否显示导入导出按钮
    canAppearImportBtn(value) {
      ///拟售单价
      if (value == 1) {
        if ((window.baseConfig.versionType.indexOf("邢台") == -1 && window.baseConfig.versionType.indexOf("北海") == -1 && window.baseConfig.versionType.indexOf("合浦") == -1) && this.ywdy.hddy.hdwzh === '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
          return true;
        } else if ((window.baseConfig.versionType.indexOf("邢台") == -1 && window.baseConfig.versionType.indexOf("北海") == -1 && window.baseConfig.versionType.indexOf("合浦") == -1) && this.ywdy.hddy.hdwzh != '首活动' && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
          return true;
        } else {
          return false;
        }
        //最低限价
      } else if (value == 2) {
        /* if (window.baseConfig.versionType.indexOf("盐城") !== -1 && this.ywdy.hddy.hdwzh === '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
          return true;
        } else */if (window.baseConfig.versionType.indexOf("盐城") !== -1 && this.ywdy.hddy.hdwzh != '首活动' && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
          return true;
        } else {
          return false;
        }
      }
    },
    //区域联动
    areaChangeFn(data) {
      console.log(data)
      const odlQx = this.jsxmData.qx
      this.jsxmData.sheng = data.sheng;
      this.jsxmData.shi = data.shi;
      this.jsxmData.qx = data.qx;
      if (this.versionType.indexOf('盐城') != -1) {
        this.jdbData = []
        this.pqData = []
        if (odlQx != data.qx) {
          this.jsxmData.xzjdb = ''
          this.jsxmData.pq = ''
        }
        this.$http.post("/queryBusinesszy/getAllXzjdb", {
          qxdm: data.qx
        })
          .then((res) => {
            this.jdbData = res
            // this.pqData = JSON.parse(this.$bit.storage.getItem('tempSelectList')).pd_simpledic.filter(item => { item.dicvalue == data.qx })
            if (data.qx == '320902') {
              this.pqData = JSON.parse(this.$bit.storage.getItem('tempSelectList')).thqbk
            } else if (data.qx == '320903') {
              this.pqData = JSON.parse(this.$bit.storage.getItem('tempSelectList')).ydqbk
            } else if (data.qx == '320913') {
              this.pqData = JSON.parse(this.$bit.storage.getItem('tempSelectList')).kfqbk
            } else if (data.qx == '320982') {
              this.pqData = JSON.parse(this.$bit.storage.getItem('tempSelectList')).yngxqbk
            }
          })
      }
    },
    //不动产单元号查询省/市/区县
    async xzqhByBdcdyh(bdcdjdydm) {
      await this.$api.xzqhByBdcdyh({ bdcdyh: bdcdjdydm }).then(res => {
        if (this.jsxmData.qx && this.jsxmData.qx.length == 6 && typeof +this.jsxmData.qx == 'number') {
          this.jsxmData.sheng = this.jsxmData.qx.substring(0, 2) + '0000';
          this.jsxmData.shi = this.jsxmData.qx.substring(0, 4) + '00';
          this.jsxmData.qx = this.jsxmData.qx.substring(0, 6) + '';
        } else {
          this.jsxmData.sheng = res.sh1dm ? res.sh1dm : '';
          this.jsxmData.shi = res.sh2dm ? res.sh2dm : '';
          this.jsxmData.qx = res.qxdm ? res.qxdm : '';
        }
      }).catch(err => {

      })
    },

    //初始化参数
    async in_Param() {
      this.lh = null;
      this.zl = null;

    },
    //初始化
    async init() {
      this.Step = 0;
      this.htwh = null;
      this.ywbh = '';
      this.ywZT = '';
      this.jdrData = [];
      this.zjlbData = [];
      this.jdqlData = {
        "gyqkArr": ["单独所有"],
        "gyqk": "单独所有",
        "qlqsrq": null,
        "qljsrq": null,
      };
      this.in_Param();
	  //判断页签是否显示
	  if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
		  this.isBHVersion = true;
	  }else{
		  this.isOtherVersion = true;
	  }

      //判断楼盘表拟售单价显示
      if (this.versionType.indexOf('邢台') != -1) {
        this.allzdProp = ''
        this.showZDArrProp = []
      } else {
        this.allzdProp = [{ zdmc: '拟售单价', zd: 'nsdj', dw: '元/㎡' }]
        this.showZDArrProp = ['nsdj']
      }

      //必须得登录
      if (!this.$bit.storage.getItem('isToken')) {
        this.$confirm('你还没有登录,请先登录。', [{ text: '知道了' }])
        return false;
      } else {
        if (this.$route.query.ywbh && this.$route.query.ywxh) {
          //下一步
        } else {
          this.$confirm('参数错误。', [{ text: '知道了' }])
          return false;
        }
      }

      this.ywxh = this.$route.query.ywxh;
      this.ywbh = this.$route.query.ywbh;

      if (this.$route.query.zt) {
        if (this.$route.query.zt == 0) {
          this.ywZT = '进行中';
        } else {
          this.ywZT = '已办结';
        }
      } else {
        this.ywZT = '进行中';
      }

      this.htwh = null;
      await this.$loading.show();
      await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.ywdy);
        }
        this.selectYwxl = this.ywdy.ywdy.ywdyxh;
        if (this.ywdy.hddy.hdwzh == '首活动' && this.ywdy.ywdy.llywmc.indexOf("注销") != -1) {
          this.canEdit_zx = true;
          this.ButtonIsHide = true;
        }

        if (this.ywdy.hddy.hdwzh == '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
          this.canEdit = true;
          if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
            this.canEdit_dw = false;
          } else {
            this.canEdit_dw = true;
          }
          this.ButtonIsHide = true;
        } else {
          this.checkbox = true;
          this.canEdit = false;
          this.canEdit_dw = false;
        }
        if (window.baseConfig.versionType.indexOf('邢台') != -1) {
          this.$bit.kaiqiDianZi(this.ywbh, this.ywdy)
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
      await this.getDwInfo();
      await this.query_detail(this.ywbh);
	  let zjywbh = this.ywbh;
	  if (window.baseConfig.versionType.indexOf('盐城') != -1 &&this.ywdy.ywdy.llywmc.indexOf("预售许可新建") != -1&& this.ywData.ssywbh !=null) {
		  zjywbh = this.ywData.ssywbh;
	  }
      await this.$api.getZjList({ ywbh: zjywbh }).then(async res => {
        this.zjlbData = res.total;
        this.zjlbLoadSt = 'success';
        await this.$loading.hide();
      }).catch(async err => {
        await this.$loading.hide();
      });
      this.queryhtpageFn();
    },
    async wybabmChangeFn(e, param) {
      if (param) {
        this.qqwygl = '是';
      } else {
        this.qqwygl = '否';
      }
    },
    async jgbawhChangeFn(e, index, param) {
      console.log("价格备案选择变化参数", index)
      if (param == null || param == "" || param == "无") {
        this.zhlist[index].sfsxjgba = '否';
      } else {
        this.zhlist[index].sfsxjgba = '是';
      }
    },

    async query_detail(ywbh) {
      await this.$api.queryDetailData({ ywbh: ywbh }).then(async res1 => {
        console.log("queryDetailData");
        console.log(res1);
        this.ywxh = res1.ywxh;
        this.ywbh = res1.ywbh;
        this.jsxmData = res1.jd_f;
        this.jdrDataz = []
        let s = res1.jd_gr[0]
        console.log(s)
        this.wyfwqy = {}
        this.wybabm = {}
        this.wyxpqy = {}
        for (var i = 0; i < res1.jd_gr.length; i++) {
          if (res1.jd_gr[i].dwlb == '物管企业') {
            this.wyfwqy = res1.jd_gr[i]
          } else if (res1.jd_gr[i].dwlb == '住建/房管') {
            this.wybabm = res1.jd_gr[i]
          } else if (res1.jd_gr[i].dwlb == '业主委员会') {
            this.wyxpqy = res1.jd_gr[i]
          }

        }
        this.jdrDataz.push(res1.jd_gr[0])
        console.log('将等人信息====',s.grxx)
        for (let i = 0; s.grxx.length > i; i++) {
          if (s.grxx[i].grlb.indexOf('法定代表人') > -1) {
            this.fr = s.grxx[i]
          } else if (s.grxx[i].grlb.indexOf('项目负责人') > -1) {
            this.xmfzr = s.grxx[i]
          } else if (s.grxx[i].grlb.indexOf('法定代理人') > -1) {
            this.dlr = s.grxx[i]
          }
        }
		//判断grlb=法定代表人不存在
		console.log('法定代表人信息',this.fr)
		if(this.fr && this.fr.grqch==null){
			console.log('法定代表人信息22222',this.fr)
			for (let x = 0; s.grxx.length > x; x++) {
			  if (s.grxx[x].grlb.indexOf('用户') > -1) {
			    this.fr = s.grxx[x]
			  } 
			}
		}
		console.log('改了信息',this.fr)
        this.ywData = res1;
        this.jdqlData = res1.jd_ql.syq;
        this.jdrData = res1.jd_gr;
        console.log("将登人信息", this.jdrData);
        console.log("将登权力信息=======", this.jdqlData);

        let adwxx = {};
        this.jdgrNum = 0;
        for (let i = 0; this.jdrData.length > i; i++) {
          if (this.jdrData[i].qllb == "所有权") {
            this.jdgrNum++;
            adwxx.dwqch = this.jdrData[i].dwqch;
            adwxx.zjlb = this.jdrData[i].zjlb;
            adwxx.zjhm = this.jdrData[i].zjhm;
          }
        }

        this.zhlist = res1.jd_f.zhlist;
        console.log('kk', this.zhlist)
        let hxx = {};
        hxx.hdjdydm = res1.jd_f.zhlist[0].hlist[0].hdjdydm;
        if (!hxx.hdjdydm) {
          hxx.hdjdydm = res1.jd_f.zhlist[0].hlist[0].fbm;
        }
        console.log("查询方法登记单元代码=========", hxx.hdjdydm);
        var a;
        for (let i = 0; this.zhlist.length > i; i++) {
          if (this.zhlist[i].jgbawh == null || this.zhlist[i].jgbawh == "") {
            this.zhlist[i].sfsxjgba = '否';
          } else {
            this.zhlist[i].sfsxjgba = '是';
          }
          this.zxhItems = this.zhlist;
          this.getZjjgxxByZh1Info(adwxx.dwqch, this.zhlist[i].zxh, this.zhlist[i].zl, this.zhlist[i].zhdjdydm);
          this.zhlist[i].lpbShow = false;
          for (let l = 0; this.zhlist[i].hlist.length > l; l++) {
            this.bcysts++;
            this.bcysmj += this.zhlist[i].hlist[l].jzmj;
            this.zhlist[i].hlist[l].sfyx = '1';
			if(this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1){
				this.zhlist[i].jzhwzht = '期房';
			}
          }
        }
        console.log('this.zhlist', this.zhlist)
        this.bcysmj = this.roundFun(this.bcysmj, 2);
        this.jsxmData = res1.jd_f;
        this.xzqhByBdcdyh(hxx.hdjdydm);
        this.listData = res1;
        console.log("查询封装数据", this.listData);
        this.$loading.hide();
        this.ifShow = true;

        this.jsxmData = res1.jd_f;
        await this.$api.xzqhByBdcdyh({ bdcdyh: hxx.hdjdydm }).then(res => {
          if (res1.jd_f.qx && res1.jd_f.qx.length == 6 && typeof +res1.jd_f.qx == 'number') {
            res1.jd_f.sheng = res1.jd_f.qx.substring(0, 2) + '0000';
            res1.jd_f.shi = res1.jd_f.qx.substring(0, 4) + '00';
            res1.jd_f.qx = res1.jd_f.qx.substring(0, 6) + '';
          } else {
            res1.jd_f.sheng = res.sh1dm ? res.sh1dm : '';
            res1.jd_f.shi = res.sh2dm ? res.sh2dm : '';
            res1.jd_f.qx = res.qxdm ? res.qxdm : '';
          }
        }).catch(err => {

        })
		if(this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1){
			this.getChcgbaYwInfo();
		}
        this.$loading.hide();
        this.ifShow = true;
      }).catch(async err => {
        console.log("err");
        await this.$loading.hide();
      });
    },
    //查询建设项目信息，自动赋值到本业务关联项目字段
    async getJxsmInfo(xmParam) {
      console.log("读取建设项目参数", xmParam);
      await this.$http.post("getJsxmByXmmc", { "xmmc": xmParam }).then(async res => {
        console.log("读取建设项目参数res", res);

        this.$loading.hide();
      }).catch(async err => {
        console.log("err");
        await this.$loading.hide();
      });
    },

    //查询资金监管信息
    async getZjjgxxByZh1Info(dwqch, zxh, zl, zhdjdydm) {
      let sendPost = {
        "dwqch": dwqch,
        "zxh": zxh,
        "zl": zl,
        "zhdjdydm": zhdjdydm
      }
      await this.$http.post("getZjjgxxByZh1Info", sendPost).then(async res => {
        console.log("读取资金监管参数=====res", res);
        if (res) {
          this.jsxmData.zjjgyhqch = res.zjjgyhqch;
          this.jsxmData.jgzjzh = res.jgzjzh;
          this.jsxmData.jgxybh = res.jgxybh;
        }
        this.$loading.hide();
      }).catch(async err => {
        console.log("err");
        await this.$loading.hide();
      });
    },
	//查询关联的测绘成果备案业务数据
	async getChcgbaYwInfo() {
	    await this.$http.post("/getZhListByYwbh", {ywbh:this.ywbh}).then(async res => {
			console.log("读取关联的测绘成果备案业务数据=====res", res);
			if(res.chJsxmList && res.chJsxmList.length>0){
				res.chJsxmList.forEach((item) => {
				  if(this.ywData.jd_f.xmmc==null){
					  this.jsxmData.xmmc = item.xmmc;
				  }
				  if(this.ywData.jd_f.xmzl==null){
					  this.jsxmData.xmzl = item.xmzl;
				  }
				  if(this.ywData.jd_f.jzmj==null){
				  	  this.jsxmData.jzmj = item.jzmj;
				  }
				  if(this.ywData.jd_f.xmztz==null){ 
				  	  this.jsxmData.xmztz = item.xmztz;
				  }
				  if(this.ywData.jd_f.ydmj==null){
				  	  this.ywData.jd_f.ydmj = item.zdmj;
				  }
				  //this.ywData.jd_f.jzmj = item.jzmj;
				  this.jsxmData.rjl = item.rjl;
				  this.jsxmData.jsydghxkzh = item.jsydghxkzh;
				});
			}
			if(res.chZdList && res.chZdList.length>0){
				res.chZdList.forEach((item) => {
				  this.ywData.jd_f.tdsyzh = item.tdsyzh;
				  this.ywData.jd_f.tdyt = item.tdyt;
				  this.ywData.jd_f.zdmj = item.zdmj;
				  this.ywData.jd_f.qllx = item.qllx;
				  this.ywData.jd_f.qsrq = item.zdqsrq;
				  this.ywData.jd_f.zzrq = item.zdzzrq;
				  this.ywData.jd_f.qdfs = item.qdfs;
				  this.ywData.jd_f.fzrq = item.zdfzrq;
				});
			}
			this.$loading.hide();
		})
	},
    async validateXmxx() {
      let xmvalidate = false;
      if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
		  xmvalidate = true;
		  for (let i = 0; this.zhlist.length > i; i++) {
			  console.log("进入验证==========this.zhlist[i]",this.zhlist[i].jfsj)
		  	if(this.zhlist[i].jfsj==null || this.zhlist[i].jfsj=='' ){
		  		xmvalidate = false;
		  	}
		  }
      } else {
        if (this.jsxmData.xmmc) {
          xmvalidate = true;
        }
      }
      return xmvalidate;
    },
    //保存业务
    async saveFn(callback) {
      let xmxxBoolean = await this.validateXmxx();
      if (xmxxBoolean) {
        await this.$loading.show();
        let aaa = JSON.parse(JSON.stringify(this.jdrDataz))
        let r = 0;
        console.log(aaa)
        console.log(this.jdrDataz)
        for (let i = 0; i < aaa[0].grxx.length; i++) {
          // aaa[0].grxx[i].grxh=null;
          // aaa[0].grxx[i].dwxh= null;
          if (aaa[0].grxx[i].grlb == '项目负责人') {
            r++;
          }
        }
		console.log('项目代理人',this.dlr)
        this.xmfzr.grxh = null;
        this.xmfzr.dwxh = null;
        this.xmfzr.grlb = '项目负责人'
		this.dlr.grxh = null;
		this.dlr.dwxh = null;
		this.dlr.grlb = '法定代理人'
        for (var o = 0; o < this.ywData.jd_gr.length; o++) {
          console.log(this.ywData.jd_gr[o])
          if (this.ywData.jd_gr[o].js && this.ywData.jd_gr[o].js == '出让方') {
            if (r == 0) {
              this.xmfzr.grqch ? this.ywData.jd_gr[o].grxx.push(this.xmfzr) : '';
			  this.dlr.grqch ? this.ywData.jd_gr[o].grxx.push(this.dlr) : '';
              console.log("tianjia", this.ywData.jd_gr)
            } else {
              if (this.xmfzr.grqch == '') {
                this.xmfzr = {}
                this.ywData.jd_gr[o].grxx.pop()
                console.log("pop", this.ywData.jd_gr)
              } else {
                this.ywData.jd_gr[o].grxx[2] = this.xmfzr
                console.log("youcuanzai shuax ", this.ywData.jd_gr)
              }
			  if (this.dlr.grqch == '') {
			    this.dlr = {}
			    this.ywData.jd_gr[o].grxx.pop()
			    console.log("pop", this.ywData.jd_gr)
			  } else {
			    this.ywData.jd_gr[o].grxx[3] = this.dlr
			    console.log("youcuanzai shuax ", this.ywData.jd_gr)
			  }
            }
          }
        }


        aaa[0].dwxh = null
        let wy = 0;
        let xp = 0;
        let ba = 0;
        for (var i = 0; i < this.ywData.jd_gr.length; i++) {
          if (this.ywData.jd_gr[i].dwlb == '物管企业') {
            wy++
          } else if (this.ywData.jd_gr[i].dwlb == '业主委员会') {
            xp++
          } else if (this.ywData.jd_gr[i].dwlb == '住建/房管') {
            ba++
          }
        }
        let aa = []
        if (this.wyfwqy.dwqch && this.wyfwqy.dwqch != null && wy == 0) {
          this.wyfwqy.grlb = '物管企业'
          this.wyfwqy.dwlb = '物管企业'
          this.wyfwqy.zjlb = '统一社会信用代码'
          aa.push(this.wyfwqy)
          console.log("添加服务企业", aa)
        }
        if (this.wybabm.dwqch && this.wybabm.dwqch != null && ba == 0) {
          this.wybabm.grlb = '住建/房管'
          this.wybabm.dwlb = '住建/房管'
          this.wybabm.zjlb = '统一社会信用代码'
          aa.push(this.wybabm)
          console.log("添加备案部门", aa)
        }
        if (this.wyxpqy.dwqch && this.wyxpqy.dwqch != null && xp == 0) {
          this.wyxpqy.grlb = '业主委员会'
          this.wyxpqy.dwlb = '业主委员会'
          this.wyxpqy.zjlb = '统一社会信用代码'
          aa.push(this.wyxpqy)
          console.log("添加选聘", aa)
        }
        for (var j = 0; j < aa.length; j++) {
          this.ywData.jd_gr.push(aa[j])
        }

        this.ywData.jd_f = this.jsxmData;
        let zlist = this.zhlist
        for (let i = 0; zlist.length > i; i++) {
          console.log("楼房信息=====", this.ywData);
          let hlist = [];
          // zlist[i].xqyh = zlist[i].xq
          for (let j = 0; zlist[i].hlist.length > j; j++) {
            hlist.push(zlist[i].hlist[j])
          }
          zlist[i].hlist = hlist
        }
		for (let i = 0; this.zhlist.length > i; i++) {
			this.zhlist[i].jzhwzht = 2;
		}
        this.ywData.jd_f.zhlist = this.zhlist

		console.log("建筑物状态11=====", this.ywData.jd_f);
		for (let k = 0; this.ywData.jd_f.zhlist.length > k; k++) {
			console.log("建筑物状态=====", this.ywData);
			this.ywData.jd_f.zhlist[k].jzhwzht = 2;
		}
        console.log('保存业务数据==============', this.ywData)
        //保存抵押情况和资金监管
        //1.保存数据
        //2.保存 抵押情况
        //3.保存资金监管
        await this.$api.saveData(this.ywData).then(async res => {
          let httpArr = [];

          console.log("抵押情况节点=====",this.ywData.businessinfo.dyxxData);
		  httpArr.push(this.$http.post('/v2/business/ysxk/saveYsxkdyxx',{ywbh:this.ywbh,ysxkdyxx:this.ywData.businessinfo.dyxxData},{bitload:false}));
		  
		  console.log("资金监管节点=====",this.ywData.businessinfo.zjjgxxData);
		  httpArr.push( this.$http.post('/v2/business/ysxk/saveYsxkZjjgxx',{ywbh:this.ywbh,ysxkzjjgxx:this.ywData.businessinfo.zjjgxxData},{bitload:false}));
		  
		  console.log("保存数组=====",httpArr);
          if (httpArr.length > 0) {
            this.$http.all(httpArr).then(async resArr => {
              await this.$message.success('保存成功!');
              await this.query_detail(res)
            }).catch(async err => {
              await this.$loading.hide();
            })
          } else {
            await this.$message.success('保存成功!');
            await this.query_detail(res)
          }
        }).catch(async err => {
          await this.$loading.hide();
        });
        //this.baocunInfo(callback,1) 
      } else {
		  if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
		  		  this.Step = 3;
		  		  this.$message.error("请先维护交付日期信息!");
		  }else{
		  		  this.Step = 2;
		  		  this.$message.error("请先维护项目名称及项目相关信息!");
		  }
      }
    },
    //提交业务
    async savesubmitFn() {
      //保存业务
      await this.$loading.show();
      console.log(this.ywData)
      let aaa = JSON.parse(JSON.stringify(this.jdrDataz))
      let r = 0;
      console.log(aaa)
      console.log(this.jdrDataz)
      for (let i = 0; i < aaa[0].grxx.length; i++) {
        // aaa[0].grxx[i].grxh=null;
        // aaa[0].grxx[i].dwxh= null;
        if (aaa[0].grxx[i].grlb == '项目负责人') {
          r++;
        }
      }
      this.xmfzr.grxh = null;
      this.xmfzr.dwxh = null;
      this.xmfzr.grlb = '项目负责人'
      this.dlr.grxh = null;
      this.dlr.dwxh = null;
      this.dlr.grlb = '法定代理人'
      for (var o = 0; o < this.ywData.jd_gr.length; o++) {
        console.log(this.ywData.jd_gr[o])
        if (this.ywData.jd_gr[o].js && this.ywData.jd_gr[o].js == '出让方') {
          if (r == 0) {
            this.xmfzr.grqch ? this.ywData.jd_gr[o].grxx.push(this.xmfzr) : '';
      	  this.dlr.grqch ? this.ywData.jd_gr[o].grxx.push(this.dlr) : '';
            console.log("tianjia", this.ywData.jd_gr)
          } else {
            if (this.xmfzr.grqch == '') {
              this.xmfzr = {}
              this.ywData.jd_gr[o].grxx.pop()
              console.log("pop", this.ywData.jd_gr)
            } else {
              this.ywData.jd_gr[o].grxx[2] = this.xmfzr
              console.log("youcuanzai shuax ", this.ywData.jd_gr)
            }
      	  if (this.dlr.grqch == '') {
      	    this.dlr = {}
      	    this.ywData.jd_gr[o].grxx.pop()
      	    console.log("pop", this.ywData.jd_gr)
      	  } else {
      	    this.ywData.jd_gr[o].grxx[3] = this.dlr
      	    console.log("youcuanzai shuax ", this.ywData.jd_gr)
      	  }
          }
        }
      }


      aaa[0].dwxh = null
      let wy = 0;
      let xp = 0;
      let ba = 0;
      for (var i = 0; i < this.ywData.jd_gr.length; i++) {
        if (this.ywData.jd_gr[i].dwlb == '物管企业') {
          wy++
        } else if (this.ywData.jd_gr[i].dwlb == '业主委员会') {
          xp++
        } else if (this.ywData.jd_gr[i].dwlb == '住建/房管') {
          ba++
        }
      }
      let aa = []
      if (this.wyfwqy.dwqch && this.wyfwqy.dwqch != null && wy == 0) {
        this.wyfwqy.grlb = '物管企业'
        this.wyfwqy.dwlb = '物管企业'
        this.wyfwqy.zjlb = '统一社会信用代码'
        aa.push(this.wyfwqy)
        console.log("添加服务企业", aa)
      }
      if (this.wybabm.dwqch && this.wybabm.dwqch != null && ba == 0) {
        this.wybabm.grlb = '住建/房管'
        this.wybabm.dwlb = '住建/房管'
        this.wybabm.zjlb = '统一社会信用代码'
        aa.push(this.wybabm)
        console.log("添加备案部门", aa)
      }
      if (this.wyxpqy.dwqch && this.wyxpqy.dwqch != null && xp == 0) {
        this.wyxpqy.grlb = '业主委员会'
        this.wyxpqy.dwlb = '业主委员会'
        this.wyxpqy.zjlb = '统一社会信用代码'
        aa.push(this.wyxpqy)
        console.log("添加选聘", aa)
      }
      for (var j = 0; j < aa.length; j++) {
        this.ywData.jd_gr.push(aa[j])
      }
      this.ywData.jd_f = this.jsxmData;
      let zlist = this.zhlist
      for (let i = 0; zlist.length > i; i++) {
        console.log("楼房信息=====", this.ywData);
        let hlist = [];
        // zlist[i].xqyh = zlist[i].xq
        for (let j = 0; zlist[i].hlist.length > j; j++) {
          hlist.push(zlist[i].hlist[j])
        }
        zlist[i].hlist = hlist
      }
	  for (let i = 0; this.zhlist.length > i; i++) {
	  	this.zhlist[i].jzhwzht =  2 ;
	  }
      this.ywData.jd_f.zhlist = this.zhlist

		console.log("建筑物状态=====", this.ywData.jd_f);
		for (let k = 0; this.ywData.jd_f.zhlist.length > k; k++) {
			console.log("建筑物状态=====", this.ywData);
			this.ywData.jd_f.zhlist[k].jzhwzht = 2;
		}
      // this.ywData.jd_gr.shift()
      //保存抵押情况和资金监管
      //1.保存数据
      //2.保存 抵押情况
      //3.保存资金监管
      await this.$api.saveData(this.ywData).then(async res => {
        let httpArr = [];
        console.log("抵押情况节点=====",this.ywData.businessinfo.dyxxData);
        httpArr.push(this.$http.post('/v2/business/ysxk/saveYsxkdyxx',{ywbh:this.ywbh,ysxkdyxx:this.ywData.businessinfo.dyxxData},{bitload:false}));
        
		console.log("资金监管节点=====",this.ywData.businessinfo.zjjgxxData);
		httpArr.push( this.$http.post('/v2/business/ysxk/saveYsxkZjjgxx',{ywbh:this.ywbh,ysxkzjjgxx:this.ywData.businessinfo.zjjgxxData},{bitload:false}));
		
        /* if (this.$refs.zjjg && this.$refs.zjjg.saveYsxkzjjgHttp) {
          httpArr.push(this.$refs.zjjg.saveYsxkzjjgHttp())
        } */
        if (httpArr.length > 0) {
          this.$http.all(httpArr).then(async resArr => {
            this.tiTiaoData();
          }).catch(async err => {
            await this.$loading.hide();
          })
        } else {
          this.tiTiaoData();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
    },

    //查询详细参数
    async chaxunDetail(res1) {

      this.xzqhByBdcdyh(this.zhlist[0].hlist[0].hdjdydm);

      this.wyfwqy = {}
      this.wybabm = {}
      this.wyxpqy = {}
      for (var i = 0; i < res1.jd_gr.length; i++) {
        if (res1.jd_gr[i].grlb == '物管企业') {
          this.wyfwqy = res1.jd_gr[i]
        } else if (res1.jd_gr[i].grlb == '住建/房管') {
          this.wybabm = res1.jd_gr[i]
        } else if (res1.jd_gr[i].grlb == '业主委员会') {
          this.wyxpqy = res1.jd_gr[i]
        }

      }

      this.jsxmData = res1.jd_f;
      this.jdrDataz = []
      let s = res1.jd_gr[0]
      console.log(s)
      this.jdrDataz.push(res1.jd_gr[0])
      console.log(this.jdrDataz)
      for (let i = 0; s.grxx.length > i; i++) {
        if (s.grxx[i].grlb.indexOf('法定代表人') > -1) {
          this.fr = s.grxx[i]
        } else if (s.grxx[i].grlb.indexOf('项目负责人') > -1) {
          this.xmfzr = s.grxx[i]
        } else if (s.grxx[i].grlb.indexOf('出让方受托代理') > -1) {
          this.dlr = s.grxx[i]
        }
      }


    },

    async query_Detail(ywbh) {
      await this.$api.queryDetailData({ ywbh: ywbh }).then(async res1 => {
        console.log("query_Detail");
        this.chaxunDetail(res1);
        this.ywData = res1;
        this.$loading.hide();
      }).catch(async err => {
        console.log("err");
        await this.$loading.hide();
      });
    },
    //预览合同
    async goContractFn(ht) {
      await this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ht.lj) });
    },

    //根据ywbh获取合同
    async queryhtpageFn(callback) {
      let dqwqlb = '';
      if (this.ywdy.hddy.hdczqllb == '所有权抵押权') {
        dqwqlb = '所有权';
      } else {
        dqwqlb = this.ywdy.hddy.hdczqllb;
      }
      await this.$api.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb }).then(async res => {
        if (res.htwh) {
          this.htwh = res.htwh ? res.htwh : null;
        }
        if (res.htyl) {
          console.log('ht111', res.htyl)
          this.htyl = res.htyl ? res.htyl : null;
        }
        callback();
      }).catch(async err => {
        await this.$loading.hide();
      })
    },
    //提交
    async submitFn() {
      await document.activeElement.blur();
      if (this.ywdy.ywdy.llywmc.indexOf("注销") != -1) {
        if (this.$refs.form.validate()) {
          if (this.ywData.jd_ql.syq[0].sm) {
            await this.$loading.show();
            this.savesubmitFn();
          } else {
            this.Step = 0;
            this.$message.error("请填写注销原因!");
          }
        } else {
          await this.$bit.scrollToErr();
        }
      } else {
        if (this.$refs.form.validate()) {
          let xmxxBoolean = await this.validateXmxx();
          if (xmxxBoolean) {
            if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
              await this.$loading.show();
              //保存提交
              this.savesubmitFn();
            } else {
              if (this.checkbox) {
                await this.$loading.show();
                //保存提交
                this.savesubmitFn();
              } else {
                this.Step = 13;
                this.$message.error("请阅读预售行为承诺并勾选同意!");
              }
            }
          } else {
            if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('合浦') != -1) {
            		  this.Step = 3;
            		  this.$message.error("请先维护交付日期信息!");
            }else{
            		  this.Step = 2;
            		  this.$message.error("请先维护项目名称及项目相关信息!");
            }
          }
        } else {
          await this.$bit.scrollToErr();
        }
      }
    },
	//根据ywbh获取输出信息
	ywPdfPushTrigger() {
	  let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=14&id=1202&ywbh=${this.ywbh}&mustupload=true`
	  let pdfUrl2 = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=16&id=1900&ywbh=${this.ywbh}&mustupload=true`
	  http_no_response.post(pdfUrl)
	  http_no_response.post(pdfUrl2)
	},

    async tiTiaoData() {
      this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res4 => {
        await this.$loading.hide();
        await this.$message.success('提交成功!');
		if(this.versionType.indexOf('盐城') != -1){			await this.ywPdfPushTrigger();		}
        this.$bit.router.replace('/index');
      }).catch(err => { this.$loading.hide(); });
      //}

      /* if(window.baseConfig.versionType.indexOf("盐城") !== -1){
        await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh},{bitload:false}).then(async res1=>{
          await this.$http.post('/jgdzqz/tlbcdzqzflowid',{
            ywbh:this.ywbh,
            flowId:res1.flowId
          },{bitload:false}).then(async res2=>{
            //电子签章文件下载
            await this.$http.post('/jgdzqz/tldzqzxz',{
              ywbh:this.ywbh,
            },{bitload:false}).then(async res3=>{
              await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res4 => {
                await this.$loading.hide();
                await this.$message.success('提交成功!');
                this.$bit.router.replace('/index');
              }).catch(err=>{this.$loading.hide();});
            })
          })
        }) 
      }else{
        await this.$api.submitData({hdxh:this.ywxh,ywbh:this.ywbh,yijian:'同意'}).then(async res4 => {
          await this.$loading.hide();
          await this.$message.success('提交成功!');
          this.$bit.router.replace('/index');
        }).catch(err=>{this.$loading.hide();});
      } */
    },
    async uploadFile1(e,zxh,listData,zhdjdydm) {

      let file = Array.from(e.target.files);
      file.forEach((v) => {
        if (v.type.split("/")[1].indexOf('sheet') != -1 || v.type.split("/")[1].indexOf('excel') != -1) {
          let reader = new FileReader();
          reader.readAsDataURL(v);
          const that = this;
          reader.onload = async function () {
            that.valueUrl = this.result;
            let uploadUrl = "/saveHuNsdjByBatchImport";
			let paraObj={
				ywbh: that.ywbh,
			    fileName: v.name,
			    fileData: that.valueUrl.split(",")[1]
			}
            if (window.baseConfig.versionType.indexOf('北海') != -1 || window.baseConfig.versionType.indexOf('合浦') != -1) {
              uploadUrl = "/saveBHHuNsdjByBatchImport";
			  paraObj={
			  	  ywbh: that.ywbh,
			      fileName: v.name,
			      fileData: that.valueUrl.split(",")[1],
				  zxh:zxh,
				  zhdjdydm:zhdjdydm
			  }
            }
            await that.$http
              .post(uploadUrl, paraObj).then((res) => {
                console.log("res", res);
                console.log("this.listData", listData);
                let zlist = listData.jd_f.zhlist
                console.log('zlist', zlist);
                if (res.hList) {
                  for (let i = 0; zlist.length > i; i++) {
                    for (let j = 0; zlist[i].hlist.length > j; j++) {
                      for (let f = 0; res.hList.length > f; f++) {
                        if (window.baseConfig.versionType.indexOf('北海') != -1 || window.baseConfig.versionType.indexOf('合浦') != -1) {
                          if (zlist[i].hlist[j].fbm == res.hList[f].fbm) {
                            console.log("===4=====", 4);
                            zlist[i].hlist[j].nsdj = res.hList[f].nsdj;
                            zlist[i].hlist[j].zxsp = res.hList[f].zxsp;
                            zlist[i].hlist[j].zxdj = res.hList[f].zxdj;
                            zlist[i].hlist[j].mpjj = res.hList[f].mpbfnsdj;
                          }
                        } else {
                          if (zlist[i].hlist[j].hdjdydm == res.hList[f].hdjdydm) {
                            console.log("===5=====", 5);
                            zlist[i].hlist[j].nsdj = res.hList[f].nsdj;
                            zlist[i].hlist[j].zxsp = res.hList[f].zxsp;
                            zlist[i].hlist[j].zxdj = res.hList[f].zxdj;
                            zlist[i].hlist[j].mpjj = res.hList[f].mpbfnsdj;
                          }
                        }
                      }
                    }
                  }
                  that.$message.success('导入成功!');
				  e.target.value = "";
                }
              });
          };
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
    //上传最低限价表单
    async uploadFile_zjxj(e, listData) {
      let file = Array.from(e.target.files);
      file.forEach((v) => {
        if (v.type.split("/")[1].indexOf('sheet') != -1 || v.type.split("/")[1].indexOf('excel') != -1) {
          let reader = new FileReader();
          reader.readAsDataURL(v);
          const that = this;
          reader.onload = async function () {
            that.valueUrl = this.result;
            await that.$http
              .post("/saveHuZdxjByBatchImport", {
                ywbh: that.ywbh,
                fileName: v.name,
                fileData: that.valueUrl.split(",")[1]
              }).then((res) => {
                console.log("res", res);
                console.log("this.listData", listData);
                let zlist = listData.jd_f.zhlist
                if (res.hList) {
                  for (let i = 0; zlist.length > i; i++) {
                    for (let j = 0; zlist[i].hlist.length > j; j++) {
                      for (let f = 0; res.hList.length > f; f++) {
                        if (zlist[i].hlist[j].hdjdydm == res.hList[f].hdjdydm) {
                          console.log("===4=====", 4);
                          zlist[i].hlist[j].zdxj = res.hList[f].zdxj;
                        }
                      }
                    }
                  }
                  that.$message.success('最低限价导入成功,可点击房号查看!');
                }
              });
          };
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
    copy() {
      var copycode = document.getElementById("form_tone");
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
    },
    exportExcel(zxh) {
      console.log('zxh', zxh)
      this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1203_ywbh:${this.ywbh}_zxh:${zxh}`
      console.log('allurl', this.allurl)
      this.systemJudge();
    },
    //最低限价表单下载地址
    exportExcel_zdxj(zxh) {
      console.log('zxh', zxh)
      this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1260_ywbh:${this.ywbh}_zxh:${zxh}`
      this.systemJudge();
    },
    systemJudge() {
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
          window.location.href = this.allurl;
        }
        if (isIOS) {
          //这个是ios操作系统
          this.dialog_xiazai = true;//使用复制链接的方法
        }
      } else {
        //pc端------------
        window.open(this.allurl);
      }
    },
  }
};
</script>
<style lang="scss">
.page-apply-yuShou {
  .classbts {
    position: fixed;
    margin-left: auto;
    margin-right: auto;
    width: 100%;
    bottom: 0px;
  }
  overflow-y: scroll;
  margin-top: 30px;
  padding-bottom: 100px;
  background-color: white;
  font-size: 14px;
  .modules-content.pt-3 {
    margin-bottom: 20px;
  }
  .modules-content {
    width: 100%;
    margin-top: 4px;
    margin-bottom: 8px;
    position: relative;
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
  .step-tools {
    position: fixed;
    right: 10px;
    bottom: 150px;
    z-index: 4;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .tool {
      display: flex;
      justify-content: center;
      align-items: center;
      background-image: linear-gradient(to left, #ffc35e, #ffa15b, #fb8633);
      color: #fff;
      width: 50px;
      height: 50px;
      border-radius: 50px;
      overflow: hidden;
      opacity: 0.8;
      position: relative;
      cursor: pointer;
      margin-top: 1px;
    }
    .tool_none {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50px;
      height: 50px;
      border-radius: 50px;
      overflow: hidden;
      opacity: 0.8;
      position: relative;
      cursor: pointer;
      margin-top: 1px;
    }
    .tool:hover {
      background-image: linear-gradient(to left, #fb8633, #fb8633, #fb8633);
    }
    .tool > i {
      color: #fff;
      font-size: 22px;
    }
  }
  .info-box {
    width: 100%;
    .info-box-item {
      height: 172px;
      width: 100%;
      padding-left: 20px;
      box-sizing: border-box;
      .info-title {
        width: 100%;
        height: 24px;
        span {
          display: inline-block;
          width: 6px;

          height: 13px;
          background-color: #ffb25a;
          margin-right: 8px;
        }
      }
      .info-file {
        padding: 12px;
        margin: 0 40px;

        height: 126px;
        box-sizing: border-box;
        position: relative;
        .input {
          position: absolute;
          z-index: 10;
          left: 12px;
          top: 12px;
          width: 102px;
          height: 102px;
          background: none;
          cursor: pointer;
          input {
            display: none;
          }
          label {
            display: inline-block;
            width: 100%;
            height: 100%;
            cursor: pointer;
          }
        }
        .upload-file {
          width: 102px;
          height: 102px;
          border: 1px dashed #8a8a8a;
          padding-top: 0px;
          box-sizing: border-box;
          margin-top: 0px;
          border-radius: 10px;
          position: relative;
          img {
            width: 100px;
            height: 100px;
          }
          .file-title {
            position: absolute;
            bottom: -30px;
            left: 50%;
            height: 30px;
            text-align: center;
            font-size: 16px;
            line-height: 30px;
            width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            transform: translate(-50%, 0);
          }
          .delete-img {
            position: absolute;
            top: -15px;
            right: -15px;
            width: 30px;
            height: 30px;
            cursor: pointer;
          }
        }
      }
    }
  }
  .a-upload {
    width: 150px;
    padding: 4px 10px;
    height: 30px;
    line-height: 20px;
    position: relative;
    cursor: pointer;
    color: #888;
    background: rgb(241, 242, 243);
    border: 1px solid #ddd;
    border-radius: 4px;
    overflow: hidden;
    display: inline-block;
    text-align: center;
    *display: inline;
    *zoom: 1;
  }

  .a-upload input {
    position: absolute;
    font-size: 100px;
    right: 0;
    top: 0;
    opacity: 0;
    filter: alpha(opacity=0);
    cursor: pointer;
  }

  .a-upload:hover {
    color: #444;
    background: #eee;
    border-color: #ccc;
    text-decoration: none;
  }

  .step {
    position: fixed;
    right: 0px;
    top: 60px;
    z-index: 4;
    width: 100%;
    // height: 60px;
    background-color: #ffffff;
    // padding-top: 9px;
    // padding-left: 8px;
    .title1 {
      color: #545454;
      float: left;
      margin-right: 20px;
      margin-top: 5px;
    }
    .step_1 {
      float: left;
      width: 80px;
      margin-left: -40px;
    }
    .value {
      margin-left: auto;
      margin-right: auto;
      width: 30px;
      height: 30px;
      border-radius: 30px;
      border: solid 1px #bebebe;
      text-align: center;
      padding-top: 3px;
      color: #bebebe;
    }
    .valuePre {
      margin-left: auto;
      margin-right: auto;
      width: 30px;
      height: 30px;
      border-radius: 30px;
      text-align: center;
      padding-top: 1px;
      background-color: #ffa95b;
      font-size: 18px;
      color: #ffffff;
    }
    .title_1 {
      color: #ffa95b;
      text-align: center;
      margin-top: 4px;
    }
    .v-slide-group__prev {
      display: none !important;
    }
    .v-tab--active {
      background-color: #fff2e8 !important;
      color: #f6844a !important;
    }
  }
}
//楼盘表的-----
.aaa {
  color: #3b8347;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}

.col {
  padding: 13.5px;
}

#bbb {
  padding: 0;
  //   margin-top: 15.9px;
  margin-left: 10px;
  /*  */
  height: 50px;
}
.checkBox {
  display: inline;
}
.lpb-show-span {
  cursor: pointer;
  line-height: 33px;
  color: #f0ad4e;
  display: flex;
  justify-content: center;
  align-items: center;
}
//楼盘表的-----
</style>
