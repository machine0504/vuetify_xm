<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
					<template>
						<bit-input v-if="versionType.indexOf('北海')!=-1" class="search-input" v-model="searchData.mc" auto-grow label="名称" placeholder="请输入名称"></bit-input>
						<bit-input v-if="versionType.indexOf('北海')!=-1" class="search-input" v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
						<bit-input v-if="versionType.indexOf('北海')==-1" class="search-input" v-model="searchData.ydrmc" auto-grow label="出卖人" placeholder="请输入名称"></bit-input>
						<bit-input v-if="versionType.indexOf('北海')==-1" class="search-input" v-model="searchData.ydrzjhm" auto-grow label="出卖人证件号" placeholder="请输入证件号码"></bit-input>
						<bit-input v-if="versionType.indexOf('北海')==-1" class="search-input" v-model="searchData.jdrmc" auto-grow label="买受人" placeholder="请输入名称"></bit-input>
						<bit-input v-if="versionType.indexOf('北海')==-1" class="search-input" v-model="searchData.jdrzjhm" auto-grow label="买受人证件号" placeholder="请输入证件号码"></bit-input>
						<!-- <bit-input class="search-input" v-model="searchData.lh" auto-grow label="楼号" placeholder="请输入楼号"></bit-input>
						<bit-input class="search-input" v-model="searchData.xmmc" auto-grow label="项目名称" placeholder="请输入项目名称"></bit-input>
						<bit-input class="search-input" v-model="searchData.jyywzmzshm" auto-grow label="合同编号" placeholder="请输入合同编号"></bit-input>
						<bit-input class="search-input" v-model="searchData.ywbh" auto-grow label="业务编号" placeholder="请输入业务编号"></bit-input> -->
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchDataFn">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							搜索
						</v-btn>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="resetFn">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							重置
						</v-btn>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="nextFn" v-if="versionType.indexOf('北海')!=-1&&showStep">
							<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-arrow-left</v-icon>
							上一步
						</v-btn>
					</template>
                </div>   
				<div class="r">
				<bit-input class="search-input" v-model="searchData.zl" auto-grow label="房屋坐落" placeholder="请输入房屋坐落"></bit-input>
							<bit-input v-if="versionType.indexOf('邢台')!=-1" class="search-input" v-model="searchData.lh" auto-grow label="楼号" placeholder="请输入楼号"></bit-input>
							<bit-input v-if="versionType.indexOf('邢台')!=-1" class="search-input" v-model="searchData.xmmc" auto-grow label="项目名称" placeholder="请输入项目名称"></bit-input>
							<bit-input class="search-input" v-model="searchData.jyywzmzshm" auto-grow label="合同编号" placeholder="请输入合同编号"></bit-input>
							<bit-input class="search-input" v-model="searchData.ywbh" auto-grow label="业务编号" placeholder="请输入业务编号"></bit-input>
					</div> 
				</div>
				<template v-if="versionType.indexOf('北海')!=-1">
				  <div ref="selectDiv" class="select-div">
					  <v-row class="pa-0 ma-0">
						  <v-col class="pa-0 px-2" >
							  <v-switch class="bit-list-switch" v-model="searchData.mode_qf" label="期房备案" @change="switchFn"></v-switch>
						  </v-col> 
						  <v-col class="pa-0 px-2" >
							  <v-switch class="bit-list-switch" v-model="searchData.mode_xf" label="现房备案" @change="switchFn"></v-switch>
						  </v-col>
						  <v-col class="pa-0 px-2" >
							  <v-switch class="bit-list-switch" v-model="searchData.mode_clf" label="存量房转移" @change="switchFn"></v-switch>
						  </v-col>
					  </v-row>
				  </div>
				</template>
			
        </div>
        <bit-title :title="'总条数：'+ total">
         
        </bit-title>
        <div  class="result-area" ref="resultRef">
        <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            v-tablePullLoading:[listLoad]="pullLoadingFn"
            disable-filtering
            disable-sort
            >
			<!-- 业务编号跳转 -->
          <template v-slot:item="{ item }">
            <tr  :class="{ 'select-row':isItemSelected == item.zl }"  @click="handleSelect(item)" >
              <td v-for="header in headers" :key="header.value">
                <div v-if="header.value!='zl'&&header.value!='jyywzmzshm'&&header.value!='sfkje'&&header.value!='btns'"> {{ item[header.value] }}</div>
                <div v-if="header.value=='zl'"> 
                  <span style="cursor: pointer;color: #1976d2;" @click="goYwDetail(item)">{{item.zl}}</span>
                </div>
                <div v-if="header.value=='jyywzmzshm'"> 
                  <span style="cursor: pointer;color: #66BB6A;" @click="seeHt(item)">{{item.jyywzmzshm}}</span>
                </div>
				<div v-if="header.value=='sfkje'">
				  <span style="cursor: pointer;color: #66BB6A;" @click="goDetailFn(item)">{{item.sfkje}}</span>
				</div>
                <template v-if="header.value=='btns'"> 
                  <span style="width: 0 !important;"></span>
                  <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goDetailFn(item)">
                    详情
                    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                  </v-btn>
                  <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goProcessFn(item)">
                    进度
                    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                  </v-btn>
                  <v-btn v-if="item.htzt=='已备案'&&versionType.indexOf('北海') !=-1" class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goBacxzmFn(item)">
                    查询备案证明
                    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
              </td>
            </tr>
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
        <!-- 户的信息和业务历史 -->
      <v-dialog v-model="dialogInfoHistory.show" persistent scrollable max-width="80%" content-class="bit_info_dialog">
        <div class="bit_dialog_info_container" ref="containerRef">
          <div class="bit_dialog_info_tabs">
            <v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :grow="false" :prev-icon="undefined" :next-icon="undefined">
              <!-- 房屋信息 -->
              <template>
                <v-tab :href="`#tab_fwxx`">
                  <span>房屋信息</span>
                </v-tab>
                <v-tab-item :value="`tab_fwxx`" style="padding: 0;">
                  <template>
                    <v-card outlined style="border: none;" class="px-3">
                      <template v-for="(fwxx,index) in dialogInfoHistory.info.fwxx">
                        <v-card outlined class="mt-2 mb-3" :key="'ysxx_'+index">
                          <v-card-text class="pa-1 pb-3 pt-0">
                            <v-row class="pa-0 ma-0">
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="房屋坐落" v-model="fwxx.fwzl"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="不动产单元号" v-model="fwxx.djdydm"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="房编码" v-model="fwxx.fbm"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="单元" v-model="fwxx.dy"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="房号" v-model="fwxx.fh"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="起始层" v-model="fwxx.qsc"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="终止层" v-model="fwxx.zhzhc"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="名义层" v-model="fwxx.mylc"></bit-input>
                              </v-col>
                              <!-- //差起始层 终止层 名义层 -->
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="规划用途" v-model="fwxx.fwyt"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <template v-if="versionType.indexOf('北海')>=0">
                                  <bit-input v-if="fwxx.ycjzmj" disabled auto-grow label="建筑面积" v-model="fwxx.ycjzmj" suffix="㎡"></bit-input>
                                  <bit-input v-else disabled auto-grow label="建筑面积" v-model="fwxx.scjzmj" suffix="㎡"></bit-input>
                                </template>
                                <bit-input v-else disabled auto-grow label="预测建筑面积" v-model="fwxx.ycjzmj" suffix="㎡"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <template v-if="versionType.indexOf('北海')>=0">
                                  <bit-input v-if="fwxx.yctnjzmj" disabled auto-grow label="套内面积" v-model="fwxx.yctnjzmj" suffix="㎡"></bit-input>
                                  <bit-input v-else disabled auto-grow label="套内面积" v-model="fwxx.sctnjzmj" suffix="㎡"></bit-input>
                                </template>
                                <bit-input v-else disabled auto-grow label="其中套内面积(预测)" v-model="fwxx.yctnjzmj" suffix="㎡"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <template v-if="versionType.indexOf('北海')>=0">
                                  <bit-input v-if="fwxx.ycgtjzmj" disabled auto-grow label="分摊面积" v-model="fwxx.ycgtjzmj" suffix="㎡"></bit-input>
                                  <bit-input v-else disabled auto-grow label="分摊面积" v-model="fwxx.scgtjzmj" suffix="㎡"></bit-input>
                                </template>
                                <bit-input v-else disabled auto-grow label="其中共摊面积(预测)" v-model="fwxx.ycgtjzmj" suffix="㎡"></bit-input>
                              </v-col>
                              <!-- 20230711 除去北海显示实测 -->
                              <template v-if="versionType.indexOf('北海')==-1">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                  <bit-input disabled auto-grow label="实测建筑面积" v-model="fwxx.scjzmj" suffix="㎡"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                  <bit-input disabled auto-grow label="其中套内面积(实测)" v-model="fwxx.sctnjzmj" suffix="㎡"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                  <bit-input disabled auto-grow label="其中共摊面积(实测)" v-model="fwxx.scgtjzmj" suffix="㎡"></bit-input>
                                </v-col>
                              </template>

                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="建筑结构" v-model="fwxx.jzjg"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="房屋性质" v-model="fwxx.fwxz"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="装修水平" v-model="fwxx.zxsp"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="层高" v-model="fwxx.cg" suffix="㎡"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="朝向" v-model="fwxx.chx"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="户型" v-model="fwxx.hx"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="房屋类型" v-model="fwxx.fwlx"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="土地用途" v-model="fwxx.tdyt"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="土地面积" v-model="fwxx.zdmj" suffix="㎡"></bit-input>
                              </v-col>

                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="土地使用起始日期" v-model="fwxx.qsrq"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="土地使用终止日期" v-model="fwxx.zzrq"></bit-input>
                              </v-col>

                              <!-- <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
																<bit-input disabled auto-grow label="房屋分层分户图" v-model="fwxx.fcfht" suffix="㎡"></bit-input>
															</v-col> -->
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="未封闭阳台数" v-model="fwxx.wfbyts" suffix="㎡"></bit-input>
                              </v-col>
                              <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="封闭阳台数" v-model="fwxx.fbyts" suffix="㎡"></bit-input>
                              </v-col>
                            </v-row>
                          </v-card-text>
                        </v-card>
                      </template>
                    </v-card>
                  </template>
                </v-tab-item>
              </template>

              <!-- 房屋业务 -->
              <template v-if="!(versionType.indexOf('北海')!=-1&&grInfo.dwinfo.dwlb.indexOf('审批')!=-1)">
                <v-tab :href="`#tab_fwyw`">
                  <span>房屋业务</span>
                </v-tab>
                <v-tab-item :value="`tab_fwyw`" style="padding: 0;">
                  <v-data-table :height="(containerRefOffsetHeight-107)+'px'" class="bit-table" :headers="fwywHeaders" :items="dialogInfoHistory.info.fwyw" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
                    <template v-slot:item.zt="{ item }">
                      <span>{{item.zt==1?'是':'否'}}</span>
                    </template>
                    <template v-slot:item.ywbh="{ item }">
                      <span style="cursor: pointer;color: #1976d2;" @click="goDetailFn(item)">{{item.ywbh}}</span>
                    </template>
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

              <!-- 价格备案信息 -->
              <template v-if="versionType.indexOf('北海')==-1">
                <v-tab :href="`#tab_jgbaxx`">
                  <span>价格备案信息</span>
                </v-tab>
                <v-tab-item :value="`tab_jgbaxx`" style="padding: 0;">
                  <template>
                    <v-card outlined style="border: none;" class="px-3">
                      <template v-for="(jgbaxx,index) in dialogInfoHistory.info.jgbaxx">
                        <v-card outlined class="mt-2 mb-3" :key="'ysxx_'+index">
                          <v-card-text class="pa-1 pb-3 pt-0">
                            <v-row class="pa-0 ma-0">
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="拟售单价" v-model="jgbaxx.nsdj" suffix="元/㎡"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="其中毛坯备案价" v-model="jgbaxx.mpbajj" suffix="元/㎡"></bit-input>
                              </v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                <bit-input disabled auto-grow label="其中装修备案价" v-model="jgbaxx.zxbajg" suffix="元/㎡"></bit-input>
                              </v-col>
                            </v-row>
                          </v-card-text>
                        </v-card>
                      </template>
                    </v-card>
                  </template>
                </v-tab-item>
              </template>

              <!-- 商品房交易信息 -->
              <template v-if="versionType.indexOf('北海')==-1">
                <v-tab :href="`#tab_fwjyxx`">
                  <span>商品房交易信息</span>
                </v-tab>
                <v-tab-item :value="`tab_fwjyxx`" style="padding: 0;">
                  <v-data-table :height="(containerRefOffsetHeight-107)+'px'" class="bit-table" :headers="fwjyxxHeaders" :items="dialogInfoHistory.info.fwjyxx" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
                    <!-- 点击合同编号可查看 -->
                    <template v-slot:item.htbh="{ item }">
                      <span style="cursor: pointer;color: #1976d2;" @click="htbhClickFn(item)">{{item.htbh}}</span>
                    </template>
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

              <!-- 资金监管信息 -->
              <template v-if="!(versionType.indexOf('北海')!=-1&&(grInfo.dwinfo.dwlb.indexOf('资规')!=-1||grInfo.dwinfo.dwlb.indexOf('审批')!=-1))">
                <v-tab :href="`#tab_zjjgxx`">
                  <span>资金监管信息</span>
                </v-tab>
                <v-tab-item :value="`tab_zjjgxx`" style="padding: 0;">
                  <v-data-table :height="(containerRefOffsetHeight-107)+'px'" class="bit-table" :headers="zjjgxxHeaders" :items="dialogInfoHistory.info.zjjgxx" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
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

              <!-- 登记信息 -->
              <template v-if="!(versionType.indexOf('北海')!=-1&&grInfo.dwinfo.dwlb.indexOf('审批')!=-1)">
                <v-tab :href="`#tab_djxx`">
                  <span>登记信息</span>
                </v-tab>
                <v-tab-item :value="`tab_djxx`" style="padding: 0;">
                  <v-data-table :height="(containerRefOffsetHeight-107)+'px'" class="bit-table" :headers="djxxHeaders" :items="dialogInfoHistory.info.djxx" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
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

              <!-- 行政限制信息 -->
              <template v-if="!(versionType.indexOf('北海')!=-1&&grInfo.dwinfo.dwlb.indexOf('审批')!=-1)">
                <v-tab :href="`#tab_xzxzxx`">
                  <span>限制信息</span>
                </v-tab>
                <v-tab-item :value="`tab_xzxzxx`" style="padding: 0;">
                  <v-data-table :height="(containerRefOffsetHeight-107)+'px'" class="bit-table" :headers="xzxzxxHeaders" :items="dialogInfoHistory.info.xzxzxx" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
                    <template v-slot:item.ywbh="{ item }">
                      <span style="cursor: pointer;color: #1976d2;" @click="searchDetail(item)">{{item.ywbh}}</span>
                    </template>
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

              <!-- 维修资金信息 -->
              <template v-if="!(versionType.indexOf('北海')!=-1&&(grInfo.dwinfo.dwlb.indexOf('资规')!=-1||grInfo.dwinfo.dwlb.indexOf('审批')!=-1))">
                <v-tab :href="`#tab_wxzjxx`">
                  <span>维修资金信息</span>
                </v-tab>
                <v-tab-item :value="`tab_wxzjxx`" style="padding: 0;">
                  <v-data-table :height="(containerRefOffsetHeight-107)+'px'" class="bit-table" :headers="wxzjxxHeaders" :items="dialogInfoHistory.info.wxzjxx" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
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
            <v-btn color="primary" style="margin: 0 10px;" @click="dialogInfoHistory.close()">知道了</v-btn>
          </div>
        </div>
      </v-dialog>
	</div>
</template>

<script>
	
	import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'list_clf_cz',
		data(){
            return {
            total:0,
            showStep:false,
			versionType:window.baseConfig.versionType,
			ywbh: "",
			pageFrom: 0,
			pageEnd:0,
			searchData:{},
			xhPos:0,
			listData: [],
            formRules,
	        resultRefH:0,
			headers:[],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
				pageTotal: 0 
            },
            queryMap:{},
            listLoad:false,
            showLIstMore:false,
      dialogInfoHistory: {
				show: false,
				info: {
				fwxx: [{}],
				jgbaxx: [{}],
				fwjyxx: [],
				zjjgxx: [],
				djxx: [],
				xzxzxx: [],
				wxzjxx: [],
				},
				history: [],
				dyqjl: [],
				xzqjl: [],
				close: () => {
				this.dialogInfoHistory.show = false;
				this.dialogInfoHistory.info = {};
				this.dialogInfoHistory.history = [];
       
				}
			},
			containerRefOffsetHeight:0,
      isItemSelected:{},
			tab: 'tab_info',
			fwjyxxHeaders: [
				{ text: '合同编号', align: 'center', class: 'bit-table-header font', value: 'htbh' },
				{ text: '买受人', align: 'center', class: 'bit-table-header font', value: 'msr' },
				{ text: '合同当前状态', align: 'center', class: 'bit-table-header font', value: 'htzt' },
				{ text: '合同网签时间', align: 'center', class: 'bit-table-header font', value: 'qyrq' },
				{ text: '备案时间', align: 'center', class: 'bit-table-header font', value: 'barq' },
				{ text: '撤销时间', align: 'center', class: 'bit-table-header font', value: 'cxrq' },
				{ text: '变更时间', align: 'center', class: 'bit-table-header font', value: 'bgrq' },
			],
			zjjgxxHeaders: [
				{ text: '合同编号', align: 'center', class: 'bit-table-header font', value: 'htbh' },
				{ text: '账号', align: 'center', class: 'bit-table-header font', value: 'zh' },
				{ text: '入账金额(元)', align: 'center', class: 'bit-table-header font', value: 'rzje' },
				{ text: '状态', align: 'center', class: 'bit-table-header font', value: 'zt' },
				{ text: '入账日期', align: 'center', class: 'bit-table-header font', value: 'rzsj' },
			],
			djxxHeaders: [
				{ text: '登记业务名称', align: 'center', class: 'bit-table-header font', value: 'ywxl' },
				{ text: '权利人', align: 'center', class: 'bit-table-header font', value: 'qlr' },
				{ text: '登记时间', align: 'center', class: 'bit-table-header font', value: 'djsj' },
				{ text: '权属状态', align: 'center', class: 'bit-table-header font', value: 'qszt' },
				{ text: '附记', align: 'center', class: 'bit-table-header font', value: 'fj' },
			],
			xzxzxxHeaders: [
				{ text: '限制业务名称', align: 'center', class: 'bit-table-header font', value: 'ywxl' },
				{ text: '限制标的', align: 'center', class: 'bit-table-header font', value: 'xzbd' },
				{ text: '限制机关', align: 'center', class: 'bit-table-header font', value: 'xzjg' },
				{ text: '限制/限制注销文号', align: 'center', class: 'bit-table-header font', value: 'xzwh' },
				{ text: '申请执行人', align: 'center', class: 'bit-table-header font', value: 'sqzxr' },
				{ text: '业务发起者', align: 'center', class: 'bit-table-header font', value: 'czr' },
				{ text: '操作时间', align: 'center', class: 'bit-table-header font ', value: 'czsj', width: '117' },
				{ text: '状态', align: 'center', class: 'bit-table-header font', value: 'zt' },
				{ text: '附记', align: 'center', class: 'bit-table-header font', value: 'fj' },
				{ text: '限制原因', align: 'center', class: 'bit-table-header font', value: 'xzyy' },
			],
			wxzjxxHeaders: [
				{ text: '合同编号', align: 'center', class: 'bit-table-header font', value: 'htbh' },
				{ text: '交存时间', align: 'center', class: 'bit-table-header font', value: 'jcsj' },
			],
			fwywHeaders: [
				{ text: '业务编号', align: 'center', class: 'bit-table-header font', value: 'ywbh' },
				{ text: '业务大类', align: 'center', class: 'bit-table-header font', value: 'ywdl' },
				{ text: '业务细类', align: 'center', class: 'bit-table-header font', value: 'ywxl' },
				{ text: '已登权利人', align: 'center', class: 'bit-table-header font', value: 'owner' },
				{ text: '将登权利人', align: 'center', class: 'bit-table-header font', value: 'futureOwner' },
				{ text: '已登坐落', align: 'center', class: 'bit-table-header font', value: 'houseLocation' },
				{ text: '将登坐落', align: 'center', class: 'bit-table-header font', value: 'houseLocation' },
				{ text: '当前步骤', align: 'center', class: 'bit-table-header font', value: 'hdmc' },
				{ text: '是否办结', align: 'center', class: 'bit-table-header font', value: 'zt' },
				{ text: '申请时间', align: 'center', class: 'bit-table-header font', value: 'cjsj' },
				{ text: '办结时间', align: 'center', class: 'bit-table-header font', value: 'wcsj' },
				{ text: '发起人', align: 'center', class: 'bit-table-header font', value: 'cjrmc' },
			],
            }
		},
        watch: {
			listData: function () {
				this.listData.forEach(item=>{
					if(this.versionType.indexOf('北海') !=-1){
						if((item.hdmc=='办结' || item.hdmc=='出证' || item.hdmc=='归档')  && item.zt==1 ){
							item.htzt='已备案';
							item.htbasj = item.wcsj;
						}else{
							item.htzt='进行中';
							item.htbasj ='';
						}
					}else{
						if(item.hdmc=='归档' && item.zt==1 ){
							item.htzt='已备案';
							item.htbasj = item.wcsj;
						}else{
							item.htzt='进行中';
							item.htbasj ='';
						}
					}
				})
			},
		},
		async created() {
			this.searchData = this.$getSearch('view_qfwba');
		    this.searchFndata()
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
      async seeHt(item){
        if (item.ywbh != '' && item.ywbh != null) {
          let url = '/export/file/download?id=1202&ywbh=' + item.ywbh;
          await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(async res => {
            let processHtData = res;
            if (processHtData.length > 0) {
              for (let i = 0; processHtData.length > i; i++) {
                for (let j = 0; processHtData[i].wj.length > j; j++) {
                  if (processHtData[i].wj[j].mc == '买卖合同') {
                    url = processHtData[i].wj[j].lj;
                  }
                }
              }
            }
          });
          this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url) });
        }
      },
      handleSelect(item) {
        console.log(item)
        this.isItemSelected = item.zl
      },
            searchFndata(){
				this.headers=[
					{ text: '序号', align: 'center', value: 'xh' },
					{ text: '业务编号', align: 'center', value: 'ywbh' },
					{ text: '业务名称', align: 'center', value: 'sjywmc' },
					{ text: '网签合同号', align: 'center', value: 'jyywzmzshm' },
					{ text: '房屋坐落', align: 'center', width:'300px', value: 'zl' },
					{ text: '项目名称', align: 'center', value: 'xmmc' },
					{ text: '楼栋号', align: 'center', value: 'lh' },
					{ text: '房号', align: 'center', value: 'fh' },
					{ text: '建筑面积(㎡)', align: 'center', value: 'jzmj' },
					{ text: '规划用途', align: 'center', value: 'ghyt' },
					{ text: '房屋性质', align: 'center', value: 'fwxz' },
					{ text: '出卖人', align: 'center', value: 'cmr' },
					{ text: '出卖人证件号', align: 'center', value: 'cmrzjhm' },
					{ text: '买受人', align: 'center', value: 'gfr' },
					{ text: '买受人证件号', align: 'center', value: 'gfrzjhm' },
					{ text: '合同总价', align: 'center', value: 'cjjg' },
					{ text: '首付款金额', align: 'center', value: 'sfkje' },
					{ text: '合同状态', align: 'center', value: 'htzt' },
					{ text: '合同网签时间', align: 'center', value: 'cjsj' },
					{ text: '合同备案时间', align: 'center', value: 'htbasj' },
					{ text: '当前步骤', align: 'center', value: 'hdmc' },
					{ text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
				]
				if(this.versionType.indexOf('北海') !=-1){
					this.headers=[
						{ text: '序号', align: 'center', value: 'xh' },
						{ text: '业务编号', align: 'center', value: 'ywbh' },
						{ text: '业务名称', align: 'center', value: 'sjywmc' },
						{ text: '合同编号', align: 'center', value: 'jyywzmzshm' },
						{ text: '房屋坐落', align: 'center', width:'300px', value: 'zl' },
						{ text: '出卖人', align: 'center', width:'200px',value: 'cmr' },
						{ text: '出卖人证件号', align: 'center', value: 'cmrzjhm' },
						{ text: '买受人', align: 'center', value: 'gfr' },
						{ text: '买受人证件号', align: 'center', value: 'gfrzjhm' },
						{ text: '建筑面积(㎡)', align: 'center', value: 'jzmj' },
						{ text: '规划用途', align: 'center', value: 'ghyt' },
						{ text: '房屋性质', align: 'center', value: 'fwxz' },
						{ text: '合同总价', align: 'center', value: 'cjjg' },
						{ text: '合同网签时间', align: 'center', value: 'cjsj' },
						{ text: '合同备案时间', align: 'center', value: 'htbasj' },
						{ text: '合同状态', align: 'center', value: 'htzt' },
						{ text: '当前步骤', align: 'center', value: 'hdmc' },
						{ text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
					]
				}
                this.showLIstMore = false
                //this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 20,
                }
				this.pageFrom
                this.searchFn()
            },
			//查看业务历史
			async goYwDetail(h){
				await this.$loading.show();
				this.$http.all([this.$http.post('/v2/business/getTransactionInfo', { hdjdydm: h.hdjdydm, fbm: h.fbm }, { bitload: false }), this.$http.post('/businesslpb/getlpbfwxx', {jzhwzht:h.jzhwzht, fbm: h.fbm, hdjdydm: h.hdjdydm }, { bitload: false })]).then(async res => {
					console.log(res)
					this.tab = 'tab_fwxx';
					this.dialogInfoHistory.show = true;
					this.dialogInfoHistory.info.fwxx = (res[1].fwxx && res[1].fwxx.length > 0) ? res[1].fwxx : [{}];
					this.dialogInfoHistory.info.jgbaxx = (res[1].jgbaxx && res[1].jgbaxx.length > 0) ? res[1].jgbaxx : [{}];
					this.dialogInfoHistory.info.fwjyxx = res[1].fwjyxx ? res[1].fwjyxx : [];
					this.dialogInfoHistory.info.zjjgxx = res[1].zjjgxx ? res[1].zjjgxx.map(item => {
					if (item.rzsj&&item.rzsj.indexOf('T')) {
						item.rzsj = this.$bit.bitDateFormat(item.rzsj)
					}
					return item
					}) : [];
					try{
					this.dialogInfoHistory.info.djxx = res[1].djxx ? res[1].djxx.map(item => {
					if (item.djsj.indexOf('T')) {
						item.djsj = this.$bit.bitDateFormat(item.djsj)
					}
					item.qszt = item.qszt == 1 ? '现势' : '历史'
					return item
					}) : [];
					}catch(e){}
					
					this.dialogInfoHistory.info.xzxzxx = res[1].xzxzxx ? res[1].xzxzxx : [];
					this.dialogInfoHistory.info.wxzjxx = res[1].wxzjxx ? res[1].wxzjxx : [];
					this.dialogInfoHistory.info.fwyw = res[0] ? res[0] : []
					if (this.dialogInfoHistory.info.xzxzxx && this.dialogInfoHistory.info.xzxzxx.length > 1) {
					this.dialogInfoHistory.info.xzxzxx.sort((a, b) => {
						if (a.czsj && b.czsj) {
						return b.czsj > a.czsj ? 1 : -1;
						} else {
						return -1;
						}
					})
					}
					console.log(7755533, this.dialogInfoHistory.info.xzxzxx)
					await this.$loading.hide();
					setTimeout(async () => {
					this.containerRefOffsetHeight = this.$refs.containerRef.offsetHeight;
					}, 0)
					await this.$loading.hide();
				});
			},
			//楼栋表
			// async goLdbFn(item) {
			// 	if(item.llywmc.indexOf("存量房")!=-1){
			// 		this.$confirm('该【存量房】业务暂不支持查看楼盘表。', [{ text: '知道了' }])
			// 	}else{
			// 		let postPram={
			// 				"currPageNo": 1,
			// 				"pageSize": 19,
			// 				"pageTotal": 0,
			// 				"total": 0,
			// 				"ywxh": "18125",
			// 				"xmmc": item.xmmc,
			// 				"grqch": item.kfdwmc,
			// 				"cxsj": "spfhtcx",
			// 				"lh":item.lh,
			// 				"dqdwlb": "住建/房管"
			// 			}
			// 		this.$bit.router.push('view_lpb', postPram, true)	
			// 	}
			// },
	
            //搜索时点击的方法
            searchDataFn(){
				this.showStep=true
				this.$setSearch('view_qfwba', this.searchData)
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
				this.pageFrom = 0,
				this.pageEnd = 0,
				this.xhPos = 0,
                this.searchFn()
            },
      async nextFn(){
        this.showStep=false
			  console.log(this.searchData)
			  await this.$loading.show()
			  let copyData={
				  mc:'',
				  zjhm:'',
				  ydrmc:'',
				  ydrzjhm:'',
				  jdrmc:'',
				  jdrzjhm:'',
				  zl:'',
				  jyywzmzshm:'',
				  ywbh:'',
				  mode_qf:true,
				  mode_xf:true,
				  mode_clf:true 
			 }
			 this.searchData.mode_qf=true,
			 this.searchData.mode_xf=true,
			 this.searchData.mode_clf=true,
				
			  this.pageInfo={
			      currPageNo : 1,
			      pageSize : 20,
			  },
			  this.pageFrom = 0,
			  this.pageEnd = 0,
			  this.xhPos = 0,
			  this.searchFn(copyData)
      },
			//重置-保留搜索条件
		async resetFn() {
			  this.showStep=false
			  console.log(this.searchData)
			  await this.$loading.show()
			  this.searchData={
				  mc:'',
				  zjhm:'',
				  ydrmc:'',
				  ydrzjhm:'',
				  jdrmc:'',
				  jdrzjhm:'',
				  zl:'',
				  jyywzmzshm:'',
				  ywbh:'',
				  mode_qf:true,
				  mode_xf:true,
				  mode_clf:true 
			  },
				  this.pageInfo={
					  currPageNo : 1,
					  pageSize : 20,
				  },
				  this.pageFrom = 0,
				  this.pageEnd = 0,
				  this.xhPos = 0,
				  this.searchFn()
			},
            //滚动时列表查询
            pullLoadingFn(){
				 // 调整三重校验：若总页数为0（首次搜索），则允许请求
				const isLastPage = this.pageInfo.pageTotal > 0 && this.pageInfo.currPageNo >= this.pageInfo.pageTotal;
				const isDataFull = this.total > 0 && this.listData.length >= this.total;
				const isNoMore = this.showLIstMore;
				  
				if(isLastPage || isDataFull || isNoMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
					let postData = {"currPageNo": this.pageInfo.currPageNo, "pageFrom":this.pageEnd, "pageSize":20,"xhPos":this.xhPos,"queryMap":this.searchData};
					let url = '/bms/search/pageQueryMmhttj'
					this.$http.post(url,postData).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						
						 // 1. 校准页号和总页数（和后端保持一致）
						this.pageInfo.currPageNo = res.currPageNo;
						this.pageInfo.pageTotal = res.pageTotal; // 同步后端返回的总页数
						  
					    // 2. 过滤重复数据（依赖数据的唯一标识，比如“业务编号”，替换成你实际的字段名）
						const uniqueNewData = res.rows.filter(newItem => {
						  // 假设“业务编号”对应的字段是“ywbh”，需替换成你接口返回的唯一字段（比如截图里的“2025012100107”）
						  return !this.listData.some(oldItem => oldItem.ywbh === newItem.ywbh);
						});
						
						// 3. 合并数据（只加不重复的）
						  this.listData = [...this.listData, ...uniqueNewData];
						
						  // 4. 重新判断“是否无更多数据”
						  if (this.pageInfo.currPageNo >= this.pageInfo.pageTotal || this.listData.length >= this.total) {
							this.showLIstMore = true;
							this.$message.error('已无更多数据');
						  } else if (res.rows.length < 20) {
							this.showLIstMore = true;
							this.$message.error('已无更多数据');
						  }
						  
						for(let i = 0; this.listData.length > i; i++){
							if(this.listData[i].kfdwmc && this.listData[i].kfdwmc.indexOf("有房家庭")>0){
								this.listData[i].kfdwmc=this.listData[i].kfdwmc.replace("有房家庭",'')
							}
						}
						this.pageEnd = res.pageEnd
						this.xhPos = res.xhPos
					})
                }
            },
			async switchFn(){
				this.searchDataFn();
			},
            //初始化
			async searchFn(){
				// 关键：每次搜索新条件，重置所有分页状态！
				  this.pageInfo.currPageNo = 1; // 当前页号重置为1
				  this.pageInfo.pageTotal = 0; // 总页数重置为0
				  this.showLIstMore = false; // “无更多数据”标记重置为false
				  this.listData = []; // 列表数据清空
				  this.pageEnd = 0; // 页结束索引重置（根据你的初始值，若初始是0就设0）
				  this.xhPos = 0; // 序号偏移量重置（同理）
				let postData = {"currPageNo": this.pageInfo.currPageNo,"pageFrom":this.pageEnd, "pageSize":20,"xhPos":this.xhPos,"queryMap":this.searchData};
                this.listData = []
				this.$http.post('/bms/search/pageQueryMmhttj',postData).then(res=>{
					if(res.rows&&res.rows.length&&res.rows.length>0){
                        this.listData = res.rows
						for(let i = 0; this.listData.length > i; i++){
							if(this.listData[i].kfdwmc && this.listData[i].kfdwmc.indexOf("有房家庭")>0){
								this.listData[i].kfdwmc=this.listData[i].kfdwmc.replace("有房家庭",'')
							}
						}
					}
					// 同步新搜索的分页状态（总页数、总条数）
					this.pageInfo.pageTotal = res.pageTotal;
					this.total = res.total;
					this.pageEnd = res.pageEnd;
					this.xhPos = res.xhPos;
				})
			},
			//详情
			async goDetailFn(item) {
				  console.log(item)
				  await this.$loading.show();
				  if (item.llywmc.indexOf('现房') != -1) {
						this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
				  } else if (item.llywmc.indexOf('期房') != -1) {
						this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
				  } else if (item.llywmc.indexOf('存量房') != -1) {
						this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
				  } else {
						this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
				  }
			},	
			//流程进度
			async goProcessFn(item) {
				await this.$loading.show();
				if (item.xtmc&&item.xtmc == '一体化') {
					this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else {
					this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
				}
			},
			//输出备案证明
			async goBacxzmFn(item) {
				await this.$http.post("/export/bhmmQueryBazm", { ywbh: item.ywbh}).then( res => {
					this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${res.wjxh}`) });
				}) 
			},
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
    padding-left: 10px;
    padding-right: 10px;
}
.table-div::-webkit-scrollbar {
  display: none;
}
.search {

    background: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
   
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
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.select-row {
  background-color: #BBDEFB !important; /* 选中时的背景色 */
}
</style>
