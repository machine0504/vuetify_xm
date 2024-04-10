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
            <bit-input class="search-input  bit-search-input" disabled label="项目名称" :value="xmmc"></bit-input>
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
						</template>	
						<template v-if="pageSetData.searchArea.keywordArr.length>1">
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template> -->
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
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" item-key="uuid" hide-default-footer fixed-header :single-expand="singleExpand" :expanded.sync="expanded" disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <!-- 多选 -->
          <template v-slot:item.multipleSelect="{item}">
            <template v-if="multipleMode">
              <bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item}]"></bit-checkbox>
            </template>
          </template>
          <!-- 建筑物状态 -->
          <template v-slot:item.jzhwzht="{ item }">
            <div><span v-if="item.jzhwzht == '2'">期房</span><span v-if="item.jzhwzht == '3'">现房</span></div>
          </template>
          <!-- 操作 -->
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="detailFn(item)">
              详情
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
              楼盘表
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
          </template>
          <!-- 楼盘表 -->
          <template v-slot:expanded-item="{ headers, item }">
            <td :colspan="headers.length" class="py-3 px-3 pt-2">
              <lpb  :jzhwzht="item.jzhwzht" :multipleChoice="false" :zl="item.zl" :hddy="ywdy.hddy" :data="item.lpb" :height="+resultRefH-150" :width="resultRefW-24" ref="lpb"></lpb>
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

            <!-- 幢信息 -->
            <template v-if="versionType.indexOf('北海')!=-1">
              <v-tab :href="`#tab_ldxx`">
                <span>幢信息</span>
              </v-tab>
              <v-tab-item :value="`tab_ldxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template>
                      <v-card outlined class="mt-2 mb-3">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="区县" v-model="dialogData.ldxx[0].qx"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="路街巷" v-model="dialogData.ldxx[0].ljx"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="小区/院号" v-model="dialogData.ldxx[0].xqyh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="幢名称" v-model="dialogData.ldxx[0].lh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="宗地代码" v-model="dialogData.ldxx[0].zddm"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑物基本用途" v-model="dialogData.ldxx[0].jzwjbyt"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="总层数" v-model="dialogData.ldxx[0].zcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上层数" v-model="dialogData.ldxx[0].dscs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下层数" v-model="dialogData.ldxx[0].dxcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑面积" v-model="dialogData.ldxx[0].jzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上面积" v-model="dialogData.ldxx[0].dsmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下面积" v-model="dialogData.ldxx[0].dxmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="总套数" v-model="dialogData.ldxx[0].zts"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑结构" v-model="dialogData.ldxx[0].jzjg1"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="是否有电梯" :value="dialogData.ldxx[0].sfydt==0?'否':'是'"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-date label="竣工日期" disabled v-model='dialogData.ldxx[0].jgrq' :today="false"></bit-date>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-select label="建筑物状态" v-model="dialogData.ldxx[0].jzhwzht" item-text="dicvalue" item-value="dickey" :items="$selectList.jzwzt" disabled></bit-select>
                            </v-col>
                          </v-row>
                          <div class="bit-title">
                            <bit-title title="国有土地使用权证"></bit-title>
                          </div>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="证号" disabled v-model="dialogData.zdxx[0].tdsyzh" clearable auto-grow></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="土地批准用途" disabled :items="$selectList.tdyt" itemText="dickey" itemValue="dicvalue" v-model="dialogData.zdxx[0].tdyt" clearable></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="土地使用权批准面积" auto-grow disabled v-model='dialogData.zdxx[0].zdmj'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="权证类型" auto-grow disabled v-model='dialogData.zdxx[0].qllx'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="土地使用权取得方式" auto-grow disabled v-model='dialogData.zdxx[0].qdfs'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-date label="发证日期" disabled v-model='dialogData.zdxx[0].fzrq' :today="false"></bit-date>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-date label="使用权起始日期" disabled v-model='dialogData.zdxx[0].qsrq' :today="false"></bit-date>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-date label="使用权终止日期" disabled v-model='dialogData.zdxx[0].zzrq' :today="false"></bit-date>
                            </v-col>
                          </v-row>
                          <div class="bit-title">
                            <bit-title title="建设用地规划许可证"></bit-title>
                          </div>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="证号" auto-grow disabled v-model='dialogData.jsydghxkz[0].jsydghxkzh'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="用地面积" v-model='dialogData.jsydghxkz[0].zdmj' auto-grow disabled></bit-input>
                            </v-col>
                          </v-row>
                          <div class="bit-title">
                            <bit-title title="建设工程规划许可证"></bit-title>
                          </div>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="证号" auto-grow disabled v-model='dialogData.ghxx[0].jsgcghxkzbh'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="建筑面积" auto-grow disabled v-model='dialogData.ghxx[0].ghjzmj'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="规划编号" auto-grow disabled></bit-input>
                            </v-col>
                          </v-row>
                          <div class="bit-title">
                            <bit-title title="建筑工程施工许可证"></bit-title>
                          </div>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="证号" auto-grow disabled v-model='dialogData.jsxx[0].jsgcsgxkzh'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="建筑规模" v-model='dialogData.jsxx[0].jzgm' auto-grow disabled></bit-input>
                            </v-col>
                          </v-row>
                          <div class="bit-title">
                            <bit-title title="测绘单位"></bit-title>
                          </div>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="单位全称" auto-grow disabled v-model='dialogData.mjychxx[0].chdw'></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 规划信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_ghxx`">
                <span>规划信息</span>
              </v-tab>
              <v-tab-item :value="`tab_ghxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(ghxx,index) in dialogData.ghxx">
                      <v-card outlined class="mt-2 mb-3" :key="'ghxx_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="楼栋号" v-model="ghxx.ldmc"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="楼栋不动产单元号" v-model="ghxx.ldbdcdyh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建设工程规划许可证编号" v-model="ghxx.jsgcghxkzbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证日期" v-model="ghxx.fzrq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证机关" v-model="ghxx.fzjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="使用性质" v-model="ghxx.syxz"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="规划建筑面积" v-model="ghxx.ghjzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地上面积" v-model="ghxx.qzdsmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地下面积" v-model="ghxx.qzdxmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="总层数" v-model="ghxx.zcs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地上层数" v-model="ghxx.dscs"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="地下层数" v-model="ghxx.dxlc"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 建设信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_jsxx`">
                <span>建设信息</span>
              </v-tab>
              <v-tab-item :value="`tab_jsxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(jsxx,index) in dialogData.jsxx">
                      <v-card outlined class="mt-2 mb-3" :key="'jsxx_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="建筑工程施工许可证编号" v-model="jsxx.jsgcghxkzbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证日期" v-model="jsxx.fzrq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证机关" v-model="jsxx.fzjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="勘查单位" v-model="jsxx.kcdw"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="设计单位" v-model="jsxx.sjdw"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="施工单位" v-model="jsxx.sgdw"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="监理单位" v-model="jsxx.jldw"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="绿色星级标准" v-model="jsxx.lsxjbz"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="节能水平" v-model="jsxx.jnsp" suffix="%"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="单体预制装配率" v-model="jsxx.dtyzzpl" suffix="%"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="白蚁预防公共服务受理单编号" v-model="jsxx.byyfggfwslbh"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 面积预测绘信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_mjychxx`">
                <span>面积预测绘信息</span>
              </v-tab>
              <v-tab-item :value="`tab_mjychxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(mjychxx,index) in dialogData.mjychxx">
                      <v-card outlined class="mt-2 mb-3" :key="'mjychxx_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="不动产预测测量报告编号" v-model="mjychxx.bdcycclbgbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="报告日期" v-model="mjychxx.bgrq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="测绘单位" v-model="mjychxx.chdw"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="面积测算总建筑面积" v-model="mjychxx.mjyszjzmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地上楼层面积" v-model="mjychxx.qzdslcmj" suffix="平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="其中地下楼层面积" v-model="mjychxx.qzdxlcmj" suffix="平方米"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 价格备案信息 -->
            <template v-if="versionType.indexOf('北海')==-1">
              <v-tab :href="`#tab_jgbaxx`">
                <span>价格备案信息</span>
              </v-tab>
              <v-tab-item :value="`tab_jgbaxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(jgbaxx,index) in dialogData.jgbaxx">
                      <v-card outlined class="mt-2 mb-3" :key="'jgbaxx_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="销售价格备案申报表编号" v-model="jgbaxx.ysjgbasbbbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="备案日期" v-model="jgbaxx.barq"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="备案机关" v-model="jgbaxx.bqjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="住宅(毛坯部分)均价" v-model="jgbaxx.mpjj" suffix="元/平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="住宅(装修部分)价格" v-model="jgbaxx.zxjg" suffix="元/平方米"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="机动车位" v-model="jgbaxx.jdcwjg" suffix="元/个"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="非机动车库" v-model="jgbaxx.fjdckjg" suffix="元/平方米"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 预售信息 -->
            <template>
              <v-tab :href="`#tab_ysxx`">
                <span>预售信息</span>
              </v-tab>
              <v-tab-item :value="`tab_ysxx`" style="padding: 0;">
                <template>
                  <v-card outlined style="border: none;" class="px-3">
                    <template v-for="(ysxx,index) in dialogData.ysxx">
                      <v-card outlined class="mt-2 mb-3" :key="'ysxx_'+index">
                        <v-card-text class="pa-1 pb-3 pt-0">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="预售许可证号" v-model="ysxx.ysxjbh"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证机关" v-model="ysxx.fzjg"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                              <bit-input disabled auto-grow label="发证时间" v-model="ysxx.fzrq"></bit-input>
                            </v-col>
                            <v-row class="pa-0 ma-0" v-if="versionType.indexOf('北海')==-1">
                              <v-col cols="5" class="text-left" style="font-size: 1.025rem;margin-top: 5px;white-space: nowrap;">
                                预售许可方案及变更信息：
                              </v-col>
                              <v-col cols="1" class="text-right" style="margin-top:-1px;">
                                <v-btn color="blue darken-1" text @click="goYSFAPdfViewFn(ysxx.ysxkfabgxx)">{{ysxx.ysxkfabgxx}}</v-btn>
                              </v-col>
                            </v-row>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="预售许可方案及变更信息" v-model="ysxx.ysxkfabgxx"></bit-input>
														</v-col> -->
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </template>
                  </v-card>
                </template>
              </v-tab-item>
            </template>

            <!-- 房屋导出excel表 -->
            <template v-if="versionType.indexOf('北海')!=-1">
              <v-tab :href="`#tab_fwdc`">
                <span>房屋导出excel表</span>
              </v-tab>
              <v-tab-item :value="`tab_fwdc`" style="padding: 0;">
                <div style="display:flex;justify-content:flex-end;">
                  <v-btn class="mb-1 mx-1 mt-1 font-size-16" color="primary" @click="exportExecl()">
                    导出
                  </v-btn>
                </div>
                <v-data-table class="bit-table" :headers="fwxxHeaders" :items="dialogData.fwxx" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
                  <!-- 未获取到或匹配到数据 -->
                  <template v-slot:no-data>
                    <bit-empty tip="未获取到数据"></bit-empty>
                  </template>
                  <template v-slot:no-results>
                    <bit-empty tip="未获取到数据"></bit-empty>
                  </template>
                </v-data-table>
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
  name: 'view_lpb',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { notice, lpb },
  data() {
    return {
      nameExit,
      paramId: null,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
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
      ywdy: {
        hddy: {}
      },
      ywxh: '',
      expanded: [],
      singleExpand: true,
      xmmc: '',
      tab: 'tab_ghxx',
      dialogShow: false,
      dialogData: {
        ldxx: [{}],
        zdxx: [{}],
        jsydghxkz: [{}],
        ghxx: [{}],
        jsxx: [{}],
        mjychxx: [{}],
        jgbaxx: [{}],
        ysxx: [{}],
        fwxx: [{}]
      },
      currentItem: '',
      tipzd: [
        { text: '房号', zd: 'fh' },
        { text: '房屋状态', zd: 'ywxl' },
        { text: '建筑面积', zd: 'jzmj', dwzd: 'mjdw' },
        { text: '规划用途', zd: 'ghyt' },
        { text: '房屋性质', zd: 'fwxz' },
        { text: '坐落', zd: 'zl' },
      ],
      fwxxHeaders: [
        { text: '房屋坐落', align: 'center', class: 'bit-table-header font', value: 'zl' },
        { text: '建筑面积', align: 'center', class: 'bit-table-header font', value: 'jzmj' },
        { text: '套内面积', align: 'center', class: 'bit-table-header font', value: 'tnjzmj' },
        { text: '分摊面积', align: 'center', class: 'bit-table-header font', value: 'ftjzmj' },
        { text: '规划用途', align: 'center', class: 'bit-table-header font', value: 'ghyt' },
        { text: '拟售单价', align: 'center', class: 'bit-table-header font', value: 'nsdj' },
      ],
      saveInfo: {
        jd_f: {}
      }
    };
  },
  async mounted() {
    if (this.$route.query.paramId) {
      this.paramId = this.$route.query.paramId;
      this.urlObj = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
      this.xmmc = this.urlObj.xmmc;
      await this.init()
    } else {

    }
  },
  methods: {
    ss(item) {
      console.log(item)
    },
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
        } else {
          this.searchData.grqch = this.grInfo.dwinfo.dwqch;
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
              label: '关键词',
              value: 'keyWord',
              type: 'input'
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
        { text: '幢', align: 'center', value: 'lh' },
        { text: '坐落', align: 'center', value: 'zl' },
        { text: '建筑物状态', align: 'center', value: 'jzhwzht' },
        { text: '操作', align: 'center nowrap', value: 'btns' },
      ];
    },
    //switchExpandFn
    async switchExpandFn(item) {
      let index = this.expanded.findIndex(val => val.uuid === item.uuid);
      if (item.lpb) {
        await this.$loading.show();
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
        await this.$loading.show();
        await this.$http.post("/businesslpb/getlpb", { ywxh: this.urlObj.ywxh, ...item, xmmc: item.xmmc, grqch: item.dwqch, zjhm: item.dwzjhm, dqdwlb: '开发企业' }, { bitload: false }).then(async res => {
          if (res.lpb) {
            item.lpb = this.$bit.housesGroupFn(res.lpb, {}, this.resultRefW - 24);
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
            await this.$loading.hide();
            await this.$confirm('未查询到该幢下户信息!', [{ text: '知道了' }])
          }
        }).catch(async err => {
          await this.$loading.hide();
          await this.$confirm('该幢下还未建户信息,请先建户!', [{ text: '知道了' }])
        })
      }
    },
    //导出
    exportExecl() {
      console.log('导出')
      let allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1301_zhdjdydm:${this.currentItem.zhdjdydm}`
      window.open(allurl);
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
      getListData = { ...this.tablePageData, ywxh: this.urlObj.ywxh, xmmc: this.urlObj.xmmc, grqch: this.urlObj.kfqy, cxsj: 'zh', dqdwlb: this.grInfo ? this.grInfo.dwinfo.dwlb : '住建/房管' }
      url = '/businesslpb/getLpbZh1';
      await this.$http.post(url, getListData, { bitload: false }).then(async res => {
        if (this.tablePageData.currPageNo == 1) {
          this.listData = res.zh1.filter(val => { val.uuid = this.$bit.uuid(); return val });
        } else {
          this.listData = [...this.listData, ...res.zh1.filter(val => { val.uuid = this.$bit.uuid(); return val })];
        }
		//商品房合同管理查询需要匹配幢，显示对应幢
		if (this.urlObj && this.urlObj.cxsj == 'spfhtcx') {  
		  const foundItem = this.listData.find(item => item.lh == this.urlObj.lh);  
		  if (foundItem) {  
			 this.listData = [foundItem]; 
		  }  
		}
        this.listLoad = false;
        this.isLoad = false;
        console.log(51, this.listData)
        await this.$loading.hide();
      })
    },
    //详情
    async detailFn(item) {
      await this.$loading.show();
      this.currentItem = item
      await this.$http.post('/businesslpb/getlpbzh1xx', { zhdjdydm: item.zhdjdydm }, { bitload: false }).then(async res => {
        this.tab = this.versionType.indexOf('北海') != -1 ? 'tab_ldxx' : 'tab_ghxx';
        this.dialogShow = true;
        this.dialogData.fwxx = (res.fwxx && res.fwxx.length > 0) ? res.fwxx : [{}];
        this.dialogData.ldxx = (res.ldxx && res.ldxx.length > 0) ? res.ldxx : [{}];
        this.dialogData.zdxx = (res.zdxx && res.zdxx.length > 0) ? res.zdxx : [{}];
        this.dialogData.jsydghxkz = (res.jsydghxkz && res.jsydghxkz.length > 0) ? res.jsydghxkz : [{}];
        this.dialogData.ghxx = (res.ghxx && res.ghxx.length > 0) ? res.ghxx : [{}];
        this.dialogData.jsxx = (res.jsxx && res.jsxx.length > 0) ? res.jsxx : [{}];
        this.dialogData.mjychxx = (res.mjychxx && res.mjychxx.length > 0) ? res.mjychxx : [{}];
        this.dialogData.jgbaxx = (res.jgbaxx && res.jgbaxx.length > 0) ? res.jgbaxx : [{}];
        this.dialogData.ysxx = (res.ysxx && res.ysxx.length > 0) ? res.ysxx : [{}];
        await this.$loading.hide();
      })
    },
    //查看预售方案
    async goYSFAPdfViewFn(ywbh) {
      if (ywbh != '' && ywbh != null) {
        let url = '/export/file/download?id=1202&ywbh=' + ywbh;
        await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: ywbh }).then(async res => {
          let processHtData = res;
          if (processHtData.length > 0) {
            for (let i = 0; processHtData.length > i; i++) {
              for (let j = 0; processHtData[i].wj.length > j; j++) {
                if (processHtData[i].wj[j].mc == '预售方案') {
                  url = processHtData[i].wj[j].lj;
                }
              }
            }
          }
        });
        this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url) });
      }
    },
    //关闭dialog
    dialogCloseFn() {
      this.dialogShow = false;
    }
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
