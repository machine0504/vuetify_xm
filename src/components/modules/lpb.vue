<template>
  <div class="bit-lpb2-container" ref="bitLpb2ContainerRef">
    <template v-if="show">
      <!-- 颜色表 -->
      <div class="bit-lpb2-color" :class="{small:small}" ref="colorRef">
        <div class="color-div">
          <div class="color-div-item all">
            <span class="color-div-item-l">全部(<span style="letter-spacing: -0.5px;">{{data.allCount}}</span>)</span>
            <span class="color-div-item-span" style="width: 0px;"></span>
          </div>
          <div class="color-div-item">
            <span class="color-div-item-l">所有权(<span style="letter-spacing: -0.5px;">{{data.syqCount}}</span>)</span>
            <span class="color-div-item-span syq"></span>
          </div>
          <div class="color-div-item">
            <span class="color-div-item-l">抵押权(<span style="letter-spacing: -0.5px;">{{data.dyqCount}}</span>)</span>
            <span class="color-div-item-span dyq"></span>
          </div>
          <div class="color-div-item">
            <span class="color-div-item-l">用益权(<span style="letter-spacing: -0.5px;">{{data.yyqCount}}</span>)</span>
            <span class="color-div-item-span yyq"></span>
          </div>
          <div class="color-div-item">
            <span class="color-div-item-l">限制权(<span style="letter-spacing: -0.5px;">{{data.xzqCount}}</span>)</span>
            <span class="color-div-item-span xzq"></span>
          </div>
          <div class="color-div-item">
            <span class="color-div-item-l">无权利(<span style="letter-spacing: -0.5px;">{{data.wqlCount}}</span>)</span>
            <span class="color-div-item-span wql"></span>
          </div>
        </div>
      </div>
      <!-- tool -->
      <div class="bit-lpb2-tool" ref="toolRef">
        <div class="bit-lpb2-tool-1">
          <span>显示:</span>
          <span style="display: flex;justify-content: center;align-items: center;">
            <bit-checkbox width="33" color="#108ee9" :items="allzd" itemText="zdmc" itemValue="zd" @change="zdShowFn" v-model="showZDArr"></bit-checkbox>
          </span>
        </div>
        <div class="bit-lpb2-tool-2">
          <template v-if="!viewOnly">
            <template v-if="multipleChoice">
              <template v-if="versionType.indexOf('盐城')!=-1">
                <bit-checkbox style="margin-bottom: 3px;" color="#108ee9" v-model="isAllSelected" radio :items="[{ text: '全选', value: '1' }]" @change="selectAllFn"></bit-checkbox>
              </template>
              <template v-else-if="isCheckMore&&showSelectMs">
                <bit-checkbox style="margin-bottom: 3px;" color="#108ee9" v-model="isAllSelected" radio :items="[{ text: '全选', value: '1' }]" @change="selectAllFn"></bit-checkbox>
              </template>
              <template v-if="showSelectMs">
                <v-switch class="bit-list-switch" :ripple="false" v-model="isCheckMore" :label="isCheckMore?'选择模式':'查看模式'" style="margin:0 0 5px 15px;height: 26px;line-height: 26px;"></v-switch>
              </template>
            </template>
          </template>
        </div>
      </div>
      <!-- table -->
      <div class="bit-lpb2-table">
        <div class="lpb-div-title" ref="titleRef">
          <span>{{zl}}</span>
        </div>
        <!-- 表头 -->
        <div class="lpb-div-top">
          <div class="l" :style="{minWidth: $bit.deviceType==='Mobile'?'70px':'100px'}" :class="{ dyselect: data.dy[dyIndex].sfyx == '1'}" @click="dyClickFn(data.dy[dyIndex])">楼层</div>
          <div class="r">
            <div class="r-t">
              <v-btn fab x-small color="#77b5e9" :disabled="dyIndex === 0" @click="dyIndexFn('sub')">
                <v-icon color="#fff">mdi-chevron-double-left</v-icon>
              </v-btn>
              <span>{{ data.dy[dyIndex].dy }}{{(data.dy[dyIndex].dy&&data.dy[dyIndex].dy.indexOf('单元')!=-1)?'':'单元'}}</span>
              <v-btn fab x-small color="#77b5e9" :disabled="dyIndex === data.dy.length-1" @click="dyIndexFn('add')">
                <v-icon color="#fff">mdi-chevron-double-right</v-icon>
              </v-btn>
            </div>
          </div>
        </div>
        <v-data-table v-if="tableShow" :style="wid==0? '': 'width:' + wid +'px'" class="bit-lpb2-data-table" ref="bitLpb2DataTableContentRef" :items="data.dy[dyIndex].c" v-bitmaxheight="hei- colorToolH" :mobile-breakpoint="0" item-key="uuid" hide-default-footer disable-pagination disable-filtering disable-sort>
          <template v-slot:header>
            <tr class="bit-lpb2-data-table-hide-tr">
              <th :style="{minWidth: $bit.deviceType==='Mobile'?'70px':'100px'}"></th>
              <th style="min-width: 150px;" v-for="(h,index) in lpbHeaders" :key="'hearder_'+index"></th>
            </tr>
          </template>
          <template v-slot:item="{ item }">
            <tr class="bit-lpb2-data-table-tr">
              <td class="td-lc" :style="{minWidth: $bit.deviceType==='Mobile'?'70px':'100px'}">
                <span class="lc" @click="cClickFn(item)">{{item.qsc}}</span>
              </td>
              <template v-for="(h,index) in item.h">
                <td v-if="h" style="min-width: 155px;" :key="'h_'+index" colspan="1" :rowspan="rowspanFn(h)">
                  <span  class="fh-span" :class="{'syq':h.ywxl=='可售','wql':h.ywxl!='可售','lpb-selected':h.sfyx=='1'}" @click="hClickFn(h)">
                    <span class="dyq" v-if="h.dyq=='false'"></span>
                    <span class="yyq" v-if="h.yyq=='false'"></span>
                    <span class="xzq" v-if="h.xzq=='false'"></span>
                    <span class="fh">{{h.fh}}</span>

                    <span class="zd" v-for="(zd,index) in showZD" :key="'zd_'+index">
                      <span class="zd-zd">
                        <span class="zd-zd-l">
                          <span class="zd-zd-l-zd">{{zd.zdmc}}</span><span class="zd-zd-l-fh">:</span>
                        </span>
                        <span class="zd-zd-r" style="white-space: nowrap;" v-if="zd.fn">{{zd.fn(h)}}</span>
                        <span class="zd-zd-r" style="white-space: nowrap;" v-else>{{h[zd.zd]}}</span>
                      </span>
                      <span class="dw" v-if="zd.dw"> {{zd.dw}}</span>
                    </span>

                    <span class="zd" v-if="versionType.indexOf('济源')>=0&&hddy&&hddy.llywmc&&hddy.llywmc.indexOf('商品房资金监管协议备案') != -1&&jgfs == 'ah'">
                      <span class="zd-zd">
                        <span class="zd-zd-l">
                          <span class="zd-zd-l-zd">监管资金</span><span class="zd-zd-l-fh">:</span>
                        </span>
                        <span class="zd-zd-r" style="white-space: nowrap;" >{{h.jgzjzje}}</span>
                      </span>
                      <span class="dw" > 元</span>
                    </span>

                  </span>
                
                </td>
                <td v-else-if="h!==''" class="zw_td" :key="'h_zw'+index"></td>
                <td v-else-if="h==''&&versionType.indexOf('北海')>=0" class="zw_td" :key="'h_zw'+index"></td>
              </template>
            </tr>
          </template>
        </v-data-table>
      </div>
      <!-- dialog -->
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

              <!-- 户型图信息 -->
              <template v-if="versionType.indexOf('北海')!=-1&&grInfo.dwinfo.dwlb.indexOf('审批')==-1">
                <v-tab :href="`#tab_hxtxx`">
                  <span>户型图信息</span>
                </v-tab>
                <v-tab-item :value="`tab_hxtxx`" style="padding: 0;height: 100%;">
                  <template v-if="uploadhxt">
                    <div class="upload-wrap">
                      <div class='info-file'>
                        <div class='input'>
                          <label for='hxt_pdf'></label>
                          <input type="file" id="hxt_pdf" @change="uploadFilePdf($event)" accept="application/pdf" />
                        </div>
                        <div class='upload-file'>
                          <img src="../../assets/add.png" alt />
                        </div>
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <pdfSee :components_wjxh="hxt_wjxh" :components_allurl="pdf_allurl" @callFn="deleteByWjxh(data)"></pdfSee>
                  </template>
                </v-tab-item>
              </template>

            </v-tabs>
          </div>
          <div class="bit_dialog_info_btn">
            <v-btn color="primary" style="margin: 0 10px;" @click="dialogInfoHistory.close()">知道了</v-btn>
          </div>
        </div>
      </v-dialog>
    </template>
  </div>
</template>
<script>
import pdfSee from '../pdfSee/pdfSee.vue'
export default {
  components: {
    pdfSee
  },
  props: {
    viewOnly: {
      type: Boolean,
      default: false
    },
    zl: {
      type: String,
      default: ''
    },
    height: {
      type: Number || String,
      default: 0
    },
    width: {
      type: Number || String,
      default: 0
    },
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    hddy: {
      type: Object,
      default: () => {
        return {};
      }
    },
    multipleChoice: {
      type: Boolean,
      default: true
    },
    bitemit: {
      type: Boolean,
      default: false
    },
    allzdProp: {
      type: Array,
      default: () => {
        return [];
      }
    },
    showZDArrProp: {
      type: Array,
      default: () => {
        return [];
      }
    },
    small: {
      type: Boolean,
      default: false
    },
    jzhwzht:{
      type: String,
      default: '2'
    },
    showinfo:{
      type: Boolean,
      default: true
    },
    jgfs:{
      type:String,
      default:''
    },
    //是否默认开启选择模式 不展示
    showSelectMs:{
      type:Boolean,
      default: true
    }
  },
  async mounted() {
    //20220616 北海需求 资金监管协议备案 只能整幢选择
    if (this.versionType.indexOf('北海') != -1 && this.hddy && this.hddy.llywmc && this.hddy.llywmc.indexOf('商品房资金监管协议备案') != -1) {
      this.canClick = false;
    }
    if (this.versionType.indexOf('北海') != -1) {
      this.djxxHeaders = [
        { text: '收件编号', align: 'center', class: 'bit-table-header font', value: 'sjbh' },
        { text: '业务编号', align: 'center', class: 'bit-table-header font', value: 'ywbh' },
        { text: '业务大类', align: 'center', class: 'bit-table-header font', value: 'ywdl' },
        { text: '业务细类', align: 'center', class: 'bit-table-header font', value: 'ywxl' },
        { text: '已登权利人', align: 'center', class: 'bit-table-header font', value: 'ydqlr' },
        { text: '将登权利人', align: 'center', class: 'bit-table-header font', value: 'qlr' },
        { text: '已登坐落', align: 'center', class: 'bit-table-header font', value: 'ydzl' },
        { text: '将登坐落', align: 'center', class: 'bit-table-header font', value: 'jdzl' },
        { text: '已登权证号', align: 'center', class: 'bit-table-header font', value: 'ydzh' },
        { text: '将登权证号', align: 'center', class: 'bit-table-header font', value: 'jdzh' },
        { text: '受理日期', align: 'center', class: 'bit-table-header font', value: 'cjsj' },
        { text: '登簿/审核日期', align: 'center', class: 'bit-table-header font', value: 'djsj' },
      ]
      this.xzxzxxHeaders = [
        { text: '业务编号', align: 'center', class: 'bit-table-header font', value: 'ywbh' },
        { text: '业务大类名称', align: 'center', class: 'bit-table-header font', value: 'ywdl' },
        { text: '业务细类名称', align: 'center', class: 'bit-table-header font', value: 'ywxl' },
        { text: '坐落', align: 'center', class: 'bit-table-header font', value: 'zl' },
        { text: '限制/限制注销文号', align: 'center', class: 'bit-table-header font', value: 'xzwh' },
        { text: '被限制方', align: 'center', class: 'bit-table-header font', value: 'bzxr' },
        { text: '限制方', align: 'center', class: 'bit-table-header font', value: 'zxr' },
        { text: '申请执行人', align: 'center', class: 'bit-table-header font', value: 'sqzxr' },
        { text: '业务步骤', align: 'center', class: 'bit-table-header font', value: 'hdmc' },
        { text: '申请时间', align: 'center', class: 'bit-table-header font ', value: 'czsj', width: '117' },
        { text: '办结时间', align: 'center', class: 'bit-table-header font ', value: 'wcsj', width: '117' },
        { text: '限制/限制注销原因', align: 'center', class: 'bit-table-header font', value: 'xzyy' },
        { text: '业务发起者', align: 'center', class: 'bit-table-header font', value: 'czr' },
      ]
    }
    await this.initFn();
  },
  data() {
    return {
      uploadhxt: true,
      h_fbm: '',
      hxt_wjxh: '',
      hxt_zjlj: '',
      pdf_allurl: '',
      //户的房编码 目前 仅户型图上传使用
      colorToolH: 0,
      canClick: true,
      containerRefOffsetHeight: 0,
      tab: 'tab_info',
      show: false,
      tableShow: false,
      dyIndex: 0,
      wid: 0,
      hei: 0,
      isAllSelected: false,
      versionType: window.baseConfig.versionType,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      isCheckMore: false,
      rowStyleOption: {
        hoverHighlight: false,
      },
      allzd: [{ zdmc: '规划用途', zd: 'ghyt' }, { zdmc: '套内面积', zd: 'tnjzmj', dw: '㎡' }, { zdmc: '建筑面积', zd: 'jzmj', dw: '㎡' }, { zdmc: '分摊面积', zd: 'ftjzmj', dw: '㎡' }, { zdmc: '建筑结构', zd: 'jzjg' }, { zdmc: '房屋性质', zd: 'fwxz' }, { zdmc: '装修水平', zd: 'zxsp' }, { zdmc: '拟售单价', zd: 'nsdj', dw: '元/㎡' }, { zdmc: '拟售总价', zd: 'nszj', dw: '元' }, { zdmc: '成交单价', zd: 'cjdj', dw: '元/㎡', fn: (h) => { return (h.cjjg && +h.jzmj) ? (this.$bit.roundFun(h.cjjg / +h.jzmj, 2)) : ''; } }, { zdmc: '成交价格', zd: 'cjjg', dw: '元' }, { zdmc: '户型', zd: 'hx' }],
      showZD: [],
      showZDArr: ['ghyt'],
      lpbHeaders: [],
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
        { text: '交易流水号', align: 'center', class: 'bit-table-header font', value: 'jylsh' },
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
        { text: '限制/限制注销原因', align: 'center', class: 'bit-table-header font', value: 'xzyy' },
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
    };
  },
  created() {
    if(!this.showSelectMs){
      this.isCheckMore=true
    }
    this.allzd = [...this.allzdProp, ...this.allzd];
    if(!this.showinfo){
      this.allzd = [{ zdmc: '规划用途', zd: 'ghyt' }, { zdmc: '套内面积', zd: 'tnjzmj', dw: '㎡' }, { zdmc: '建筑面积', zd: 'jzmj', dw: '㎡' }, { zdmc: '分摊面积', zd: 'ftjzmj', dw: '㎡' }, { zdmc: '建筑结构', zd: 'jzjg' }, { zdmc: '房屋性质', zd: 'fwxz' },]
    }
    this.showZDArr = [...this.showZDArrProp, ...this.showZDArr];
  },
  methods: {
    //计算合并的单元格
    rowspanFn(h) {
      if (h.qsc == h.zhzhc) {
        return 1;
      } else if (h.qsc > 0 || (h.qsc < 0 && h.zhzhc < 0)) {
        return h.zhzhc - h.qsc + 1
      } else {
        return h.zhzhc - h.qsc
      }
    },
    //初始化
    async initFn() {
      console.log('楼盘表基础数据===',this.data)
      await this.$loading.show();
      this.zdShowFn(this.showZDArr);
      await this.ztJudgeFn();
      this.show = true;
      this.tableShow = false;
      let timer = setTimeout(async () => {
        clearTimeout(timer);
        this.wid = this.width;
        this.hei = this.height;
        if (this.wid < 250) {
          this.wid = this.$refs.bitLpb2ContainerRef.offsetWidth;
        }
        let hMaxNo = Math.ceil((+this.wid - (this.$bit.deviceType === 'Mobile' ? 70 : 100)) / 150);
        this.lpbHeaders.length = hMaxNo > this.data.dy[this.dyIndex].cHMaxNo ? hMaxNo : this.data.dy[this.dyIndex].cHMaxNo;
        this.colorToolH = this.$refs.colorRef.offsetHeight + this.$refs.toolRef.offsetHeight + this.$refs.titleRef.offsetHeight + 50;
        this.tableShow = true;
        await this.$loading.hide();
      }, 0)
    },
    async searchDetail(item) {
      if (this.versionType.indexOf('北海') != -1 && this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
        return false
      }
      console.log(item)
      await this.$http.post('/bms/search/pageSearch', {
        currPageNo: 1,
        pageSize: 15,
        cxqxlb: "dw",
        query: item.ywbh,
        zt: 1,
      }).then(async res => {
        if (res && res.rows && res.rows.length > 0) {
          this.goDetailFn1(res.rows[0])
        } else {
          await this.$http.post('/bms/search/pageSearch', {
            currPageNo: 1,
            pageSize: 15,
            cxqxlb: "dw",
            query: item.ywbh,
            zt: 0,
          }).then(async res => {
            if (res && res.rows && res.rows.length > 0) {
              this.goDetailFn1(res.rows[0])
            } else {
              this.$message.error('无法查询到业务！')
            }
          })
        }
      })
    },
    //详情
    async goDetailFn1(item) {
      console.log(item)
      await this.$loading.show();
      if (item.llywmc.indexOf('补证换证') != -1) {
        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('资金名录关联') != -1) {
        this.$bit.router.push('/zjjg_directory_relation', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('期转现') != -1) {
        this.$bit.router.push('/detail_qzx', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('账户管理') != -1) {
        this.$bit.router.push('/zhglDetail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('户新建') != -1) {
        this.$bit.router.push('/detail_zhxj', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('房屋权属查询证明') != -1) {
        this.$bit.router.push('/ownershipSearch', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('标注') != -1) {
        this.$bit.router.push('/detail_bz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('测绘成果备案') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('从业主体管理限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('从业主体管理解除限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('价格备案') != -1) {
        this.$bit.router.push('/detail_ysjgba', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }
      else {
        if (item.llywmc.indexOf('资金监管节点核定') != -1) {
          this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('出让国有建设用地使用权首次登记') != -1) {
          this.$bit.router.push('/detaile_tddj', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('解除合同退款') != -1) {
          this.$bit.router.push('/detail_qf_tk', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("资金监管冲正") != -1) {
          this.$bit.router.push('/fwcz_clf_cz', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房资金监管') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房资金监管退款') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房买卖更内容') != -1) {
          this.$bit.router.push('/fwmm_clf_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管协议') != -1) {
          this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管收款') != -1) {
          this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管付款') != -1) {
          this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('宗地更正') != -1 || item.llywmc.indexOf('幢更正') != -1 || item.llywmc.indexOf('项目更正') != -1) {
          await this.$loading.hide()
          this.$bit.router.push('/detail_gengzheng', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售方案新建') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售许可') != -1) {
          if (item.sjywmc.indexOf('单位管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格再会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
          else if (item.sjywmc.indexOf('项目管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('进度勘察') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('预售许可变更') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } /* else if (item.sjywmc.indexOf('预售许可新建') != -1 && this.versionType.indexOf('盐城') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_ycysxk', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } */
          else {
            this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        } else if (item.llywmc.indexOf('预售方案') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('建设进度查勘') != -1) {
          this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('幢价格会商') != -1) {
          this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源委托注销') != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源发布注销') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('现售许可') != -1) {
          this.$bit.router.push('/detailXian_Shou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("房源委托") != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源发布') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源复核') != -1) {
          this.$bit.router.push('/fwfh_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('单位新建') != -1) {
          this.$bit.router.push('/ctt/res/ndw/yw/detail', {
            ywbh: item.ywbh,
            ywdl: 6518,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户变更') != -1) {
          this.$bit.router.push('/ctt/res/h/change', {
            ywbh: item.ywbh,
            ywdl: 6718,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户拆分') != -1) {
          this.$bit.router.push('/ctt/res/h/split', {
            ywbh: item.ywbh,
            ywdl: 6728,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户合并') != -1) {
          this.$bit.router.push('/ctt/res/h/merge', {
            ywbh: item.ywbh,
            ywdl: 6723,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢变更') != -1) {
          this.$bit.router.push('/ctt/res/zh1/change', {
            ywbh: item.ywbh,
            ywdl: 6668,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢拆分') != -1) {
          this.$bit.router.push('/ctt/res/zh1/split', {
            ywbh: item.ywbh,
            ywdl: 6678,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢合并') != -1) {
          this.$bit.router.push('/ctt/res/zh1/merge', {
            ywbh: item.ywbh,
            ywdl: 6673,
            ywxh: item.hddyxh,
          }, true)
        } else {
          if (this.$bit.isStaffFn(item, item) === '是') {
            if (this.versionType.indexOf('重庆') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else {
              this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh })
            }
          } else if (((item.xgrdwjs && item.xgrdwjs.indexOf('经纪企业') != -1) || (item.xgr && item.xgr.yd_xgr && item.xgr.yd_xgr.dwlb.indexOf('经纪企业') != -1)) && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('体验区') != -1 || this.versionType.indexOf('连云港') != -1 || this.versionType.indexOf('延安') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else {
              this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }
          } else if (item.llywmc.indexOf('现房') != -1) {
            this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('期房') != -1) {
            this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('存量房') != -1) {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('体验区') != -1 || this.versionType.indexOf('连云港') != -1 || this.versionType.indexOf('延安') != -1) {
              if (item.sjywmc.indexOf('抵(抵押)') > 0) {
                if (this.versionType.indexOf('重庆') != -1) {
                  this.$bit.router.push('/detail_diya', { ywbh: item.ywbh, ywxh: item.hddyxh });
                } else {
                  this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }
              }
              if (item.sjywmc.indexOf('存量房买卖合同注销') >= 0 || item.sjywmc.indexOf('存量房买卖注销') >= 0 || item.sjywmc.indexOf('存量房买卖抵(买卖)') >= 0 || item.sjywmc.indexOf('存量房转移（买卖）') >= 0) {
                this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
              } else {
                this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
              }
            } else {
              this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }
          } else {
            this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        }
      }
    },
    //详情
    async goDetailFn(item) {
      if (this.versionType.indexOf('北海') != -1 && this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
        if (item.llywmc.indexOf('测绘成果备案') != -1) {
          this.$bit.router.push('/xxuploads', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        }
        return false
      }
      console.log(item)
      await this.$loading.show();
      if (item.llywmc.indexOf('补证换证') != -1) {
        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (item.llywmc.indexOf('资金名录关联') != -1) {
        this.$bit.router.push('/zjjg_directory_relation', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (item.llywmc.indexOf('期转现') != -1) {
        this.$bit.router.push('/detail_qzx', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('账户管理') != -1) {
        this.$bit.router.push('/zhglDetail', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('户新建') != -1) {
        this.$bit.router.push('/detail_zhxj', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (item.llywmc.indexOf('房屋权属查询证明') != -1) {
        this.$bit.router.push('/ownershipSearch', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (item.llywmc.indexOf('标注') != -1) {
        this.$bit.router.push('/detail_bz', { ywbh: item.ywbh, ywxh: item.ywdyxh });
      } else if (item.llywmc.indexOf('测绘成果备案') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.ywdyxh });
      } else if (item.llywmc.indexOf('从业主体管理限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (item.llywmc.indexOf('从业主体管理解除限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      } else if (item.llywmc.indexOf('价格备案') != -1) {
        this.$bit.router.push('/detail_ysjgba', { ywbh: item.ywbh, ywxh: item.ywdyxh })
      }
      else {
        if (item.llywmc.indexOf('资金监管节点核定') != -1) {
          this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('出让国有建设用地使用权首次登记') != -1) {
          this.$bit.router.push('/detaile_tddj', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.sjywmc.indexOf('解除合同退款') != -1) {
          this.$bit.router.push('/detail_qf_tk', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf("资金监管冲正") != -1) {
          this.$bit.router.push('/fwcz_clf_cz', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('存量房资金监管') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('存量房资金监管退款') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('存量房买卖更内容') != -1) {
          this.$bit.router.push('/fwmm_clf_bg', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('资金监管协议') != -1) {
          this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('资金监管收款') != -1) {
          this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('资金监管付款') != -1) {
          this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('宗地更正') != -1 || item.llywmc.indexOf('幢更正') != -1 || item.llywmc.indexOf('项目更正') != -1) {
          await this.$loading.hide()
          this.$bit.router.push('/detail_gengzheng', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('预售方案新建') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('预售许可') != -1) {
          if (item.sjywmc.indexOf('单位管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } else if (item.sjywmc.indexOf('价格会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } else if (item.sjywmc.indexOf('价格再会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          }
          else if (item.sjywmc.indexOf('项目管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } else if (item.sjywmc.indexOf('进度勘察') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } else if (item.sjywmc.indexOf('预售许可变更') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_bg', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } /* else if (item.sjywmc.indexOf('预售许可新建') != -1 && this.versionType.indexOf('盐城') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_ycysxk', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } */
          else {
            this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          }
        } else if (item.llywmc.indexOf('预售方案') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('建设进度查勘') != -1) {
          this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('幢价格会商') != -1) {
          this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('房源委托注销') != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('房源发布注销') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('现售许可') != -1) {
          this.$bit.router.push('/detailXian_Shou', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf("房源委托") != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('房源发布') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('房源复核') != -1) {
          this.$bit.router.push('/fwfh_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
        } else if (item.llywmc.indexOf('单位新建') != -1) {
          this.$bit.router.push('/ctt/res/ndw/yw/detail', {
            ywbh: item.ywbh,
            ywdl: 6518,
            ywxh: item.ywdyxh,
          }, true)
        } else if (item.llywmc.indexOf('户变更') != -1) {
          this.$bit.router.push('/ctt/res/h/change', {
            ywbh: item.ywbh,
            ywdl: 6718,
            ywxh: item.ywdyxh,
          }, true)
        } else if (item.llywmc.indexOf('户拆分') != -1) {
          this.$bit.router.push('/ctt/res/h/split', {
            ywbh: item.ywbh,
            ywdl: 6728,
            ywxh: item.ywdyxh,
          }, true)
        } else if (item.llywmc.indexOf('户合并') != -1) {
          this.$bit.router.push('/ctt/res/h/merge', {
            ywbh: item.ywbh,
            ywdl: 6723,
            ywxh: item.ywdyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢变更') != -1) {
          this.$bit.router.push('/ctt/res/zh1/change', {
            ywbh: item.ywbh,
            ywdl: 6668,
            ywxh: item.ywdyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢拆分') != -1) {
          this.$bit.router.push('/ctt/res/zh1/split', {
            ywbh: item.ywbh,
            ywdl: 6678,
            ywxh: item.ywdyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢合并') != -1) {
          this.$bit.router.push('/ctt/res/zh1/merge', {
            ywbh: item.ywbh,
            ywdl: 6673,
            ywxh: item.ywdyxh,
          }, true)
        } else {
          if (this.$bit.isStaffFn(item, item) === '是') {
            if (this.versionType.indexOf('重庆') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
            } else {
              this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.ywdyxh })
            }
          } else if (((item.xgrdwjs && item.xgrdwjs.indexOf('经纪企业') != -1) || (item.xgr && item.xgr.yd_xgr && item.xgr.yd_xgr.dwlb.indexOf('经纪企业') != -1)) && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('体验区') != -1 || this.versionType.indexOf('连云港') != -1 || this.versionType.indexOf('延安') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
            } else {
              this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.ywdyxh });
            }
          } else if (item.llywmc.indexOf('现房') != -1) {
            this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } else if (item.llywmc.indexOf('期房') != -1) {
            this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          } else if (item.llywmc.indexOf('存量房') != -1) {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('体验区') != -1 || this.versionType.indexOf('连云港') != -1 || this.versionType.indexOf('延安') != -1) {
              if (item.sjywmc.indexOf('抵(抵押)') > 0) {
                if (this.versionType.indexOf('重庆') != -1) {
                  this.$bit.router.push('/detail_diya', { ywbh: item.ywbh, ywxh: item.ywdyxh });
                } else {
                  this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywdyxh });
                }
              }
              if (item.sjywmc.indexOf('存量房买卖合同注销') >= 0 || item.sjywmc.indexOf('存量房买卖注销') >= 0 || item.sjywmc.indexOf('存量房买卖抵(买卖)') >= 0 || item.sjywmc.indexOf('存量房转移（买卖）') >= 0) {
                this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.ywdyxh });
              } else {
                this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywdyxh });
              }
            } else {
              this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywdyxh });
            }
          } else {
            this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywdyxh });
          }
        }
      }
    },
    //上传户型图PDF
    uploadFilePdf(e) {
      let pdfBase64 = ''
      let file = Array.from(e.target.files)[0];
      let type = file.type.split('/')[1]
      if (type == 'pdf') {
        let reader = new FileReader()
        reader.readAsDataURL(file)
        const that = this
        reader.onload = async function () {
          pdfBase64 = this.result.split(',')[1]
          await that.$http.post('/v2/business/bdc/house/uploadFwHxt', {
            fbm: that.h_fbm ? that.h_fbm : '',
            bdcdhh: that.dialogInfoHistory.info.fwxx[0].djdydm ? that.dialogInfoHistory.info.fwxx[0].djdydm : '',
            hxt: pdfBase64
          }).then(res => {
            if (res.wjxh && res.zjlj) {
              //上传成功之后 取消掉上传 按钮 改为可以预览的PDF 
              that.uploadhxt = false
              that.hxt_wjxh = res.wjxh
              that.hxt_zjlj = res.zjlj
              that.pdf_allurl = encodeURIComponent(window.baseConfig.baseUrl + `/file/download?id=${that.hxt_wjxh}`)
            }
          })
        }
      } else {
        this.$message.error('仅支持上传PDF格式文件.014MDX')
      }
    },
    //删除户型图通过文件序号
    deleteByWjxh(data) {
      if (data) {//表示文件删除成功
        this.uploadhxt = true
      } ``
    },
    //字段显示
    zdShowFn(e) {
      if (e && e.length > 0) {
        let lsArr = [];
        e.forEach(val => {
          for (let item of this.allzd) {
            if (item.zd === val) {
              lsArr.push(item);
              break;
            }
          }
        })
        this.showZD = [...lsArr];
      } else {
        this.showZD = [];
      }
    },
    //单元的切换
    async dyIndexFn(type) {
      let resultIndex = this.dyIndex;
      if (type === 'add') {
        resultIndex++;
      } else if (type === 'sub') {
        resultIndex--;
      }
      if (resultIndex >= 0 && resultIndex < this.data.dy.length && resultIndex !== this.dyIndex) {
        this.dyIndex = resultIndex;
      }
      await this.initFn();
    },
    //全选
    async selectAllFn(e) {
      this.data.dy.forEach(dy => {
        dy.c.forEach(c => {
          c.h.forEach(h => {
			  if (h && h.canSelect === true) {
			    h.sfyx = this.isAllSelected === '1' ? '1' : '0';
			  }
          })
        })
      })
      await this.ztJudgeFn();
    },
    //户点击
    async hClickFn(h) {
      console.log('h Click')
      console.log(h)
      //20230606 邢台 有房家庭/有房单位 不能点击房屋查看详细信息
      //20230606 北海  资规/审批/有房家庭/有房单位 不能点击房屋查看详细信息
      this.h_fbm = h.fbm
      if (this.canClick && this.isCheckMore && h.canSelect === true) {
        if(h.sfyx == undefined||h.sfyx==null||h.sfyx==''){
          h.sfyx = '1'
        }else{
          h.sfyx = h.sfyx == '1' ? '0' : '1';
        }
        
        //北海期房限制新建添加状态响应
        this.$emit("changehouse", h)
        await this.ztJudgeFn();
      } else {
        if (this.versionType.indexOf('邢台') != -1 && (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1 || this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1)) {
          return false;
        } else if (this.versionType.indexOf('北海') != -1 && (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1 || this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1)) {
          return false;
        }
        if (this.bitemit) {
          this.$emit('hClick', h);
        } else {
          await this.getHInfoAndHistoryFn(h);
          await this.selectHouseHxt()
        }
      }
    },
    //层点击
     async cClickFn(c) {
      return;
      // 必须在选择模式下且允许点击
      if (!this.isCheckMore || !this.canClick) return;

      // 1. 判断当前层是否已全选
      let isAllSelected = true;
      let hasSelectable = false;

      if (c.h && c.h.length > 0) {
        c.h.forEach(h => {
          // 只处理有效的数据且允许被选择的房屋
          if (h && h.canSelect === true) {
            hasSelectable = true;
            if (h.sfyx !== '1') {
              isAllSelected = false;
            }
          }
        });
      }

      // 如果该层没有可操作的房屋，直接返回
      if (!hasSelectable) return;

      // 2. 确定目标状态：如果当前已全选，则改为不选('0')；否则改为全选('1')
      const targetState = isAllSelected ? '0' : '1';

      // 3. 批量修改状态
      c.h.forEach(h => {
        if (h && h.canSelect === true) {
          h.sfyx = targetState;
        }
      });

      // 4. 触发全局状态判断（更新全选按钮状态）
      await this.ztJudgeFn();
    },

    // 单元点击 (表头点击) - 选中/取消选中 当前单元所有可操作房屋
    async dyClickFn(dy) {
      return;
      // 必须在选择模式下且允许点击
      if (!this.isCheckMore || !this.canClick) return;

      // 1. 判断当前单元是否已全选
      let isAllSelected = true;
      let hasSelectable = false;

      if (dy && dy.c && dy.c.length > 0) {
        dy.c.forEach(c => {
          if (c.h && c.h.length > 0) {
            c.h.forEach(h => {
              if (h && h.canSelect === true) {
                hasSelectable = true;
                if (h.sfyx !== '1') {
                  isAllSelected = false;
                }
              }
            });
          }
        });
      }

      // 如果该单元没有可操作的房屋，直接返回
      if (!hasSelectable) return;

      // 2. 确定目标状态
      const targetState = isAllSelected ? '0' : '1';

      // 3. 批量修改状态
      dy.c.forEach(c => {
        if (c.h && c.h.length > 0) {
          c.h.forEach(h => {
            if (h && h.canSelect === true) {
              h.sfyx = targetState;
            }
          });
        }
      });

      // 4. 更新单元头部的选中样式（对应模板中的 :class="{ dyselect: ... }"）
      // 注意：这里需要确保 data.dy[dyIndex] 对象是响应式的，Vue 2中直接赋值属性通常没问题，
      // 如果 dy 是数组里的对象，Vue 能够检测到内部属性的变化
      dy.sfyx = targetState;

      // 5. 触发全局状态判断
      await this.ztJudgeFn();
    },
    //状态判断
    async ztJudgeFn() {
      await this.$loading.show();
      let isAllSelected = true;
      let hasSelected = 0;
      this.data.dy.forEach(dy => {
        dy.c.forEach(c => {
          c.h.forEach(h => {
            if (h && h.canSelect === true) {
              if (h.sfyx != '1') {
                isAllSelected = false;
              } else if (h.sfyx == '1') {
                hasSelected++;
              }
            }
          })
        })
      })
      if (isAllSelected && hasSelected > 0) {
        this.isAllSelected = '1';
      } else {
        this.isAllSelected = false;
      }
      await this.$loading.hide();
    },
    //查询房屋户型图PDF
    async selectHouseHxt() {
      await this.$http.post('/v2/business/bdc/house/queryFwHxt', {
        fbm: this.h_fbm ? this.h_fbm : '',
        bdcdhh: (this.dialogInfoHistory.info.fwxx && this.dialogInfoHistory.info.fwxx[0].djdydm) ? this.dialogInfoHistory.info.fwxx[0].djdydm : ''
      }).then(res => {
        console.log(res)
        if (res.length > 0) {
          if (res[0].wjxh && res[0].zjlj) {
            this.uploadhxt = false
            this.hxt_wjxh = res[0].wjxh
            this.hxt_zjlj = res[0].zjlj
            this.pdf_allurl = encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${this.hxt_wjxh}`)
          }
        } else {
          this.uploadhxt = true
        }
      })
    },
    //获取房屋的信息和历史
    async getHInfoAndHistoryFn(h) {
	  let ywxh = ''
	  if(this.$route.query.ywxh){
		  ywxh = this.$route.query.ywxh;
	  }
      let jzhwzht = ''
      if(h.jzhwzht){
        jzhwzht = h.jzhwzht
      }else{
        jzhwzht = this.jzhwzht
      }
      await this.$loading.show();
      this.$http.all([this.$http.post('/v2/business/getTransactionInfo', { hdjdydm: h.hdjdydm, fbm: h.fbm, ywxh:ywxh}, { bitload: false }), this.$http.post('/businesslpb/getlpbfwxx', {jzhwzht:jzhwzht, fbm: h.fbm, hdjdydm: h.hdjdydm, ywxh:ywxh}, { bitload: false })]).then(async res => {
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
    //处理选择的房屋信息
    dealHDataFn() {
      let returnData = [];
      this.data.dy.forEach(dy => {
        dy.c.forEach(c => {
          c.h.forEach(h => {
            let ysH = Object.assign({}, h);
            let hObj = {
              ...ysH
            }
            if (h.sfyx == '1') {
              returnData.push(hObj)
            }
          })
        })
      })
      return returnData;
    },
    //查看合同
    async htbhClickFn(item) {
      if (item.htbh != '' && item.htbh != null) {
        let url = '';
        await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.htbh.replace('YS', '') }).then(async res => {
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
  }
};
</script>
<style lang="scss" scoped>
.upload-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  .info-file {
    padding: 12px;
    height: 126px;
    box-sizing: border-box;
    position: relative;
    .input {
      position: absolute;
      z-index: 1;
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
      cursor: pointer;
      img {
        width: 100px;
        height: 100px;
      }
      .file-title {
        position: absolute;
        bottom: -30px;
        left: -10px;
        height: 30px;
        text-align: center;
        font-size: 16px;
        line-height: 30px;
        width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;

        margin-left: 10px;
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
.bit-lpb2-container {
  position: relative;
  width: 100%;
}
.bit-lpb2-color {
  padding: 5px 2px;
  .color-div {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: wrap;
    .color-div-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 3px;
      .color-div-item-l {
        min-width: 80px;
        font-size: 14px;
        text-align: right;
      }
      .color-div-item-span {
        display: inline-block;
        flex: 1;
        height: 30px;
        border-radius: 3px;
        margin-left: 3px;
        &.wql {
          background-color: #eae9e8;
        }
        &.syq {
          background-color: #abf1ca;
        }
        &.dyq {
          background-color: #ffe67b;
        }
        &.yyq {
          background-color: #7bb3f7;
        }
        &.xzq {
          background-color: #fe9680;
        }
      }
    }
  }
}
.bit-lpb2-tool {
  padding: 0 10px;
  padding-top: 10px;
  .bit-lpb2-tool-1 {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: nowrap;
    line-height: 26px;
    padding-bottom: 5px;
  }
  .bit-lpb2-tool-2 {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    flex-wrap: nowrap;
  }
}
.lpb-div-title {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 40px;
  border: 1px solid #f1f2f3;
  font-size: 15px;
  box-sizing: border-box;
  border-radius: 5px;
}
.lpb-div-top {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background-color: rgb(241, 242, 243);
  .l {
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-right: 1px solid #fff;
    border-bottom: 1px solid #fff;
    //cursor: pointer;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    &.dyselect {
      background-color: #1976d2 !important;
      color: #fff;
    }
  }
  .r {
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1px solid #fff;
    overflow: hidden;
    .r-t {
      width: 180px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}
@media screen and (max-width: 319px) {
  .bit-lpb2-color {
    .color-div {
      .color-div-item {
        min-width: 100% !important;
      }
    }
  }
}
@media screen and (min-width: 319px) {
  .bit-lpb2-color {
    .color-div {
      .color-div-item {
        min-width: 50% !important;
      }
    }
  }
}
@media screen and (min-width: 449px) {
  .bit-lpb2-color {
    .color-div {
      .color-div-item {
        min-width: 33.32% !important;
      }
    }
  }
}
@media screen and (min-width: 700px) {
  .bit-lpb2-color {
    .color-div {
      .color-div-item {
        min-width: 25% !important;
      }
    }
  }
}
@media screen and (min-width: 900px) {
  .bit-lpb2-color {
    .color-div {
      .color-div-item {
        &.all {
          min-width: 90px !important;
        }
        min-width: 160px !important;
      }
    }
    &.small {
      .color-div {
        .color-div-item {
          &.all {
            min-width: 90px !important;
          }
          min-width: 128px !important;
        }
      }
    }
  }
}

</style>
