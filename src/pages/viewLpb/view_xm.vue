<template>
  <div class="bit-page-container" v-if="!isLoad">
    <!-- 横向滚动区域 -->
    <div class="scroll-area" ref="scrollRef">
      <template v-if="pageSetData.scrollArea.show">
        <notice relative :text="pageSetData.scrollArea.text"></notice>
      </template>
    </div>
    <!-- 内容区域 -->
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 提示区域 -->
      <div class="tip-area" ref="tipRef">
        <div class="tip-div my-1" v-if="pageSetData.tipArea.show">
          <span>{{pageSetData.tipArea.text1}}</span>
          <span>{{pageSetData.tipArea.text2}}</span>
        </div>
      </div>
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r" v-if="pageSetData.searchArea.show">
            <!-- <template v-if="pageSetData.searchArea.keywordArr.length==1">
              <bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input  bit-search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label">
                <template v-slot:bitappend>
                  <template>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                      <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                      搜索
                    </v-btn>
                  </template>
                </template>
              </bit-input>
            
            </template> -->
            <template >
              <!-- 29240115将参数修改为dwqch -->
              <template v-for="(search,index) in pageSetData.searchArea.keywordArr">
                <template v-if="versionType.indexOf('北海')<0">
                  <bit-input v-if="search.type=='input'" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
                  <bit-select v-if="isShowSelect&&search.type=='select'&&versionType.indexOf('盐城')!=-1" class="search-select" noDefault :key="index" :label="search.label" :items="xzqhList" item-text="dickey" item-value="dickey" v-model="searchData[search.value]" :placeholder="search.placeholder?search.placeholder:'请选择'+search.label"></bit-select>
                </template>
              </template>
              <bit-autocomplete class="search-input" required  label="开发企业" v-model="searchData.dwqch" select :items="dwQuery" :text="companyInfo.dwqch" @change='autocompleteChange' item-text="dwqch" item-value="dwqch"  auto-grow></bit-autocomplete>
              <bit-autocomplete class="search-input" required  label="项目名称" v-model="searchData.xmmc" select :items="xmQuery" :text="xmInfo.xmmc"       @change='autoXmChange'       item-text="xmmc"  item-value="xmmc"   auto-grow></bit-autocomplete>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                搜索
              </v-btn>
            </template>
          </div>
        </div>
      </div>
      <!-- 切换区域 -->
      <div class="switch-area" ref="switchRef">
        <div class="switch-div" v-if="pageSetData.switchArea.show">
          <!-- <v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch> -->
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" item-key="uuid" hide-default-footer fixed-header single-expand :expanded.sync="expanded" disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <!-- 多选 -->
          <template v-slot:item.multipleSelect="{item}">
            <template v-if="multipleMode">
              <bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item}]"></bit-checkbox>
            </template>
          </template>
          <!-- 操作 -->
          <template v-slot:item.btns="{ item }">
            <!-- <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
						详情
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn> -->
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="detailFn(item)">
              详情
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="viewLdbFn(item)">
              楼栋表
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
          </template>
          <!-- 楼盘表 -->
          <template v-slot:expanded-item="{ headers, item }">
            <td :colspan="headers.length" class="py-3 px-3 pt-2">
              <lpb :jzhwzht="item.jzhwzht" :multipleChoice="false" :zl="item.zl" :hddy="ywdy.hddy" :data="item.lpb" :height="+resultRefH-150" :width="resultRefW-24" ref="lpb"></lpb>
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
      <!-- 按钮区域 -->
      <div class="btn-area" ref="btnRef">
        <div class="btn-tip" v-if="pageSetData.btnArea.show">
          <span>{{pageSetData.btnArea.tip}}</span>
        </div>
        <div class="btn-div" v-if="pageSetData.btnArea.show">
          <v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
            <v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
            {{btn.text}}
          </v-btn>
        </div>
      </div>
    </div>
    <!-- 弹出框 -->
    <v-dialog v-model="dialogShow" persistent scrollable max-width="80%" content-class="bit_info_dialog">
      <div class="bit_dialog_info_container" ref="containerRef">
        <div class="bit_dialog_info_tabs">
          <v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :grow="false" :prev-icon="undefined" :next-icon="undefined">

            <!-- 项目信息 -->
            <template>
              <v-tab :href="`#tab_xmxx`">
                <span>项目信息</span>
              </v-tab>
              <v-tab-item :value="`tab_xmxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(xmxx,index) in dialogData.xmxx">
                      <v-card outlined class="mt-2 mb-3" :key="'xmxx_index_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0" v-if="versionType.indexOf('北海')==-1">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="项目名称" v-model="xmxx.xmmc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建设项目编码" v-model="xmxx.jsxmbm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                              <bit-input disabled auto-grow label="项目座落" v-model="xmxx.xmzl"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="宣传推广名" v-model="xmxx.xmtgmc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="所在区县" v-model="xmxx.xzqhmc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="所在街道(乡镇)" v-model="xmxx.jd"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="板块(片区)" v-model="xmxx.pq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="项目开工时间" v-model="xmxx.kgrq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="计划建设周期" v-model="xmxx.jhjszq" suffix="年"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                        <v-card-text class="pa-1 pb-3 pt-0" v-else>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="项目名称" v-model="xmxx.xmmc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="项目座落" v-model="xmxx.xmzl"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 企业信息 -->
            <template>
              <v-tab :href="`#tab_kfqyxx`">
                <span>企业信息</span>
              </v-tab>
              <v-tab-item :value="`tab_kfqyxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(kfqyxx,index) in dialogData.kfqyxx">
                      <v-card outlined class="mt-2 mb-3" :key="'kfqyxx_index_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0" v-if="versionType.indexOf('北海')==-1">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="开发企业名称" v-model="kfqyxx.kfqymc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="统一社会信用代码" v-model="kfqyxx.tyshxydm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="成立日期" v-model="kfqyxx.clrq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="登记机关" v-model="kfqyxx.djjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="开发企业资质等级" v-model="kfqyxx.kfzzdj"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="资质证书编号" v-model="kfqyxx.zzzsbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="有效期" v-model="kfqyxx.yxq"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                        <v-card-text class="pa-1 pb-3 pt-0" v-else>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="行政区划" v-model="kfqyxx.xzqh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="单位类别" v-model="kfqyxx.dwlb"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="单位全称" v-model="kfqyxx.kfqymc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="证件类别" v-model="kfqyxx.zjlb"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="证件号码" v-model="kfqyxx.tyshxydm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="所属行业" v-model="kfqyxx.sshy"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证机关" v-model="kfqyxx.fzjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="资质证件全称" v-model="kfqyxx.zzzjqc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="资质证件号码" v-model="kfqyxx.zzzjhm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="资质生效日期" v-model="kfqyxx.zzsx1rq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="资质失效日期" v-model="kfqyxx.zzsx2rq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="法定代表人姓名" v-model="kfqyxx.fddbr_grqch"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="法定代表人证件号码" v-model="kfqyxx.fddbr_zjhm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="法定代表人联系电话" v-model="kfqyxx.fddbr_lxdh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="委托代理人姓名" v-model="kfqyxx.wtdlr_grqch"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="委托代理人证件号码" v-model="kfqyxx.wtdlr_zjhm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="委托代理人联系电话" v-model="kfqyxx.wtdlr_lxdh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="说明" v-model="kfqyxx.shm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="固定电话" v-model="kfqyxx.gddhhm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="街道办" v-model="kfqyxx.lxjdb"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="社区（街坊）" v-model="kfqyxx.sq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="详细地址" v-model="kfqyxx.lxxxdz"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="邮政编码" v-model="kfqyxx.yzbm"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 立项信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_lxxx`">
                <span>立项信息</span>
              </v-tab>
              <v-tab-item :value="`tab_lxxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(lxxx,index) in dialogData.lxxx">
                      <v-card outlined class="mt-2 mb-3" :key="'lxxx_index_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="项目概算" v-model="lxxx.xmgs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="资金渠道" v-model="lxxx.zjqd"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="项目立项批文编号" v-model="lxxx.pzlxwh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="批准机关" v-model="lxxx.pzjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="批准时间" v-model="lxxx.pzrq"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 土地信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_tdxx`">
                <span>土地信息</span>
              </v-tab>
              <v-tab-item :value="`tab_tdxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(tdxx,index) in dialogData.tdxx">
                      <v-card outlined class="mt-2 mb-3" :key="'tdxx_index_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="土地不动产权证编号" v-model="tdxx.tdbdcqzbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="土地不动产单元号" v-model="tdxx.tdbdcdyh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="土地取得方式" v-model="tdxx.tdqdfs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="用地面积" v-model="tdxx.ydmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="土地用途" v-model="tdxx.tdyt"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="四至范围" v-model="tdxx.szfw"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="土地出让合同号" v-model="tdxx.tdcrhth"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="出让地块规划设计条件编号" v-model="tdxx.crdkghsjtjbh"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 用地规划信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_ydghxx`">
                <span>用地规划信息</span>
              </v-tab>
              <v-tab-item :value="`tab_ydghxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(ydghxx,index) in dialogData.ydghxx">
                      <v-card outlined class="mt-2 mb-3" :key="'ydghxx_index_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建设用地规划证号" v-model="ydghxx.jsydghxkzh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证日期" v-model="ydghxx.fzrq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="土地污染治理情况" v-model="ydghxx.tdwrzlqk"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 地块经济技术指标 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_dkjjjszb`">
                <span>地块经济技术指标</span>
              </v-tab>
              <v-tab-item :value="`tab_dkjjjszb`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(dkjjjszb,index) in dialogData.dkjjjszb">
                      <v-card outlined class="mt-2 mb-3" :key="'dkjjjszb_index_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="总建筑面积" v-model="dkjjjszb.zjzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地上面积" v-model="dkjjjszb.qzdsjzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地下面积(不含人防)" v-model="dkjjjszb.qzdxjzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中人防面积" v-model="dkjjjszb.qzrfjzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="住宅面积" v-model="dkjjjszb.zzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="商业面积" v-model="dkjjjszb.symj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="办公面积" v-model="dkjjjszb.bgmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="物业管理用房面积" v-model="dkjjjszb.wyglyfmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="业主活动用房面积" v-model="dkjjjszb.zyzhdyfmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="养老用房面积" v-model="dkjjjszb.ylyfmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="社区管理用房面积" v-model="dkjjjszb.sqglyfmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="机动车位总数" v-model="dkjjjszb.jdcwzs" suffix="个"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地上机动车位数" v-model="dkjjjszb.qzdsjdcws" suffix="个"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地下机动车位数" v-model="dkjjjszb.qzdxjdcws" suffix="个"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="非机动车停车数" v-model="dkjjjszb.fjdctcs" suffix="个"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="规划户数" v-model="dkjjjszb.ghhs" suffix="户"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="规划幢数" v-model="dkjjjszb.ghzs" suffix="幢"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="容积率" v-model="dkjjjszb.rjl" suffix="%"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="绿地率" v-model="dkjjjszb.ldl" suffix="%"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="装配式建筑比例" v-model="dkjjjszb.zpsjzml" suffix="%"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

          </v-tabs>
        </div>
        <div class="bit_dialog_info_btn">
          <v-btn color="primary" style="margin: 0 10px;" @click="dialogCloseFn">知道了</v-btn>
        </div>
      </div>
    </v-dialog>
  </div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
  name: 'view_xm',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { notice, lpb },
  data() {
    return {
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      xzqhList: JSON.parse(localStorage.getItem('allXZQH')).filter(item => item.dickey == "江苏省")[0].shiList.filter(item => item.dickey == "盐城市")[0].qxList,
      isLoad: true,
      urlObj: {},
      searchData: {},
      pageSetData: {},
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      resultRefH: 0,
      resultRefW: 0,
      multipleMode: false,
      listLoad: false,
      headers: [],
      listData: [],
      listSelectArr: [],
      ywdy: {},
      ywxh: '',
      expanded: [],
      singleExpand: true,
      tab: 'tab_xmxx',
      dialogShow: false,
      dialogData: {
        xmxx: [{}],
        kfqyxx: [{}],
        lxxx: [{}],
        tdxx: [{}],
        ydghxx: [{}],
        dkjjjszb: [{}],
      },
      addressData: {
        sheng: {
          text: '',
          value: ''
        },
        shi: {
          text: '',
          value: ''
        },
        qx: {
          text: '',
          value: ''
        }
      },
      isShowSelect: true,
      autocompleteList:[],
      companyInfo:{},

      xmInfo:{},
      autoXmList:[]

    };
  },
  async mounted() {
    this.urlObj = this.$route.query;
    if (!this.urlObj.ywxh) {
      this.urlObj.ywxh = 18125
    }
    if (this.grInfo) {
      if (this.grInfo.dwinfo.dwlb.indexOf('住建/房管') != -1 || this.grInfo.dwinfo.dwlb.indexOf('审批') != -1) {
        
        this.xzqhList.forEach(item => {
          if(this.grInfo.dwinfo.dwqch.indexOf('盐南')!=-1){
            if(item.dickey == '盐南新区'){
              this.searchData.xzqhmc = item.dickey
              this.isShowSelect = false
            }
          }else{
            if (this.grInfo.dwinfo.dwqch.indexOf(item.dickey) != -1) {
              this.searchData.xzqhmc = item.dickey
              this.isShowSelect = false
            }
          }
         
          
        })
      }
    }
    console.log(this.urlObj);
    await this.init()
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        await this.$loading.show()
        this.listLoad = true;
        this.tablePageData.currPageNo++;
        await this.getListDataFn();
      }
    },
    //初始化
    async init() {
      await this.$loading.show();
      this.isLoad = true;
      this.listLoad = true;
      if (this.grInfo) {
        if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
          this.searchData.grqch = this.grInfo.grqch;
          this.searchData.zjhm = this.grInfo.zjhm;
          this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
        } else if (this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1 || this.grInfo.dwinfo.dwlb.indexOf('行政审批') != -1) {
          this.searchData.grqch = '';
          this.searchData.dwqch = '';
          this.searchData.zjhm = '';
          this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
        } else {
          this.searchData.grqch = this.grInfo.dwinfo.dwqch;
          this.searchData.dwqch = this.grInfo.dwinfo.dwqch;
          this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
          this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
        }
      }
      let size = Math.ceil(window.innerHeight / 50) + 2;
      console.log('pagesize', size);
      this.tablePageData.pageSize = size > 5 ? size : 5;
      await this.headersFn();
      await this.pageSetAreaShowFn();
      await this.getYwdyFn(async () => {
        await this.getListDataFn();
        let timer = setTimeout(() => {
          clearTimeout(timer);
          this.pageSetAreaHeightFn();
          this.$loading.hide();
        }, 0)
      })
    },
    //页面区域显示设置
    pageSetAreaShowFn() {
      this.pageSetData = {
        scrollArea: {
          show: false,
          text: ''
        },
        tipArea: {
          show: false,
          text1: '',
          text2: '',
        },
        searchArea: {
          show: true,
          keywordArr: [
            {
              label: '区县名称',
              value: 'xzqhmc',
              type: 'select'
            }
          ]
        },
        switchArea: {
          show: false
        },
        btnArea: {
          show: false
        }
      }
    },
    //页面区域高度设置
    pageSetAreaHeightFn() {
      let scrollRefH = this.$refs.scrollRef ? this.$refs.scrollRef.offsetHeight : 0,
        tipRefH = this.$refs.tipRef ? this.$refs.tipRef.offsetHeight : 0,
        searchRefH = this.$refs.searchRef ? this.$refs.searchRef.offsetHeight : 0,
        switchRefH = this.$refs.switchRef ? this.$refs.switchRef.offsetHeight : 0,
        btnRef = this.$refs.btnRef ? this.$refs.btnRef.offsetHeight : 0;
      this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
      this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH + tipRefH + searchRefH + switchRefH + btnRef}px)`;
      this.resultRefH = this.$refs.resultRef.offsetHeight;
      this.resultRefW = this.$refs.resultRef.offsetWidth;
      if (this.$bit.deviceType === 'PC') {
        try {
          this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
        } catch (e) {
          //TODO handle the exception
        }
      } else {
        try {
          this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
        } catch (e) {
          //TODO handle the exception
        }
      }

    },
    //列表头部
    headersFn() {
      this.headers = [
        { text: '项目名称', align: 'center', value: 'xmmc', width: '30%' },
        { text: '项目坐落', align: 'center', value: 'xmzl' },
        { text: '开发企业', align: 'center', value: 'kfqy' },
        { text: '操作', align: 'center nowrap', value: 'btns' }
      ];
    },
    //switchExpandFn
    async switchExpandFn(item) {
      let index = this.expanded.findIndex(val => val.uuid === item.uuid);
      if (item.hList && item.hList.length > 0) {
        if (!item.lpb) {
          item.lpb = this.$bit.housesGroupFn(item.hList);
        }
        if (index != -1) {
          this.expanded.splice(index, index > -1 ? 1 : 0);
        } else {
          if (this.singleExpand) {
            this.expanded = [];
            setTimeout(() => {
              this.expanded.push(item)
            }, 0)
          } else {
            setTimeout(() => {
              this.expanded.push(item)
            }, 0)
          }
        }
        await this.$loading.hide();
      } else {
        await this.$confirm('该幢下还未建户信息,请先建户!', [{ text: '知道了' }])
      }
      console.log(item)
    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await this.getListDataFn();
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      if (callback) {
        callback();
      }
    },
    //获取列表数据
    async getListDataFn(btnFn) {
      let url = '';
      let getListData = {};
      url = '/businesslpb/getXmlbFromAdi';
      // if(this.searchData.grqch == ''||this.searchData.grqch == null||this.searchData.grqch == undefined){
      //   if(this.searchData.dwqch != ''&&this.searchData.dwqch != null&&this.searchData.dwqch != undefined){
      //     this.searchData.grqch = this.searchData.dwqch
      //   }
      // }
      getListData = { ...this.tablePageData, ...this.urlObj, ...this.searchData }
      await this.$http.post(url, getListData, { bitload: false }).then(async res => {
        if (this.tablePageData.currPageNo == 1) {
          this.listData = res.filter(val => { val.uuid = this.$bit.uuid(); return val });
        } else {
          this.listData = [...this.listData, ...res.filter(val => { val.uuid = this.$bit.uuid(); return val })];
        }
        this.listLoad = false;
        this.isLoad = false;
        console.log(51, this.listData)
        await this.$loading.hide();
      })
    },
    //楼栋表
    async viewLdbFn(item) {
      this.$bit.router.push('view_lpb', { ...this.urlObj, ...item }, true)
    },
    //详情
    async detailFn(item) {
      //获取项目信息
      await this.$loading.show();
      await this.$http.post('/businesslpb/getlpbxmxx', { xmmc: item.xmmc }, { bitload: false }).then(async res => {
        this.tab = 'tab_xmxx';
        this.dialogShow = true;
        this.dialogData.xmxx = (res.xmxx && res.xmxx.length > 0) ? res.xmxx : [{}];
        this.dialogData.kfqyxx = (res.kfqyxx && res.kfqyxx.length > 0) ? res.kfqyxx : [{}];
        this.dialogData.lxxx = (res.lxxx && res.lxxx.length > 0) ? res.lxxx : [{}];
        this.dialogData.tdxx = (res.tdxx && res.tdxx.length > 0) ? res.tdxx : [{}];
        this.dialogData.ydghxx = (res.ydghxx && res.ydghxx.length > 0) ? res.ydghxx : [{}];
        this.dialogData.dkjjjszb = (res.dkjjjszb && res.dkjjjszb.length > 0) ? res.dkjjjszb : [{}];
        await this.$loading.hide();
      })
    },
    //关闭dialog
    dialogCloseFn() {
      this.dialogShow = false;
    },
    dwQuery(v) {
			this.autocompleteList = this.$http.post("/organization/query", {dwqch: v})
      return  this.autocompleteList
		},
    async xmQuery(v){
      let data =  await this.$http.post("/query/business/queryXmmc ", {xmmc: v,dwqch:this.searchData.dwqch})
      this.autoXmList = data.dataList
      return this.autoXmList
    },
    autocompleteChange(e){
      this.autocompleteList.then(res=>{
          res.forEach(item=>{
              if(item.dwxh == e) {
                  this.companyInfo = item
              }
          })
      })
    },
    autoXmChange(e){
      this.autoXmList.then(res=>{
            res.forEach(item=>{
                if(item.dwxh == e) {
                    this.xmInfo = item
                }
            })
        })
    },
    

  }
};
</script>

<style lang="scss" scoped>
.bit-page-container {
  position: fixed;
  top: 60px;
  padding: 0 !important;
  height: calc(100% - 60px) !important;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  z-index: 1;
}
.content-area {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  overflow: hidden;
}
.tip-area {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  .tip-div {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    span {
      text-align: center;
    }
  }
}
.search-area {
  width: 100%;
}
.switch-area {
  width: 100%;
  .switch-div {
    display: flex;
    justify-content: flex-end;
  }
}
.result-area {
  width: 100%;
  flex: 1;
  box-sizing: border-box;
}
.btn-area {
  width: 100%;
  .btn-tip {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    color: #f0ad4e;
    span {
      margin-top: 3px;
    }
  }
  .btn-div {
    display: flex;
    justify-content: center;
    align-items: center;
    .font-size-16 {
      font-size: 16px;
    }
  }
}
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    margin-top: 6px;
    .r {
      width: 80%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
      .search-select {
        flex: 1;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    margin-top: 6px;
    .r {
      text-align: right;
    }
  }
}
</style>
