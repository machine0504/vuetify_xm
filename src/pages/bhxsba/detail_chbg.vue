<template>
    <div class="page-detail" ref="pageDetail" v-if="!isLoad" :style="{ width: versionType.indexOf('汉中') != -1 ? 'calc(100% - 256px)' : '100%', left: versionType.indexOf('汉中') != -1 ? '256px' : '0' }">
      <v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :prev-icon="undefined" :next-icon="undefined" ref="bitTabsRef">
        <!-- 业务 -->
        <template>
          <v-tab href="#tab_hd_0">
            <span>业务</span>
            <span class="bit-hidden">{{ initTabFn(`tab_hd_0`) }}</span>
          </v-tab>
          <v-tab-item :eager="false" :value="`tab_hd_0`" :key="`tab_hd_0`">
            <div class="modules-div">
              <v-form ref="form_hd_1" lazy-validation>
                <div class="modules-content">
                  <v-card outlined>
                    <v-card-text class="pa-1 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="llywmc" itemValue="ywdyxh"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh" :hint="ywbh ? '' : '保存后回显业务编号'"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="开发企业" v-model="ywData.kfqy.dwqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="证件类别" v-model="ywData.kfqy.zjlb"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="证件号码" v-model="ywData.kfqy.zjhm"></bit-input>
                        </v-col>
						<v-col v-if="ywdy.hddy.sjywmc.indexOf('注销') >= 0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
						  <bit-input
						    required
						    :disabled="ywdy.hddy.hdwzh != '首活动'"
						    auto-grow
						    label="注销原因"
						    v-model="ywData.hd.zxyy"
						    :rules="formRules.NOEmpty"
						  >
						  </bit-input>
						</v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </v-form>
            </div>
          </v-tab-item>
        </template>
        <!-- 楼栋 -->
        <template>
          <v-tab href="#tab_zh_0">
            <span>楼栋</span>
            <span class="bit-hidden">{{ initTabFn(`tab_zh_0`) }}</span>
          </v-tab>
          <v-tab-item :eager="false" :value="`tab_zh_0`" :key="`tab_zh_0`">
            <div style="display: flex;justify-content: space-between;align-items: flex-start;">
              <div class="l" style="flex: 1;margin-right: 5px;" v-if="ywData.zh.qf.length>0">
                <bit-title title="旧幢"></bit-title>
                <div class="modules-div">
                  <div class="modules-content">
                    <v-card outlined>
                      <v-card-text class="pa-1 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col  v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-select :items="xzqh" item-text="dickey" item-value="dicvalue" disabled auto-grow
                                label="区县" v-model="ywData.zh.qzh.qhxh"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="路/街/巷" v-model="ywData.zh.qzh.ljx"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="小区院号" v-model="ywData.zh.qzh.xqyh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="幢号" v-model="ywData.zh.qzh.lh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑物基本用途" v-model="ywData.zh.qzh.jzwjbyt"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="总层数" v-model="ywData.zh.qzh.zcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上层数" v-model="ywData.zh.qzh.dscs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下层数" v-model="ywData.zh.qzh.dxcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑面积" v-model="ywData.zh.qzh.jzmj"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上面积" v-model="ywData.zh.qzh.dsmj"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下面积" v-model="ywData.zh.qzh.dxmj"></bit-input>
                            </v-col>
                            <v-col v-if="isBeiHai"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input label="总套数" v-model='ywData.zh.qzh.zts' auto-grow disabled></bit-input>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-select label="是否有电梯" v-model="ywData.zh.qzh.sfydt" :items="$selectList.boolean" item-text="dickey"
                                item-value="dicvalue" disabled></bit-select>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="测绘单位全称" v-model="ywData.zh.qzh.chdwmc"></bit-input>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-date label="竣工日期" disabled v-model='ywData.zh.qzh.jgrq' :today="false"></bit-date>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-select label="建筑物状态" v-model="ywData.zh.qzh.jzhwzht" :items="$selectList.jzwzt" item-text="dickey" item-value="dicvalue" disabled></bit-select>
                            </v-col>
                        </v-row>
                        <div class="bit-title">
                          <bit-title title="国有土地使用权证"></bit-title>
                        </div>
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" disabled v-model="ywData.zh.qzh.tdsyzh" clearable auto-grow></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="土地批准用途" disabled :items="$selectList.tdyt" itemText="dickey" itemValue="dicvalue"
                            auto-grow v-model="ywData.zh.qzh.tdyt" clearable></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="土地使用权批准面积" auto-grow disabled v-model='ywData.zh.qzh.zdmj'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="权证类型" auto-grow disabled v-model='ywData.zh.qzh.qllx'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="土地使用权取得方式" auto-grow disabled v-model='ywData.zh.qzh.qdfs'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="发证日期" auto-grow disabled v-model='ywData.zh.qzh.fzrq'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-date label="使用权起始日期" disabled v-model='ywData.zh.qzh.qsrq' :today="false"></bit-date>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-date label="使用权终止日期" disabled v-model='ywData.zh.qzh.zzrq' :today="false"></bit-date>
                          </v-col>
                        </v-row>
                        <div class="bit-title" v-if="isBeiHai" >
                          <bit-title title="建设用地规划许可证"></bit-title>
                        </div>
                        <v-row v-if="isBeiHai" class="pa-0 ma-0">
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" auto-grow disabled v-model='ywData.zh.qzh.jsydghxkzh'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="用地面积" v-model='ywData.zh.qzh.ydmj' auto-grow disabled></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" v-model='ywData.zh.qzh.lbm' class="pa-0 px-2" cols="12" sm="12" md="6" lg="6"></v-col>
                        </v-row>
                        <div v-if="isBeiHai" class="bit-title">
                          <bit-title title="建设工程规划许可证"></bit-title>
                        </div>
                        <v-row v-if="isBeiHai" class="pa-0 ma-0">
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" auto-grow disabled v-model='ywData.zh.qzh.jsgcghxkzh'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="容积率" auto-grow disabled v-model='ywData.zh.qzh.rjl' suffix="%"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="规划编号" v-model='ywData.zh.qzh.lbm' auto-grow disabled ></bit-input>
                          </v-col>
                        </v-row>
                        <div v-if="isBeiHai" class="bit-title">
                          <bit-title title="建筑工程施工许可证"></bit-title>
                        </div>
                        <v-row v-if="isBeiHai" class="pa-0 ma-0">
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" auto-grow disabled v-model='ywData.zh.qzh.jzgcsgxkzh'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="建筑规模" v-model='ywData.zh.qzh.xmztz' auto-grow disabled></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                </div>
              </div>
              <div class="r" style="flex: 1;margin-left: 5px;" v-if="ywData.zh.xf.length>0">
                <bit-title title="新幢">
                  <template slot="btn">
                    <v-btn styl="margin-right:10px" @click="exportExcel" depressed small color="primary">
                      导出测绘文件
                    </v-btn>
                    <div v-if="ywdy.hddy.hdmc=='申请'" style="position: relative;z-index: 1;display: flex;justify-content: center;align-items: center;height: 36px;">
                      <input title="" type="file" @change="uploadFileExcel($event)" style="position: absolute;top: 0;left: 0;bottom: 0;right: 0;opacity: 0;z-index: 2;width: 100%;height: 100%;cursor: pointer; " accept=".xlsx,.xls" />
                      <span style="color:#1976d2;">重新匹配</span>
                      <v-icon style="width: 36px;font-size: 30px;color:#1976d2;">mdi-cloud-upload</v-icon>
                    </div>
                    <span style="font-size:12px;color:#f0ad4e">( 覆盖已有信息 )</span>
                  </template>
                </bit-title>
                <div class="modules-div">
                  <v-form ref="form_zh_0" lazy-validation>
                    <div class="modules-content">
                      <v-card outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                          <v-row class="pa-0 ma-0">
                            <v-col  v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-select :items="xzqh" item-text="dickey" item-value="dicvalue" disabled auto-grow
                                label="区县" v-model="ywData.zh.xzh.qhxh"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="路/街/巷" v-model="ywData.zh.xzh.ljx"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="小区院号" v-model="ywData.zh.xzh.xqyh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="幢号" v-model="ywData.zh.xzh.lh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑物基本用途" v-model="ywData.zh.xzh.jzwjbyt"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="总层数" v-model="ywData.zh.xzh.zcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上层数" v-model="ywData.zh.xzh.dscs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下层数" v-model="ywData.zh.xzh.dxcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑面积" v-model="ywData.zh.xzh.jzmj"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上面积" v-model="ywData.zh.xzh.dsmj"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下面积" v-model="ywData.zh.xzh.dxmj"></bit-input>
                            </v-col>
                            <v-col v-if="isBeiHai"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input label="总套数" v-model='ywData.zh.xzh.zts' auto-grow disabled></bit-input>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-select label="是否有电梯" v-model="ywData.zh.xzh.sfydt" :items="$selectList.boolean" item-text="dickey"
                                item-value="dicvalue" disabled></bit-select>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="测绘单位全称" v-model="ywData.zh.xzh.chdwmc"></bit-input>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-date label="竣工日期" disabled v-model='ywData.zh.xzh.jgrq' :today="false"></bit-date>
                            </v-col>
                            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-select label="建筑物状态" v-model="ywData.zh.xzh.jzhwzht" :items="$selectList.jzwzt" item-text="dickey" item-value="dicvalue" disabled></bit-select>
                            </v-col>
                          </v-row>
                          <div class="bit-title">
                          <bit-title title="国有土地使用权证"></bit-title>
                        </div>
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" disabled v-model="ywData.zh.xzh.tdsyzh" clearable auto-grow></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="土地批准用途" disabled :items="$selectList.tdyt" itemText="dickey" itemValue="dicvalue"
                            auto-grow v-model="ywData.zh.xzh.tdyt" clearable></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="土地使用权批准面积" auto-grow disabled v-model='ywData.zh.xzh.zdmj'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="权证类型" auto-grow disabled v-model='ywData.zh.xzh.qllx'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="土地使用权取得方式" auto-grow disabled v-model='ywData.zh.xzh.qdfs'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="发证日期" auto-grow disabled v-model='ywData.zh.xzh.fzrq'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-date label="使用权起始日期" disabled v-model='ywData.zh.xzh.qsrq' :today="false"></bit-date>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-date label="使用权终止日期" disabled v-model='ywData.zh.xzh.zzrq' :today="false"></bit-date>
                          </v-col>
                        </v-row>
                        <div class="bit-title" v-if="isBeiHai" >
                          <bit-title title="建设用地规划许可证"></bit-title>
                        </div>
                        <v-row v-if="isBeiHai" class="pa-0 ma-0">
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" auto-grow disabled v-model='ywData.zh.xzh.jsydghxkzh'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="用地面积" v-model='ywData.zh.xzh.ydmj' auto-grow disabled></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6"></v-col>
                        </v-row>
                        <div v-if="isBeiHai" class="bit-title">
                          <bit-title title="建设工程规划许可证"></bit-title>
                        </div>
                        <v-row v-if="isBeiHai" class="pa-0 ma-0">
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" auto-grow disabled v-model='ywData.zh.xzh.jsgcghxkzh'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="容积率" auto-grow disabled v-model='ywData.zh.xzh.rjl' suffix="%"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="规划编号" v-model='ywData.zh.xzh.lbm'  auto-grow disabled  ></bit-input>
                          </v-col>
                        </v-row>
                        <div v-if="isBeiHai" class="bit-title">
                          <bit-title title="建筑工程施工许可证"></bit-title>
                        </div>
                        <v-row v-if="isBeiHai" class="pa-0 ma-0">
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="证号" auto-grow disabled v-model='ywData.zh.xzh.jzgcsgxkzh'></bit-input>
                          </v-col>
                          <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                            <bit-input label="建筑规模" v-model='ywData.zh.xzh.xmztz' auto-grow disabled></bit-input>
                          </v-col>
                        </v-row>
                        </v-card-text>
                      </v-card>
                    </div>
                  </v-form>
                </div>
              </div>
              <!-- 未上传excel -->
              <div class="r" style="flex: 1;margin-left: 5px;" v-if="ywData.zh.xf.length<=0">
                <bit-title title="新幢"></bit-title>
                <v-btn styl="margin-right:10px" @click="exportExcel" depressed small color="primary">
                      导出测绘文件
                    </v-btn>
                <div class="modules-div" style="display: flex;justify-content: center;align-items: center;">
                  <div class="upload-file" style="position: relative;z-index: 1;display: flex;justify-content: center;align-items: center;flex-direction: column;width: 125px;height: 150px;margin-top: 80px;">
                    <input title="" type="file" @change="uploadFileExcel($event)" style="position: absolute;top: 0;left: 0;bottom: 0;right: 0;opacity: 0;z-index: 2;width: 100%;height: 100%;cursor: pointer; " accept=".xlsx,.xls" />
                    <v-icon style="width: 10px; margin-top: 1.5px;font-size: 120px;color:#1976d2;">mdi-cloud-upload</v-icon>
                    <span style="color:#1976d2;">点击上传excel</span>
                  </div>
                </div>
              </div>
            </div>
          </v-tab-item>
        </template>
        <!-- 房屋 -->
        <template>
          <v-tab v-if="ywData.zh.qf.length>0" href="#tab_f_0">
            <span>房屋</span>
            <span class="bit-hidden">{{ initTabFn(`tab_f_0`) }}</span>
          </v-tab>
          <v-tab-item :eager="false" :value="`tab_f_0`" :key="`tab_f_0`" style="width: 100%;height: 100%;">
            <template v-if="ywData.zh.xf.length<=0">
              <div style="display: flex;justify-content: center;align-items: center;width:100%;height:100%">
                <span>请先上传excel</span>
              </div>
            </template>
            <template v-if="ywData.zh.xf.length>0">
              <div class="f_div" ref="fdivRef">
                <div class="f_tool_div" style="width: 75%;margin: 0 auto;">
                  <div class="search_div" style="flex: 1;">
                    <bit-input class="search-input bit-search-input" v-model="keyword" auto-grow label="关键词" placeholder="请输入房号或坐落">
                      <template v-slot:bitappend>
                        <template>
                          <v-btn class="mb-1 ml-2 mt-1" color="primary">
                            <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                            搜索
                          </v-btn>
                        </template>
                      </template>
                    </bit-input>
                  </div>
                  <div class="choose_div" style="margin-left: 5%;padding-bottom: 4px;display:flex">
                    <bit-checkbox style="margin-bottom: 3px;" color="#108ee9" v-model="fShowModel" radio :nullAble="false" :items="[{ text: '全部', value: '全部' },{ text: '已匹配', value: '是',color:'#4caf50' },{ text: '未匹配', value: '否',color:'#fb8c00' }]"></bit-checkbox>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="printQzxdyb">
                      变更对应表
                    </v-btn>
                  </div>
                </div>
                <div class="f_list_div" style="height: calc(100% - 52px);">
                  <v-data-table class="bit-table-2 bit-table-qzx" ref="bitTable2Ref" :headers="headers" :items="ywData.zh.xf" height="100%" :mobile-breakpoint="959" item-key="uuid" hide-default-footer fixed-header :single-expand="singleExpand" :expanded.sync="expanded" :search="keyword" disable-pagination disable-sort>
                    <!-- 是否匹配 -->
                    <template v-slot:item.isMatched="{ item }">
                      <template v-if="item.isMatched==='是'"><span style="color:#4caf50;font-weight: 600;">是</span></template>
                      <template v-if="item.isMatched==='否'"><span style="color:#fb8c00;font-weight: 600;">否</span></template>
                    </template>
                    <!-- 操作 -->
                    <template v-slot:item.btns="{ item }">
                      <v-btn v-if="ywData.zh.qf.length>0" class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
                        详细
                        <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                      </v-btn>
                    </template>
                    <!-- 楼盘表 -->
                    <template v-slot:expanded-item="{ headers, item }">
                      <td :colspan="headers.length" class="py-3 px-3 pt-2">
                        <div class="f-div" :style="{'align-items':item.qf&&item.qf.length>0?'flex-start':'initial'}">
                          <div class="f-div-l">
                            <bit-title title="旧房:">
                              <template slot="btn" v-if="ywdy.hddy.hdmc=='申请'&&item.qf&&item.qf.length>0">
                                <v-btn style="margin: 5px 5px 0;" small color="warning" @click="matchedQFFn(item)">
                                  重新匹配
                                </v-btn>
                              </template>
                            </bit-title>
                            <div class="modules-div">
                              <template v-if="item.qf&&item.qf.length&&item.qf.length>0">
                                <div class="modules-content" v-for="(qf, index) in item.qf" :key="'qf_index' + index">
                                  <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                      <v-row class="pa-0 ma-0">
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="起始层" v-model="qf.qsc"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="终止层" v-model="qf.zhzhc"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="单元" v-model="qf.dy"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="房号" v-model="qf.fh"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                                          <bit-input disabled auto-grow label="房屋坐落" v-model="qf.zl"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="名义层" v-model="qf.mylc"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="建筑面积" v-model="qf.jzmj"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="套内面积" v-model="qf.tnjzmj"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="分摊面积" v-model="qf.ftjzmj"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="规划用途" v-model="qf.ghyt"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="房屋类型" v-model="qf.fwlx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="房屋性质" v-model="qf.fwxz"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="建筑结构" v-model="qf.jzjg"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="户型" v-model="qf.hx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="装修水平" v-model="qf.zxsp"></bit-input>
                                        </v-col>

                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="土地起始日期" v-model="qf.zxsp"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="土地终止日期" v-model="qf.zxsp"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="封闭阳台数" v-model="qf.zxsp"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="非封闭阳台数" v-model="qf.zxsp"></bit-input>
                                        </v-col> -->
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="朝向" v-model="qf.chx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="层高" v-model="qf.cg"></bit-input>
                                        </v-col>

                                       
                                       
                                      </v-row>
                                    </v-card-text>
                                  </v-card>
                                </div>
                              </template>
                              <template v-else>
                                <v-card outlined style="height: 100%;display: flex;justify-content: center;align-items: center;">
                                  <v-btn style="margin: 5px 5px 0;" large color="warning" @click="matchedQFFn(item)">
                                    点 击 匹 配
                                  </v-btn>
                                </v-card>
                              </template>
                            </div>
                          </div>
                          <div class="f-div-c">
                            <bit-title title="新房:"></bit-title>
                            <div class="modules-div">
                              <div class="modules-content">
                                <v-card outlined>
                                  <v-card-text class="pa-1 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="起始层" v-model="item.qsc"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="终止层" v-model="item.zhzhc"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="单元" v-model="item.dy"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="房号" v-model="item.fh"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                                          <bit-input disabled auto-grow label="房屋坐落" v-model="item.zl"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="名义层" v-model="item.mylc"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="建筑面积" v-model="item.jzmj"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="套内面积" v-model="item.tnjzmj"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="分摊面积" v-model="item.ftjzmj"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="规划用途" v-model="item.ghyt"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="房屋类型" v-model="item.fwlx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="房屋性质" v-model="item.fwxz"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="建筑结构" v-model="item.jzjg"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="户型" v-model="item.hx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="装修水平" v-model="item.zxsp"></bit-input>
                                        </v-col>

                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="土地起始日期" v-model="item.zxsp"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="土地终止日期" v-model="item.zxsp"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="封闭阳台数" v-model="item.zxsp"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="非封闭阳台数" v-model="item.zxsp"></bit-input>
                                        </v-col> -->
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="朝向" v-model="item.chx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                          <bit-input disabled auto-grow label="层高" v-model="item.cg"></bit-input>
                                        </v-col>
                                    </v-row>
                                  </v-card-text>
                                </v-card>
                              </div>
                            </div>
                          </div>
  
                        </div>
                      </td>
                    </template>
                    <!-- 未获取到或匹配到数据 -->
                    <template v-slot:no-data>
                      <bit-empty tip=""></bit-empty>
                    </template>
                    <template v-slot:no-results>
                      <bit-empty tip=""></bit-empty>
                    </template>
                  </v-data-table>
                </div>
              </div>
            </template>
          </v-tab-item>
        </template>
        <!-- 楼盘表 -->
        <template>
          <v-tab href="#tab_lpb_0">
            <span>楼盘表</span>
            <span class="bit-hidden">{{ initTabFn(`tab_lpb_0`) }}</span>
          </v-tab>
          <v-tab-item :eager="false" :value="`tab_lpb_0`" :key="`tab_lpb_0`" style="width: 100%;height: 100%;">
            <template v-if="!ywData.zh.xzh||!ywData.zh.xzh.lpb">
              <div style="display: flex;justify-content: center;align-items: center;width:100%;height:100%">
                <span>暂无数据</span>
              </div>
            </template>
            <template v-if="ywData.zh.xzh&&ywData.zh.xzh.lpb">
              <!-- 楼盘表 -->
              <lpb :hddy="ywdy.hddy" :jzhwzht="'3'" :zl="ywData.zh.xzh.zl" :data="showLpb" ref="lpb" viewOnly></lpb>
            </template>
          </v-tab-item>
        </template>
        <!-- 附件 -->
        <template>
          <v-tab href="#tab_fj_0">
            <span>附件</span>
            <span class="bit-hidden">{{ initTabFn(`tab_fj_0`) }}</span>
          </v-tab>
          <v-tab-item :eager="false" :value="`tab_fj_0`" :key="`tab_fj_0`">
            <div class="info-box-item" v-for="(scwj, index) in bgfj" :key="index + 'scwj'">
            <div class="info-title"><span></span>已上传新测绘数据</div>
            <div class="info-file">
              <div class="upload-file">
                <img src="../../assets/excel.jpg" alt @click="exportExclefILE(scwj.wjxh)" />
                <div class="file-title">{{ scwj.wjmc }}</div>
              </div>
            </div>
          </div>
            <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="(ywdy.hddy.xtmc == '一体化'&&ywdy.hddy.hdwzh == '首活动')||isXingTai"></up-load>
          </v-tab-item>
        </template>
      </v-tabs>
  
      <!-- 按钮 -->
      <btn ref="btn" :btnType="btnType" style="background-color: #fff;"></btn>
      <!-- dialog -->
      <!-- 期房数据 -->
      <v-dialog v-model="qfDialog.show" persistent max-width="80%" content-class="bit_info_dialog">
        <div class="bit_dialog_info_container" ref="containerRef">
          <div class="pop-title"></div>
          <div class="pop-tool">
            <div class="f_tool_div" style="width: 75%;margin: 0 auto;">
              <div class="search_div" style="flex: 1;">
                <bit-input class="search-input bit-search-input" v-model="fkeyword" auto-grow label="关键词" placeholder="请输入房号或坐落">
                  <template v-slot:bitappend>
                    <template>
                      <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                      </v-btn>
                    </template>
                  </template>
                </bit-input>
              </div>
            </div>
          </div>
          <div class="pop-table" style="height: calc(100% - 103px);">
            <v-data-table class="bit-table-2 bit-table-qzx" ref="bitTable2Ref" :headers="qfHeaders" :items="ywData.zh.qf" height="100%" :mobile-breakpoint="959" item-key="fbm" hide-default-footer fixed-header :single-expand="singleExpand" :expanded.sync="expanded1" :search="fkeyword" :show-select="true" :single-select="false" v-model="selected" disable-pagination disable-sort>
              <template v-slot:header.data-table-select></template>
              <!-- 操作 -->
              <template  v-slot:item.btns="{ item }">
                <v-btn  class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn1(item)">
                  详细
                  <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                </v-btn>
              </template>
              <!-- 详细 -->
              <template v-slot:expanded-item="{ headers, item }">
                <td :colspan="headers.length" class="py-3 px-3 pt-2">
                  <v-card outlined>
                    <v-card-text class="pa-1 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="房号" v-model="item.fh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="不动产单元号" v-model="item.hdjdydm"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="户型" v-model="item.hx"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="名义层" v-model="item.mylc"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="起始层" v-model="item.qsc"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="终止层" v-model="item.zhzhc"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="建筑面积" v-model="item.jzmj"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="套内面积" v-model="item.tnjzmj"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="规划用途" v-model="item.ghyt"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="建筑结构" v-model="item.jzjg"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                          <bit-input disabled auto-grow label="坐落" v-model="item.zl"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </td>
              </template>
              <!-- 未获取到或匹配到数据 -->
              <template v-slot:no-data>
                <bit-empty tip=""></bit-empty>
              </template>
              <template v-slot:no-results>
                <bit-empty tip=""></bit-empty>
              </template>
            </v-data-table>
          </div>
          <div class="pop-btn" style="display: flex;justify-content: center;align-items: center;padding: 5px 0 10px;">
            <v-btn color="error" style="margin: 0 10px;" @click="qfDialog.close()">关闭</v-btn>
            <v-btn color="primary" style="margin: 0 10px;" @click="qfDialog.ok()">确定</v-btn>
          </div>
        </div>
      </v-dialog>
    </div>
  </template>
  <script>
  import { formRules } from '@/common/validate-rules.js';
  import btn from '@/components/modules/btn';
  import lpb from '@/components/modules/lpb.vue';
  import upLoad from '@/components/uploads/zjdata';
  export default {
    inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
    components: { btn, upLoad, lpb },
    name: 'detail_chbg',
    data() {
      return {
        formRules,
        tab: 'tab_hd_0',
        tabArr: [],
        grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
        versionType: window.baseConfig.versionType,
        isLoad: true,
        isXingTai: window.baseConfig.versionType.indexOf("邢台") != -1,
        keyword: '',
        fkeyword: '',
        ywbh: '',
        ywxh: '',
        ywdy: null,
        ywData: {},
        btnType: {},
        zjlbData: [],
        listLoad: false,
        fShowModel: '全部',
        isFQR: '',
        headers: [
          { text: '房号', align: 'center', value: 'fh', width: '80px' },
          { text: '规划用途', align: 'center', value: 'ghyt', filterable: false },
          { text: '建筑面积(㎡)', align: 'center', value: 'jzmj', filterable: false },
          { text: '坐落', align: 'center', value: 'zl' },
          { text: '是否匹配', align: 'center', value: 'isMatched', filter: this.matchedFn },
          { text: '操作', align: 'center nowrap', value: 'btns', width: '80px' }
        ],
        qfHeaders: [
          { text: '房号', align: 'center', value: 'fh', width: '80px' },
          { text: '规划用途', align: 'center', value: 'ghyt', filterable: false },
          { text: '建筑面积(㎡)', align: 'center', value: 'jzmj', filterable: false },
          { text: '坐落', align: 'center', value: 'zl' },
          { text: '操作', align: 'center nowrap', value: 'btns', width: '180px' }
        ],
        expanded: [],
        expanded1: [],
        selected: [],
        singleExpand: true,
        xzqh:[],
        bgfj:[],
        isBeiHai: window.baseConfig.versionType.indexOf("北海") != -1,
        qfDialog: {
          show: false,
          item: {},
          close: () => {
            this.qfDialog.show = false;
          },
          ok: () => {
            this.qfDialog.item.isMatched = '是'
            if(this.selected.length == 0){
              this.qfDialog.item.isMatched = '否'
            }
            this.qfDialog.item.qf = this.selected;
            this.qfDialog.item.qffbm = [] 
            this.qfDialog.item.qf.forEach(qf=>{
              this.qfDialog.item.qffbm.push(qf.fbm)
            })
            this.switchExpandFn( this.qfDialog.item)
            this.switchExpandFn( this.qfDialog.item)
            this.qfDialog.show = false;
          }
        },
        showLpb:[]
      };
    },
    async mounted() {
      let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      let xaqhArr = JSON.parse(localStorage.getItem("allXZQH"));
          this.xzqh = [];
          xaqhArr.forEach((item) => {
            this.xzqh.push({
              dicvalue: item.dicvalue,
              dickey: item.dickey,
            });
            item.shiList.forEach((shi) => {
              this.xzqh.push({
                dicvalue: shi.dicvalue,
                dickey: shi.dickey,
              });
              shi.qxList.forEach((qx) => {
                this.xzqh.push(qx);
              });
            });
          });
      this.grInfo = grInfo;
      if (this.$route.query.ywxh && this.$route.query.ywbh) {
        this.ywxh = this.$route.query.ywxh;
        this.ywbh = this.$route.query.ywbh;
        this.initExcel()
        await this.init();
      } else {
        await this.$loading.hide();
        await this.$confirm('参数错误,缺少ywxh或ywbh!', [
          {
            text: '知道了'
          }
        ]);
      }
    },
    methods: {
      //初始化tab
      initTabFn(refTab) {
        if (this.tabArr.indexOf(refTab) == -1) {
          this.tabArr.push(refTab);
        }
        return '';
      },
      //初始化
      async init() {
        await this.$loading.show();
        this.hiddenLoadFn(true);
        this.isLoad = true;
        await this.getYwdyFn(async () => {
          await this.getDetailDataFn(async () => {
            await this.getZjlbFn(async () => {
              this.btnTypeFn();
            });
          });
        });
      },
      initExcel() {
        this.$http.post("/chcgba/ywsjwjhx", {ywbh: this.ywbh,wjlx:'xls'}).then((res) => {
          this.bgfj = res;
        });
      },
      exportExcel(){
        let fbm = []
        this.ywData.zh.qf.forEach(h=>{
            fbm.push({
              fbm:h.fbm
            })
        })
        this.$http.post('/v2/business/updateChbgData',{ywbh:this.ywData.hd.ssywbh,fbmList:fbm}).then(res=>{
          this.saveDataFile(res.excelDate,res.fileName)
          // let url =  window.location.href.split('/ii')[0]+'/images/'+res.data.fileName
          // console.log(url)
          // Window.open(url)
          
        })
      },
      exportExclefILE(wjx) {
        this.$http.get("/file/getExcel?wjxh=" + wjx).then((res) => {
          if (res.excelDate != null && res.excelDate != undefined) {
            this.saveDataFile(res.excelDate, res.fileName);
          } else {
            this.$message.error("导出文件失败");
          }
        });
      },
      saveDataFile(data, filename) {
        let byteString = atob(data); //base64 解码
        let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
        let intArray = new Uint8Array(arrayBuffer); //创建视图
        for (let i = 0; i < byteString.length; i++) {
          intArray[i] = byteString.charCodeAt(i);
        }
        let blob = new Blob([intArray], {
          type: "application/vnd.ms-excel;charset=utf-8;",
        });
        let objectUrl = URL.createObjectURL(blob);
        let aLink = document.createElement("a"); //新添加的  尝试
        let evt = document.createEvent("HTMLEvents");
        evt.initEvent("click", true, true);
        aLink.download = filename; //新添加的  尝试
        aLink.href = objectUrl;
        aLink.click();
        document.body.removeChild(aLink);
      },
      //根据ywxh获取ywdy
      async getYwdyFn(callback) {
        await this.$api
          .getYwdy({ ywmcxh: this.ywxh })
          .then(async res => {
            this.ywdy = res;
            if (this.ywdy.ywxl.length == 0) {
              this.ywdy.ywxl.push(this.ywdy.hddy);
            }
            if (callback) {
              callback();
            }
          })
          .catch(async err => {
            await this.$loading.hide();
          });
      },
      //获取业务详情
      getDetailDataFn(callback) {
        this.$http.post('/v2/business/queryChbgData', { ywbh: this.ywbh }, { bitload: false }).then(async res => {
          this.ywData = res;
          if (this.ywData.hd && this.ywData.hd.cjrdwmc == this.grInfo.dwinfo.dwqch && (this.ywData.hd.cjrxh == this.grInfo.grxh || (this.ywData.hd.cjrmc == this.grInfo.grqch && this.ywData.hd.cjrzjhm == this.grInfo.zjhm))) {
            this.isFQR = '是';
          }
          if(this.ywData.zh.qf.length>0){
            this.ywData.zh.qf.forEach(qf=>{
                qf.uuid = this.$bit.uuid();
            })
          }
          if(this.ywData.zh.xf.length>0){
            this.ywData.zh.xf.forEach(xf=>{
                xf.uuid = this.$bit.uuid();
                xf.isMatched = '否'
            })
            this.ywData.zh.xzh.lpb = this.$bit.housesGroupFn(this.ywData.zh.xf, this.ywdy.hddy);
          }
          if (this.ywData.zh.qf.length>0&&this.ywData.zh.xf.length>0) {
            this.ywData.zh.xf.forEach(xf=>{
                xf.qf = []
                this.ywData.zh.qf.forEach(qf=>{
                    if(xf.qffbm.indexOf(qf.fbm)>=0){
                        xf.isMatched = '是'
                        xf.qf.push(qf)
                    }
                })
            })
          }
          //添加所有房屋信息展示
          try {
            this.xzhlist = []
            let obh = {
                xmmc: this.ywData.zh.qzh.xmmc,
                xq: this.ywData.zh.qzh.xq,
                xqyh: this.ywData.zh.qzh.xqyh,
                lh: this.ywData.zh.qzh.lh,
                ywxh: this.ywxh,
                grqch: this.ywData.kfqy.dwqch,
                zhdjdydm: this.ywData.zh.qzh.xqyh + this.ywData.zh.qzh.lh ,
                zjhm:this.ywData.kfqy.zjhm,
                jzhwzht: this.ywData.zh.qzh.jzhwzht,
                llywmc:this.ywdy.hddy.llywmc
              }
              let queryLpb = await this.$http.post("/businesslpb/getlpb", { ...obh })
              this.ywData.zh.xf.forEach(h=>{
                queryLpb.lpb.forEach(f=>{
                  if (f.fbm == h.fbm) {
                      f.sfyx = '1'
                    }
                })
              })
              this.showLpb = this.$bit.housesGroupFn(queryLpb.lpb, this.ywdy.hddy);
          } catch (error) {
            
          }
       
          if (callback) {
            callback();
          }
        });
      },
      //按钮判断
      async btnTypeFn() {
        if (!this.ywData.zh.xzh && this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动' && this.isFQR == '是') {
          this.btnType = {
            tip: `请先上传excel!`,
            btns: [
              {
                str: `去上传`,
                fn: async () => {
                  if (this.tab != 'tab_zh_0') {
                    this.tab = 'tab_zh_0';
                  }
                }
              }
            ],
          }
        } else if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动' && this.isFQR == '是') {
          this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
              {
                str: `保存`,
                color: '#FF9652',
                fn: async () => {
                  if (this.formValidateFn()) {
                    //保存
                    await this.$loading.show();
                    await this.saveFn(this.ywData, async res => {
                      await this.$loading.hide();
                      await this.$message.success('保存成功!');
                    });
                  }
                }
              },
              {
                str: `提交管理部门审核`,
                color: '#FF9652',
                fn: async () => {
                  if(this.versionType.indexOf('北海')>=0){
                    
                    let obj = this.ValidateHouseInfO()
                    let str = obj.str
                    let submit = obj.submit
                    if(!submit&&this.ywData.zh.qf.length>0){
                      this.$confirm(str, [
                        {
                          text: '取消',
                          onPress: async () => {
                          }
                        },
                        {
                          text: '继续提交',
                          onPress: async () => {
                            this.submitfn()
                          }
                        }
                      ]);
                      return false
                    }else{
                      this.submitfn()
                    }
                  }else{
                    this.submitfn()
                  }
                }
              }
            ]
          };
        }
  
        this.isLoad = false;
        //动态设置高度
        let timer = setTimeout(() => {
          clearTimeout(timer);
          let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
          this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight + 60}px)`;
          this.loadOnceFn();
        }, 0);
        this.hiddenLoadFn(false);
        await this.$loading.hide();
      },
      ValidateHouseInfO(){
        let QFhouseinfo = []
        let qfArr= []
        let XFhouseinfo = []
        let submit = true
        let str = ''
        try {
          this.ywData.zh.xf.forEach(item=>{
            if(item.qffbm.length==0){
              submit = false
              XFhouseinfo.push(item)
            }else{
              item.qffbm.forEach(fbm=>{
                qfArr.push(fbm)
              })
            }
          })
  
          this.ywData.zh.qf.forEach(qf=>{
            if(qfArr.indexOf(qf.fbm)<0){
              submit = false
              QFhouseinfo.push(qf)
            }
          })
          if(!submit){
            if(XFhouseinfo.length>0){
              let xfstr = ''
              XFhouseinfo.forEach(item=>{
                if(xfstr == ''){
                  xfstr = xfstr +item.dy+item.fh
                }else{
                  xfstr = xfstr+','+item.dy+item.fh
                }
                
              })
              str =  `以下房屋未匹配:${xfstr}`
            }
            if(QFhouseinfo.length>0){
              let qfstr = ''
              QFhouseinfo.forEach(item=>{
                if(qfstr == ''){
                  qfstr = qfstr +item.dy+item.fh
                }else{
                  qfstr = qfstr+','+item.dy+item.fh
                }
                
              })
              str = str +  ` 以下房屋未匹配:${qfstr}`
            }
          }
         
          let returnObj = {submit:submit,str:str}
          return returnObj
        } catch (err) {
          console.log(err)
        }
      },
      //判断房屋是否匹配完成
      async submitfn(){
        if (this.formValidateFn()) {
                    //保存
          await this.$loading.show();
          await this.saveFn(this.ywData, async res => {
            //提交流程
            await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res => {
              await this.$loading.hide();
              await this.$confirm('提交成功!', [
                {
                  text: '知道了',
                  onPress: async () => {
                    await this.$bit.router.replace('/list_history');
                  }
                }
              ]);
            });
          });
        }
      },
      //保存saveData
      async saveFn(ywData, callback) {
        await this.$http
          .post('/v2/business/saveChbgData', ywData, { bitload: false })
          .then(async res => {
            if (callback) {
              callback(res);
            }
          })
          .catch(async err => {
            await this.$loading.hide();
          });
      },
      //是否可编辑
      canEditFn(zd) {
        if (this.ywdy.hddy.hdwzh == '首活动' && this.isFQR == '是') {
          return true;
        } else {
          return false;
        }
      },
      //获取资料上传列表
      async getZjlbFn(callback) {
        this.zjlbData = [];
        await this.$api
          .getZjList({ ywbh: `${this.ywbh}` })
          .then(async res => {
            this.zjlbData = res.total;
            if (callback) {
              callback();
            } else {
              await this.$loading.hide();
            }
          })
          .catch(async err => {
            await this.$loading.hide();
          });
      },
      async printQzxdyb() {
        let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1290&ywbh=${this.ywbh}`;
        const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl);
        this.$router.push(allUrl);
      },
      //上传excel
      uploadFileExcel(e) {
        let that = this;
        let file = Array.from(e.target.files)[0];
        e.target.value = '';
        if (file.name.toUpperCase().indexOf('.XLS') != -1 || file.type.indexOf('excel') != -1) {
          this.$loading.show();
          let fileType = '';
          let fileFirstName = file.name;
          this.fileFirstName = fileFirstName;
          if (file.type == 'application/vnd.ms-excel') {
            fileType = 'xls';
          } else {
            fileType = 'xlsx';
          }
          let reader = new FileReader();
          reader.readAsDataURL(file); // 解析成base64格式
          reader.onload = async function () {
            await that.$http.post('/file/excelUpload', {
              excelDate: this.result.split('base64,')[1],
              fileName: fileFirstName,
              suffix: fileType
            }).then(async res => {
              await that.analysisQzxExcelData(res.wjxh,()=>{
                that.$loading.show();
               
              });
            });
          };
        } else {
          this.$message.error('上传格式不正确.004WXT');
        }
      },
      //匹配
       analysisQzxExcelData(wjxh,callback) {
        this.$message.success('上传成功!正在匹配...请等待!');
        this.$http.post('/v2/business/analysisChbgExcelData',{ wjxh, ywbh: this.ywbh }).then(async res => {
          let data =  JSON.parse(JSON.stringify(this.ywData))
          data.jsxm = res.jsxm
          data.kfqy = res.kfqy
          data.zh.xf = res.zh.xf
          data.zh.xzh = res.zh.xzh
          
          data.zh.xf.forEach(xf=>{
            xf.qffbm  = []
            this.ywData.zh.qf.forEach(qf=>{
              console.log(qf.fbm)
              let qfstr = this.ywData.zh.qzh.xqyh + this.ywData.zh.qzh.lh + qf.dy + qf.fh
              let xfstr = data.zh.xzh.xqyh + data.zh.xzh.lh + xf.dy + xf.fh
                if(xfstr == qfstr){
                  xf.qffbm .push(qf.fbm)
                }
            })
          })

          this.$http.post('/v2/business/saveChbgData',{...data}).then(res=>{
            this.getDetailDataFn()
          })
    
        }).catch(async err => {
          await this.$loading.hide();
        })
    
      },
      //switchExpandFn
      async switchExpandFn(item) {
        await this.$loading.show();
        let index = this.expanded.findIndex(val => val.uuid === item.uuid);
        if (index != -1) {
          this.expanded.splice(index, index > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          if (this.singleExpand) {
            this.expanded = [];
          }
          this.expanded.push(item);
          await this.$loading.hide();
        }
      },
      //switchExpandFn
      async switchExpandFn1(item) {
        await this.$loading.show();
        let index = this.expanded1.findIndex(val => val.uuid === item.uuid);
        if (index != -1) {
          this.expanded1.splice(index, index > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          if (this.singleExpand) {
            this.expanded1 = [];
          }
          this.expanded1.push(item);
          await this.$loading.hide();
        }
      },
      //matchedFn
      matchedFn(value, search, item) {
        if (this.fShowModel == '全部') {
          return item;
        } else if (value == this.fShowModel) {
          return item;
        }
      },
      //匹配期房
      matchedQFFn(item) {
        console.log(item)
        this.fkeyword = '';
        this.selected = item.qf;
        this.qfDialog.item = item;
        this.qfDialog.show = true;
      },
      //验证
      formValidateFn(validate) {
        if (validate == void 0) {
          validate = false;
        }
        if (validate) {
          return validate;
        } else {
          let returnValidate = true;
          let falseTab = null;
          if (this.tabArr.length > 0) {
            this.tabArr.forEach(val => {
              if (this.$refs[val] && this.$refs[val].validate) {
                if (!this.$refs[val].validate()) {
                  falseTab = falseTab ? falseTab : val;
                  returnValidate = false;
                }
              }
              if (this.$refs[val] && this.$refs[val][0] && this.$refs[val][0].validate) {
                if (!this.$refs[val][0].validate()) {
                  falseTab = falseTab ? falseTab : val;
                  returnValidate = false;
                }
              }
            });
          }
          if (falseTab && !returnValidate && !validate) {
            this.tab = falseTab;
          }
          console.log('表单验证：', returnValidate);
          return returnValidate;
        }
      },
      //初始化先加载一次
      async loadOnceFn() {
        if (this.tabArr.length > 0) {
          await this.$loading.show();
          let count = 1;
          this.hiddenLoadFn(true);
          let timer = setInterval(async () => {
            await this.$loading.show();
            count++;
            this.tab = `${this.tabArr[count - 1]}`;
            if (count == this.tabArr.length) {
              this.tab = `${this.tabArr[0]}`;
            }
            if (count > this.tabArr.length + 2) {
              clearInterval(timer);
              this.hiddenLoadFn(false);
              await this.$loading.hide();
            }
          }, 150);
        } else {
          this.hiddenLoadFn(false);
        }
      }
    }
  };
  </script>
  <style lang="scss" scoped>
  .cs {
    color: red;
    background-color: red;
  }
  .page-detail {
    box-sizing: border-box;
    width: 100%;
    position: fixed;
    z-index: 4;
    top: 60px;
    left: 0;
  }
  .f_div {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
    .f_tool_div {
      width: 100%;
      position: relative;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
    .f_list_div {
      width: 100%;
      height: 100%;
      position: relative;
      overflow: hidden;
    }
  }
  .f-div {
    width: 100%;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: nowrap;
    .modules-div {
      height: calc(100% - 44px);
    }
    .modules-content {
      margin-bottom: 7px;
    }
    .f-div-l {
      position: relative;
      box-sizing: border-box;
      flex: 1;
      margin-right: 5px;
    }
    .f-div-c {
      position: relative;
      box-sizing: border-box;
      flex: 1;
    }
    .f-div-r {
      position: relative;
      box-sizing: border-box;
      flex: 1;
      margin-left: 5px;
    }
  }
  .add-btn {
    min-width: initial !important;
    padding: 0 !important;
    margin-right: 4px;
  }
  .tool-btn-div {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-bottom: -4px;
    padding: 2px 9px 0;
  }
  .del-btn {
    position: relative;
    min-width: initial !important;
    padding: 0 !important;
    margin-left: 5px;
  }
  .tool-btn {
    min-width: 50px;
    height: 34px !important;
    margin-left: 5px;
  }
  .info-box-item {
    height: 172px;
    width: 100%;
  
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
          left: -10px;
          height: 30px;
          text-align: left;
          font-size: 16px;
          line-height: 30px;
          width: 200px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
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
  
  </style>
  