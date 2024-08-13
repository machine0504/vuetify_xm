<template>
  <div class="page-detail" ref="pageDetail" v-if="!isLoad">
    <v-tabs
      ref="bitTabs"
      v-model="tab"
      class="bit-tabs"
      dark
      center-active
      :centered="false"
      :grow="false"
      :prev-icon="undefined"
      :next-icon="undefined"
      v-if="ywbh"
    >
      <template>
        <v-tab :href="`#tab_hd_1`">
          <span>业务</span>
          <span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
        </v-tab>
        <v-tab-item :value="`tab_hd_1`">
          <div class="modules-content">
            <v-card outlined>
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input
                      disabled
                      auto-grow
                      label="业务编号"
                      v-model="ywbh"
                    ></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input
                      disabled
                      auto-grow
                      label="业务大类名称"
                      value="房屋权属证明查询"
                    ></bit-input>
                  </v-col>
                  <v-col
                    class="pa-0 px-2"
                    cols="12"
                    sm="12"
                    md="6"
                    lg="4"
                    v-if="versionType.indexOf('铜陵') >= 0"
                  >
                    <bit-select
                      label="查询用途"
                      :items="items"
                      :disabled="disabled"
                      item-text="text"
                      item-value="value"
                      v-model="cxyt"
                    ></bit-select>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('宝鸡')>=0">
                      <bit-select required label="查询范围" :items="rangeArr" :disabled="disabled" item-text="dickey" item-value="dickey" v-model="cxfw"></bit-select>
                    </v-col> -->
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </v-tab-item>
      </template>
      <template>
        <v-tab :href="`#tab_yd_gr_1`">
          <span>被查询人</span>
          <span class="bit-hidden">{{ initTabFn(`tab_yd_gr_1`) }}</span>
        </v-tab>
        <v-tab-item :value="`tab_yd_gr_1`">
          <v-row>
            <v-col
              class="pa-0 px-2"
              cols="12"
              sm="12"
              md="12"
              lg="12"
              v-if="!isSelf"
            >
              <div style="float: right">
                <v-btn
                  class="add-btn px-0"
                  depressed
                  text
                  color="primary"
                  @click="
                    () => {
                      isShow = true;
                    }
                  "
                  style="margin-right: 5px"
                  v-if="!disabled"
                >
                  上传身份证添加
                </v-btn>
                <v-tooltip top>
                  <template v-slot:activator="{ on, attrs }">
                <v-btn
                  class="add-btn px-0"
                  depressed
                  color="success"
                  v-bind="attrs" v-on="on"
                  @click="searchJy"
                  style="margin-right: 5px"
                  v-if="!disabled"
                  size="small"
                >
                查询
                </v-btn>
                  </template>
                  <span>查询房屋交易历史</span>
                </v-tooltip>
                <v-tooltip top>
                  <template v-slot:activator="{ on, attrs }">
                <v-btn
                  class="add-btn px-0"
                  depressed
                  color="error"
                  v-bind="attrs" v-on="on"
                  @click="deleteJy"
                  style="margin-right: 5px"
                  v-if="!disabled"
                  size="small"
                >
                删除
                </v-btn>
                  </template>
                  <span>删除房屋查询结果</span>
                </v-tooltip>
                <v-btn
                  title="添加被查询人"
                  class="add-btn px-0"
                  depressed
                  text
                  color="primary"
                  @click="addFn"
                  style="margin-right: 5px"
                  v-if="!disabled"
                >
                  <v-icon size="36">mdi-plus-circle</v-icon>
                </v-btn>
              </div>
            </v-col>
          </v-row>
          <v-form ref="tab_yd_gr_1" style="width: 100%">
            <template v-for="(gr, index) in jd_gr">
              <v-col
                class="pa-0 px-2"
                cols="12"
                sm="12"
                md="12"
                lg="12"
                :key="'index_gr' + index"
              >
                <bit-title
                  :title="isSelf ? '被查询人' : `被查询人` + (+index + 1)"
                >
                  <template slot="btn" v-if="!disabled">
                    <div class="tool-btn-div">
                      <template>
                        <v-btn
                          title="移除"
                          class="del-btn px-0"
                          depressed
                          text
                          color="error"
                          @click="delFn(gr)"
                          v-if="!isSelf"
                        >
                          <v-icon size="36">mdi-minus-circle</v-icon>
                        </v-btn>
                      </template>
                    </div>
                  </template>
                </bit-title>
                <v-row class="pa-0 ma-0 mb-2">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                      required
                      auto-grow
                      label="查询类型"
                      v-model="gr.cxtype"
                      :items="typeArr"
                      :disabled="disabled || gr.zjhm == grInfo.zjhm"
                      itemValue="dickey"
                      itemText="dicvalue"
                      :rules="formRules.NOEmpty"
                    ></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input
                      :required="gr.cxtype == '单位' ? true : false"
                      auto-grow
                      label="名称"
                      v-model="gr.grqch"
                      :rules="gr.cxtype == '单位' ? formRules.NOEmpty : []"
                      :disabled="disabled || gr.zjhm == grInfo.zjhm"
                    ></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                      required
                      auto-grow
                      label="证件名称"
                      v-model="gr.zjlb"
                      :items="tempSelectList.zjzl_ty"
                      :disabled="disabled || gr.zjhm == grInfo.zjhm"
                      itemValue="dickey"
                      itemText="dicvalue"
                      :rules="formRules.NOEmpty"
                    ></bit-select>
                  </v-col>
                  <template v-if="gr.zjlb == '居民身份证'">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :required="gr.cxtype == '个人' ? true : false"
                        auto-grow
                        label="证件号码"
                        v-model="gr.zjhm"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                        :rules="gr.cxtype == '个人' ? zjhmRules : []"
                      ></bit-input>
                    </v-col>
                  </template>
                  <template v-else>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :required="gr.cxtype == '个人' ? true : false"
                        auto-grow
                        label="证件号码"
                        v-model="gr.zjhm"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                        :rules="gr.cxtype == '个人' ? formRules.NOEmpty : []"
                      ></bit-input>
                    </v-col>
                  </template>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select
                        required
                        auto-grow
                        label="关系"
                        v-model="gr.grlb"
                        :items="relationshipArr"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                        itemValue="dickey"
                        itemText="dicvalue"
                        :rules="formRules.NOEmpty"
                      ></bit-select>
                    </v-col> -->
                </v-row>
              </v-col>
            </template>
          </v-form>
          <div class="yewu-box" v-if="searchJyList">
            <div class="result-area" ref="resultRef">
              <v-data-table
                class="bit-table-2"
                :headers="headers"
                :items="listData"
                hide-default-footer
                fixed-header
                disable-pagination
                :height="resultRefH - 1"
                disable-filtering
                disable-sort
              >
                <!-- 业务编号跳转 -->
                <template v-slot:item="{ item }">
                  <tr
                    :class="{ 'select-row': isItemSelected == item.fwzl }"
                    @click="handleSelect(item)"
                  >
                    <td v-for="header in headers" :key="header.value">
                      <div v-if="header.value != 'fwzl'">
                        {{ item[header.value] }}
                      </div>
                      <div v-if="header.value == 'fwzl'">
                        <span
                          style="cursor: pointer; color: #1976d2"
                          @click="goYwDetail(item)"
                          >{{ item.fwzl }}</span
                        >
                      </div>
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
            <v-dialog
              v-model="dialogInfoHistory.show"
              persistent
              scrollable
              max-width="80%"
              content-class="bit_info_dialog"
            >
              <div class="bit_dialog_info_container" ref="containerRef">
                <div class="bit_dialog_info_tabs">
                  <v-tabs
                    v-model="dialogtab"
                    class="bit-tabs"
                    dark
                    center-active
                    :centered="false"
                    :grow="false"
                    :prev-icon="undefined"
                    :next-icon="undefined"
                  >
                    <!-- 房屋信息 -->
                    <template>
                      <v-tab :href="`#tab_fwxx`">
                        <span>房屋信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_fwxx`" style="padding: 0">
                        <template>
                          <v-card outlined style="border: none" class="px-3">
                            <template
                              v-for="(fwxx, index) in dialogInfoHistory.info
                                .fwxx"
                            >
                              <v-card
                                outlined
                                class="mt-2 mb-3"
                                :key="'ysxx_' + index"
                              >
                                <v-card-text class="pa-1 pb-3 pt-0">
                                  <v-row class="pa-0 ma-0">
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="房屋坐落"
                                        v-model="fwxx.fwzl"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="不动产单元号"
                                        v-model="fwxx.djdydm"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="房编码"
                                        v-model="fwxx.fbm"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="单元"
                                        v-model="fwxx.dy"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="房号"
                                        v-model="fwxx.fh"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="起始层"
                                        v-model="fwxx.qsc"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="终止层"
                                        v-model="fwxx.zhzhc"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="名义层"
                                        v-model="fwxx.mylc"
                                      ></bit-input>
                                    </v-col>
                                    <!-- //差起始层 终止层 名义层 -->
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="规划用途"
                                        v-model="fwxx.fwyt"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <template
                                        v-if="versionType.indexOf('北海') >= 0"
                                      >
                                        <bit-input
                                          v-if="fwxx.ycjzmj"
                                          disabled
                                          auto-grow
                                          label="建筑面积"
                                          v-model="fwxx.ycjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                        <bit-input
                                          v-else
                                          disabled
                                          auto-grow
                                          label="建筑面积"
                                          v-model="fwxx.scjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                      </template>
                                      <bit-input
                                        v-else
                                        disabled
                                        auto-grow
                                        label="预测建筑面积"
                                        v-model="fwxx.ycjzmj"
                                        suffix="㎡"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <template
                                        v-if="versionType.indexOf('北海') >= 0"
                                      >
                                        <bit-input
                                          v-if="fwxx.yctnjzmj"
                                          disabled
                                          auto-grow
                                          label="套内面积"
                                          v-model="fwxx.yctnjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                        <bit-input
                                          v-else
                                          disabled
                                          auto-grow
                                          label="套内面积"
                                          v-model="fwxx.sctnjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                      </template>
                                      <bit-input
                                        v-else
                                        disabled
                                        auto-grow
                                        label="其中套内面积(预测)"
                                        v-model="fwxx.yctnjzmj"
                                        suffix="㎡"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <template
                                        v-if="versionType.indexOf('北海') >= 0"
                                      >
                                        <bit-input
                                          v-if="fwxx.ycgtjzmj"
                                          disabled
                                          auto-grow
                                          label="分摊面积"
                                          v-model="fwxx.ycgtjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                        <bit-input
                                          v-else
                                          disabled
                                          auto-grow
                                          label="分摊面积"
                                          v-model="fwxx.scgtjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                      </template>
                                      <bit-input
                                        v-else
                                        disabled
                                        auto-grow
                                        label="其中共摊面积(预测)"
                                        v-model="fwxx.ycgtjzmj"
                                        suffix="㎡"
                                      ></bit-input>
                                    </v-col>
                                    <!-- 20230711 除去北海显示实测 -->
                                    <template
                                      v-if="versionType.indexOf('北海') == -1"
                                    >
                                      <v-col
                                        class="pa-0 px-2"
                                        cols="12"
                                        sm="12"
                                        md="6"
                                        lg="6"
                                      >
                                        <bit-input
                                          disabled
                                          auto-grow
                                          label="实测建筑面积"
                                          v-model="fwxx.scjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                      </v-col>
                                      <v-col
                                        class="pa-0 px-2"
                                        cols="12"
                                        sm="12"
                                        md="6"
                                        lg="6"
                                      >
                                        <bit-input
                                          disabled
                                          auto-grow
                                          label="其中套内面积(实测)"
                                          v-model="fwxx.sctnjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                      </v-col>
                                      <v-col
                                        class="pa-0 px-2"
                                        cols="12"
                                        sm="12"
                                        md="6"
                                        lg="6"
                                      >
                                        <bit-input
                                          disabled
                                          auto-grow
                                          label="其中共摊面积(实测)"
                                          v-model="fwxx.scgtjzmj"
                                          suffix="㎡"
                                        ></bit-input>
                                      </v-col>
                                    </template>

                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="建筑结构"
                                        v-model="fwxx.jzjg"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="房屋性质"
                                        v-model="fwxx.fwxz"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="装修水平"
                                        v-model="fwxx.zxsp"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="层高"
                                        v-model="fwxx.cg"
                                        suffix="㎡"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="朝向"
                                        v-model="fwxx.chx"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="户型"
                                        v-model="fwxx.hx"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="房屋类型"
                                        v-model="fwxx.fwlx"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="土地用途"
                                        v-model="fwxx.tdyt"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="土地面积"
                                        v-model="fwxx.zdmj"
                                        suffix="㎡"
                                      ></bit-input>
                                    </v-col>

                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="土地使用起始日期"
                                        v-model="fwxx.qsrq"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="土地使用终止日期"
                                        v-model="fwxx.zzrq"
                                      ></bit-input>
                                    </v-col>

                                    <!-- <v-col v-if="versionType.indexOf('北海')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                                                                    <bit-input disabled auto-grow label="房屋分层分户图" v-model="fwxx.fcfht" suffix="㎡"></bit-input>
                                                                </v-col> -->
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="未封闭阳台数"
                                        v-model="fwxx.wfbyts"
                                        suffix="㎡"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      v-if="versionType.indexOf('北海') >= 0"
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="封闭阳台数"
                                        v-model="fwxx.fbyts"
                                        suffix="㎡"
                                      ></bit-input>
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
                    <template
                      v-if="
                        !(
                          versionType.indexOf('北海') != -1 &&
                          grInfo.dwinfo.dwlb.indexOf('审批') != -1
                        )
                      "
                    >
                      <v-tab :href="`#tab_fwyw`">
                        <span>房屋业务</span>
                      </v-tab>
                      <v-tab-item :value="`tab_fwyw`" style="padding: 0">
                        <v-data-table
                          :height="containerRefOffsetHeight - 107 + 'px'"
                          class="bit-table"
                          :headers="fwywHeaders"
                          :items="dialogInfoHistory.info.fwyw"
                          :mobile-breakpoint="959"
                          hide-default-footer
                          fixed-header
                          disable-pagination
                          disable-filtering
                          disable-sort
                        >
                          <template v-slot:item.zt="{ item }">
                            <span>{{ item.zt == 1 ? "是" : "否" }}</span>
                          </template>
                          <template v-slot:item.ywbh="{ item }">
                            <span>{{ item.ywbh }}</span>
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
                    <template v-if="versionType.indexOf('北海') == -1">
                      <v-tab :href="`#tab_jgbaxx`">
                        <span>价格备案信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_jgbaxx`" style="padding: 0">
                        <template>
                          <v-card outlined style="border: none" class="px-3">
                            <template
                              v-for="(jgbaxx, index) in dialogInfoHistory.info
                                .jgbaxx"
                            >
                              <v-card
                                outlined
                                class="mt-2 mb-3"
                                :key="'ysxx_' + index"
                              >
                                <v-card-text class="pa-1 pb-3 pt-0">
                                  <v-row class="pa-0 ma-0">
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="拟售单价"
                                        v-model="jgbaxx.nsdj"
                                        suffix="元/㎡"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="其中毛坯备案价"
                                        v-model="jgbaxx.mpbajj"
                                        suffix="元/㎡"
                                      ></bit-input>
                                    </v-col>
                                    <v-col
                                      class="pa-0 px-2"
                                      cols="12"
                                      sm="12"
                                      md="6"
                                      lg="6"
                                    >
                                      <bit-input
                                        disabled
                                        auto-grow
                                        label="其中装修备案价"
                                        v-model="jgbaxx.zxbajg"
                                        suffix="元/㎡"
                                      ></bit-input>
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
                    <template v-if="versionType.indexOf('北海') == -1">
                      <v-tab :href="`#tab_fwjyxx`">
                        <span>商品房交易信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_fwjyxx`" style="padding: 0">
                        <v-data-table
                          :height="containerRefOffsetHeight - 107 + 'px'"
                          class="bit-table"
                          :headers="fwjyxxHeaders"
                          :items="dialogInfoHistory.info.fwjyxx"
                          :mobile-breakpoint="959"
                          hide-default-footer
                          fixed-header
                          disable-pagination
                          disable-filtering
                          disable-sort
                        >
                          <!-- 点击合同编号可查看 -->
                          <template v-slot:item.htbh="{ item }">
                            <span
                              style="cursor: pointer; color: #1976d2"
                              @click="htbhClickFn(item)"
                              >{{ item.htbh }}</span
                            >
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
                    <template
                      v-if="
                        !(
                          versionType.indexOf('北海') != -1 &&
                          (grInfo.dwinfo.dwlb.indexOf('资规') != -1 ||
                            grInfo.dwinfo.dwlb.indexOf('审批') != -1)
                        )
                      "
                    >
                      <v-tab :href="`#tab_zjjgxx`">
                        <span>资金监管信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_zjjgxx`" style="padding: 0">
                        <v-data-table
                          :height="containerRefOffsetHeight - 107 + 'px'"
                          class="bit-table"
                          :headers="zjjgxxHeaders"
                          :items="dialogInfoHistory.info.zjjgxx"
                          :mobile-breakpoint="959"
                          hide-default-footer
                          fixed-header
                          disable-pagination
                          disable-filtering
                          disable-sort
                        >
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
                    <template
                      v-if="
                        !(
                          versionType.indexOf('北海') != -1 &&
                          grInfo.dwinfo.dwlb.indexOf('审批') != -1
                        )
                      "
                    >
                      <v-tab :href="`#tab_djxx`">
                        <span>登记信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_djxx`" style="padding: 0">
                        <v-data-table
                          :height="containerRefOffsetHeight - 107 + 'px'"
                          class="bit-table"
                          :headers="djxxHeaders"
                          :items="dialogInfoHistory.info.djxx"
                          :mobile-breakpoint="959"
                          hide-default-footer
                          fixed-header
                          disable-pagination
                          disable-filtering
                          disable-sort
                        >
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
                    <template
                      v-if="
                        !(
                          versionType.indexOf('北海') != -1 &&
                          grInfo.dwinfo.dwlb.indexOf('审批') != -1
                        )
                      "
                    >
                      <v-tab :href="`#tab_xzxzxx`">
                        <span>限制信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_xzxzxx`" style="padding: 0">
                        <v-data-table
                          :height="containerRefOffsetHeight - 107 + 'px'"
                          class="bit-table"
                          :headers="xzxzxxHeaders"
                          :items="dialogInfoHistory.info.xzxzxx"
                          :mobile-breakpoint="959"
                          hide-default-footer
                          fixed-header
                          disable-pagination
                          disable-filtering
                          disable-sort
                        >
                          <template v-slot:item.ywbh="{ item }">
                            <span
                              style="cursor: pointer; color: #1976d2"
                              @click="searchDetail(item)"
                              >{{ item.ywbh }}</span
                            >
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
                    <template
                      v-if="
                        !(
                          versionType.indexOf('北海') != -1 &&
                          (grInfo.dwinfo.dwlb.indexOf('资规') != -1 ||
                            grInfo.dwinfo.dwlb.indexOf('审批') != -1)
                        )
                      "
                    >
                      <v-tab :href="`#tab_wxzjxx`">
                        <span>维修资金信息</span>
                      </v-tab>
                      <v-tab-item :value="`tab_wxzjxx`" style="padding: 0">
                        <v-data-table
                          :height="containerRefOffsetHeight - 107 + 'px'"
                          class="bit-table"
                          :headers="wxzjxxHeaders"
                          :items="dialogInfoHistory.info.wxzjxx"
                          :mobile-breakpoint="959"
                          hide-default-footer
                          fixed-header
                          disable-pagination
                          disable-filtering
                          disable-sort
                        >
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
                  <v-btn
                    color="primary"
                    style="margin: 0 10px"
                    @click="dialogInfoHistory.close()"
                    >知道了</v-btn
                  >
                </div>
              </div>
            </v-dialog>
          </div>
        </v-tab-item>
      </template>
      <template>
        <v-tab :href="`#tab_zjlb_0`">
          <span>上传资料</span>
          <span class="bit-hidden">{{ initTabFn(`tab_zjlb_0`) }}</span>
        </v-tab>
        <v-tab-item :value="`tab_zjlb_0`">
          <up-load
            ref="uploads"
            class="ml"
            notitle
            :ywbh="ywbh"
            :zjlbData="zjlbData"
            :uploadAble="!disabled"
            :ywxlxh="'ownershipSearch'"
            :sfzupload="false"
          ></up-load>
        </v-tab-item>
      </template>
    </v-tabs>
    <div class="mask" v-if="isShow">
      <div class="idcard-wrap">
        <div class="message" style="position: relative">
          <span class="title">身份证:</span>
          <img
            src="../../assets/close.png"
            alt=""
            width="30"
            height="30"
            style="position: absolute; top: 16px; right: 16px"
            @click="closeYW"
          />
        </div>
        <div>
          <div
            class="upload"
            @click="takePhoto(1)"
            v-if="!imgsrczok"
            data-cy="upload_z"
          >
            <img :src="imgsrcz" alt width="200" height="150" />
          </div>
          <div class="upload" v-else style="position: relative">
            <img v-lazy="imgsrczm" width="200" height="150" class="content" />
            <img
              src="../../assets/delete.png"
              class="delete"
              width="30"
              height="30"
              @click="deleteImgz"
            />
          </div>
          <hr />
          <template>
            <div
              class="upload"
              @click="takePhoto(2)"
              v-if="!imgsrcfok"
              data-cy="upload_f"
            >
              <img :src="imgsrcf" alt width="200" height="150" />
            </div>
            <div class="upload" v-else style="position: relative">
              <img v-lazy="imgsrcfm" width="200" height="150" class="content" />
              <img
                class="delete"
                src="../../assets/delete.png"
                width="30"
                height="30"
                @click="deleteImgf"
              />
            </div>
          </template>
        </div>
      </div>
      <div class="file-wrap" v-if="dialog">
        <div class="file">
          <span>相册上传</span>
          <input
            type="file"
            @change="uploadFile1($event)"
            title
            class="upload-file"
            ref="inputer"
            :capture="platform ? ios : android"
            accept="image/*"
          />
        </div>
        <div class="file" v-if="cordovash" @click="carmerFold">
          <span>拍照上传</span>
        </div>
      </div>
      <!-- <externalDevices ref="externalDevices" v-show="false"></externalDevices> -->
    </div>
    <btn ref="btn" :btnType="btnType"></btn>
  </div>
</template>
<script>
import { formRules } from "@/common/validate-rules.js";
import upLoad from "@/components/uploads/zjdata";
import btn from "@/components/modules/btn";
import { http_no_response } from "@/common/http.js";
export default {
  inject: ["hiddenLoadFn"],
  name: "",
  components: {
    upLoad,
    btn,
  },
  data() {
    return {
      searchJyList:false,
      isLoad: true,
      showSearch: 1,
      isSelf: true,
      tab: "tab_zjlb_0",
      tabArr: ["tab_hd_1", "tab_yd_gr_1", "tab_zjlb_0"],
      btnType: {},
      formRules,
      tempSelectList: JSON.parse(this.$bit.storage.getItem("tempSelectList")),
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      jd_gr: [],
      ywbh: "",
      hdxh: "",
      disabled: false,
      isappear: false,
      isApFresh: false,
      canShenhe: false,
      versionType: window.baseConfig.versionType,
      isShow: false,
      dqgrInfo: JSON.parse(localStorage.getItem("_userinfo")),
      imgzf: 1, //上传代身份证 1正面 2反面
      imgsrcz: require("../../assets/idcardz.png"),
      imgsrczok: false,
      imgsrczm: null,
      imgsrcf: require("../../assets/idcardf.png"),
      imgsrcfok: false,
      imgsrcfm: null,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      dialog: false,
      cordovash: true,
      valueUrl: "",
      carmerShow: false,
      cxyt: "",
      //是否调用图片合成方法
      mergeImg: true,
      items: [
        { text: "契税缴纳", value: "契税缴纳" },
        { text: "学生入学", value: "学生入学" },
        { text: "社会保障", value: "社会保障" },
        { text: "住房保障", value: "住房保障" },
        { text: "贷款", value: "贷款" },
        { text: "户口迁移", value: "户口迁移" },
        { text: "公积金", value: "公积金" },
        { text: "其他", value: "其他" },
      ],
      relationshipArr: ["配偶", "子女", "本人"],
      typeArr: [
        { dickey: "个人", dicvalue: "个人" },
        // { dickey: "单位", dicvalue: "单位" },
      ],
      zjlbData: [],
      rangeArr: [],
      cxfw: "宝鸡市",
      zjhmRules: [...[(v) => !!v || "身份证不能为空"], ...formRules.IDRules],
      //
      headers: [],
      listData: [],
      resultRefH: 0,
      isItemSelected: {},
      dialogtab: "tab_info",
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
        },
      },
      containerRefOffsetHeight: 0,
      fwjyxxHeaders: [
        {
          text: "合同编号",
          align: "center",
          class: "bit-table-header font",
          value: "htbh",
        },
        {
          text: "买受人",
          align: "center",
          class: "bit-table-header font",
          value: "msr",
        },
        {
          text: "合同当前状态",
          align: "center",
          class: "bit-table-header font",
          value: "htzt",
        },
        {
          text: "合同网签时间",
          align: "center",
          class: "bit-table-header font",
          value: "qyrq",
        },
        {
          text: "备案时间",
          align: "center",
          class: "bit-table-header font",
          value: "barq",
        },
        {
          text: "撤销时间",
          align: "center",
          class: "bit-table-header font",
          value: "cxrq",
        },
        {
          text: "变更时间",
          align: "center",
          class: "bit-table-header font",
          value: "bgrq",
        },
      ],
      zjjgxxHeaders: [
        {
          text: "合同编号",
          align: "center",
          class: "bit-table-header font",
          value: "htbh",
        },
        {
          text: "账号",
          align: "center",
          class: "bit-table-header font",
          value: "zh",
        },
        {
          text: "入账金额(元)",
          align: "center",
          class: "bit-table-header font",
          value: "rzje",
        },
        {
          text: "状态",
          align: "center",
          class: "bit-table-header font",
          value: "zt",
        },
        {
          text: "入账日期",
          align: "center",
          class: "bit-table-header font",
          value: "rzsj",
        },
      ],
      djxxHeaders: [
        {
          text: "登记业务名称",
          align: "center",
          class: "bit-table-header font",
          value: "ywxl",
        },
        {
          text: "权利人",
          align: "center",
          class: "bit-table-header font",
          value: "qlr",
        },
        {
          text: "登记时间",
          align: "center",
          class: "bit-table-header font",
          value: "djsj",
        },
        {
          text: "权属状态",
          align: "center",
          class: "bit-table-header font",
          value: "qszt",
        },
        {
          text: "附记",
          align: "center",
          class: "bit-table-header font",
          value: "fj",
        },
      ],
      xzxzxxHeaders: [
        {
          text: "限制业务名称",
          align: "center",
          class: "bit-table-header font",
          value: "ywxl",
        },
        {
          text: "限制标的",
          align: "center",
          class: "bit-table-header font",
          value: "xzbd",
        },
        {
          text: "限制机关",
          align: "center",
          class: "bit-table-header font",
          value: "xzjg",
        },
        {
          text: "限制/限制注销文号",
          align: "center",
          class: "bit-table-header font",
          value: "xzwh",
        },
        {
          text: "申请执行人",
          align: "center",
          class: "bit-table-header font",
          value: "sqzxr",
        },
        {
          text: "业务发起者",
          align: "center",
          class: "bit-table-header font",
          value: "czr",
        },
        {
          text: "操作时间",
          align: "center",
          class: "bit-table-header font ",
          value: "czsj",
          width: "117",
        },
        {
          text: "状态",
          align: "center",
          class: "bit-table-header font",
          value: "zt",
        },
        {
          text: "附记",
          align: "center",
          class: "bit-table-header font",
          value: "fj",
        },
        {
          text: "限制原因",
          align: "center",
          class: "bit-table-header font",
          value: "xzyy",
        },
      ],
      wxzjxxHeaders: [
        {
          text: "合同编号",
          align: "center",
          class: "bit-table-header font",
          value: "htbh",
        },
        {
          text: "交存时间",
          align: "center",
          class: "bit-table-header font",
          value: "jcsj",
        },
      ],
      fwywHeaders: [
        {
          text: "业务编号",
          align: "center",
          class: "bit-table-header font",
          value: "ywbh",
        },
        {
          text: "业务大类",
          align: "center",
          class: "bit-table-header font",
          value: "ywdl",
        },
        {
          text: "业务细类",
          align: "center",
          class: "bit-table-header font",
          value: "ywxl",
        },
        {
          text: "已登权利人",
          align: "center",
          class: "bit-table-header font",
          value: "owner",
        },
        {
          text: "将登权利人",
          align: "center",
          class: "bit-table-header font",
          value: "futureOwner",
        },
        {
          text: "已登坐落",
          align: "center",
          class: "bit-table-header font",
          value: "houseLocation",
        },
        {
          text: "将登坐落",
          align: "center",
          class: "bit-table-header font",
          value: "houseLocation",
        },
        {
          text: "当前步骤",
          align: "center",
          class: "bit-table-header font",
          value: "hdmc",
        },
        {
          text: "是否办结",
          align: "center",
          class: "bit-table-header font",
          value: "zt",
        },
        {
          text: "申请时间",
          align: "center",
          class: "bit-table-header font",
          value: "cjsj",
        },
        {
          text: "办结时间",
          align: "center",
          class: "bit-table-header font",
          value: "wcsj",
        },
        {
          text: "发起人",
          align: "center",
          class: "bit-table-header font",
          value: "cjrmc",
        },
      ],
    };
  },
  created() {
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
    this.hdxh = this.$route.query.ywxh;
  },
  mounted() {
    // this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
    // this.resultRefH = this.$refs.resultRef.offsetHeight
    //
    if (this.versionType.indexOf("宝鸡") != -1) {
      this.rangeArr = JSON.parse(this.$bit.storage.getItem("allXZQH"))
        .filter((item) => item.dickey == "陕西省")[0]
        .shiList.filter((item1) => item1.dickey == "宝鸡市")[0]
        .qxList.filter(
          (item2) =>
            item2.dicvalue != 610302 &&
            item2.dicvalue != 610303 &&
            item2.dicvalue != 610304 &&
            item2.dicvalue != 610305
        );
      console.log("当前登录信息", this.dqgrInfo);
      if (this.dqgrInfo && this.dqgrInfo.dwinfo) {
        if (this.dqgrInfo.dwinfo.dwqch.indexOf("岐山") != -1) {
          this.cxfw = "岐山县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("扶风") != -1) {
          this.cxfw = "扶风县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("眉县") != -1) {
          this.cxfw = "眉县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("陇县") != -1) {
          this.cxfw = "陇县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("千阳") != -1) {
          this.cxfw = "千阳县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("麟游") != -1) {
          this.cxfw = "麟游县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("凤县") != -1) {
          this.cxfw = "凤县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("太白") != -1) {
          this.cxfw = "太白县";
        }
      }
    }
    if (this.$route.query.ywbh) {
      this.init();
    } else if (this.grInfo.dwinfo.dwlb.indexOf("有房家庭") == -1) {
      this.showSearch = 1;
      this.isSelf = false;
      this.init();
    } else {
      this.init();
    }
  },
  methods: {
    async goYwDetail(h) {
      await this.$loading.show();
      this.$http
        .all([
          this.$http.post(
            "/v2/business/getTransactionInfo",
            { hdjdydm: h.hdjdydm, fbm: h.fbm },
            { bitload: false }
          ),
          this.$http.post(
            "/businesslpb/getlpbfwxx",
            { jzhwzht: h.jzhwzht, fbm: h.fbm, hdjdydm: h.hdjdydm },
            { bitload: false }
          ),
        ])
        .then(async (res) => {
          console.log(res);
          this.dialogtab = "tab_fwxx";
          this.dialogInfoHistory.show = true;
          this.dialogInfoHistory.info.fwxx =
            res[1].fwxx && res[1].fwxx.length > 0 ? res[1].fwxx : [{}];
          this.dialogInfoHistory.info.jgbaxx =
            res[1].jgbaxx && res[1].jgbaxx.length > 0 ? res[1].jgbaxx : [{}];
          this.dialogInfoHistory.info.fwjyxx = res[1].fwjyxx
            ? res[1].fwjyxx
            : [];
          this.dialogInfoHistory.info.zjjgxx = res[1].zjjgxx
            ? res[1].zjjgxx.map((item) => {
                if (item.rzsj && item.rzsj.indexOf("T")) {
                  item.rzsj = this.$bit.bitDateFormat(item.rzsj);
                }
                return item;
              })
            : [];
          try {
            this.dialogInfoHistory.info.djxx = res[1].djxx
              ? res[1].djxx.map((item) => {
                  if (item.djsj.indexOf("T")) {
                    item.djsj = this.$bit.bitDateFormat(item.djsj);
                  }
                  item.qszt = item.qszt == 1 ? "现势" : "历史";
                  return item;
                })
              : [];
          } catch (e) {}

          this.dialogInfoHistory.info.xzxzxx = res[1].xzxzxx
            ? res[1].xzxzxx
            : [];
          this.dialogInfoHistory.info.wxzjxx = res[1].wxzjxx
            ? res[1].wxzjxx
            : [];
          this.dialogInfoHistory.info.fwyw = res[0] ? res[0] : [];
          if (
            this.dialogInfoHistory.info.xzxzxx &&
            this.dialogInfoHistory.info.xzxzxx.length > 1
          ) {
            this.dialogInfoHistory.info.xzxzxx.sort((a, b) => {
              if (a.czsj && b.czsj) {
                return b.czsj > a.czsj ? 1 : -1;
              } else {
                return -1;
              }
            });
          }
          console.log(7755533, this.dialogInfoHistory.info.xzxzxx);
          await this.$loading.hide();
          setTimeout(async () => {
            this.containerRefOffsetHeight =
              this.$refs.containerRef.offsetHeight;
          }, 0);
          await this.$loading.hide();
        });
    },
    async goFwcxzmFn() {
      await this.$http
        .post("/v1/business/judgeXtfwqszmCando", { ywbh: this.ywbh })
        .then(async (res) => {
          if (res && res.doNextOP && res.doNextOP == "YES") {
            console.log("可提交");
            await this.$loading.hide();
            await this.printHt();
          }
        })
        .catch(async (err) => {
          await this.$message.error(err);
          await this.$loading.hide();
        });
    },
    handleSelect(item) {
      console.log(item);
      this.isItemSelected = item.fwzl;
    },
    searchFndata() {
      this.headers = [
        { text: "序号", align: "center", value: "xh" },
        { text: "房屋坐落", align: "center", width: "300px", value: "fwzl" },
        { text: "规划用途", align: "center", value: "ghyt" },
        { text: "交易时间", align: "center", value: "jysj" },
        { text: "产权人/共有人姓名", align: "center", value: "gyrmc" },
        { text: "房屋权利状况", align: "center", value: "fwqlzk" },
        { text: "合同编号或权属证书号", align: "center", value: "bdcqzh" },
        { text: "不动产单元号", align: "center", value: "hdjdydm" },
        { text: "成交价格(元)", align: "center", value: "cjjg" },
        { text: "建筑面积(㎡)", align: "center", value: "jzmj" },
        { text: "被查询人信息", align: "center", value: "bcxrxx" },
      ];
    },
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return "";
    },
    async init() {
      this.isLoad = true;
      if (this.$route.query.ywbh) {
        this.ywbh = this.$route.query.ywbh;
        this.$api.queryDetailData({ ywbh: this.ywbh }).then((res) => {
          if (res.hd.hdmc == "申请") {
            this.canShenhe = true;
            this.disabled = false;
          } else if (res.hd.hdmc == "审核") {
            this.canShenhe = false;
            this.disabled = true;
            if (
              this.grInfo.dwinfo.dwlb.indexOf("资规") != -1 ||
              this.grInfo.dwinfo.dwlb.indexOf("住建") != -1
            ) {
              this.isappear = true;
              this.isApFresh = true;
            }
          } else if (res.hd.hdmc == "办结") {
            this.disabled = true;
            if (res.hd.zt == 1) {
              this.isappear = true;
              this.isApFresh = false;
            } else if (res.hd.zt == 0) {
              if (
                this.grInfo.dwinfo.dwlb.indexOf("资规") != -1 ||
                this.grInfo.dwinfo.dwlb.indexOf("住建") != -1
              ) {
                this.isappear = true;
                this.isApFresh = true;
              } else {
                this.isappear = false;
                this.isApFresh = false;
              }
            }
          }
          console.log(551122, res.jd_gr);
          res.jd_gr.forEach((item) => {
            this.jd_gr.push({
              grqch: item.grqch,
              grxh: item.grxh,
              zjlb: item.zjlb,
              zjhm: item.zjhm,
              grlb: item.js,
              sfyx: "1",
            });
          });
          this.showSearch = 1;
          if (
            this.jd_gr.length == 1 &&
            this.jd_gr[0].zjhm == this.grInfo.zjhm
          ) {
            this.isSelf = true;
          } else {
            this.isSelf = false;
          }
          if (this.versionType.indexOf("宝鸡") != -1) {
            this.cxfw = res.hd.sjly;
          } else {
            this.cxyt = res.hd.sjly;
          }
          this.tab = "tab_zjlb_0";
          this.getZjlbFn();
          this.btnTypeFn();
        });
        console.log(89555, this.jd_gr);
      } else {
        if (!this.ywbh) {
          await this.getYwbh();
        }
        if (this.grInfo.dwinfo.dwlb.indexOf("有房家庭") != -1) {
          if (this.isSelf) {
            this.jd_gr.push({
              grqch: this.grInfo.grqch,
              grxh: this.grInfo.grxh,
              zjlb: "居民身份证",
              zjhm: this.grInfo.zjhm,
              sfyx: "1",
              grlb: "本人",
            });
          } else {
            this.jd_gr.push({
              grqch: "",
              grxh: "",
              zjlb: "居民身份证",
              zjhm: "",
              sfyx: "1",
              grlb: "",
            });
          }
        } else {
          this.jd_gr.push({
            grqch: "",
            grxh: "",
            zjlb: "居民身份证",
            zjhm: "",
            sfyx: "1",
            grlb: "",
          });
        }
        this.btnTypeFn();
      }
    },
    async btnTypeFn() {
      this.btnType = {};
      if ((this.canShenhe && !this.disabled) || !this.$route.query.ywbh) {
        if (this.$bit.deviceType == "PC") {
          this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
              {
                str: `保存`,
                color: "#FF9652",
                fn: async () => {
                  this.submit();
                },
              },
              {
                str: `查看房屋权属证明`,
                color: "#FF9652",
                fn: async () => {
                  this.seezm();
                },
              },
              {
                str: `提交管理部门审核`,
                color: "#FF9652",
                fn: async () => {
                  this.shenhe();
                },
              },
            ],
          };
        } else {
          this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
              {
                str: `保存`,
                color: "#FF9652",
                fn: async () => {
                  this.submit();
                },
              },
              {
                str: `查看`,
                color: "#FF9652",
                fn: async () => {
                  this.seezm();
                },
              },
              {
                str: `提交`,
                color: "#FF9652",
                fn: async () => {
                  this.shenhe();
                },
              },
            ],
          };
        }
      } else if (!this.canShenhe && !this.disabled) {
        this.btnType = {
          tip: `请确认以上信息,如实无误!`,
          btns: [
            {
              str: `提交管理部门审核`,
              color: "#FF9652",
              fn: async () => {
                this.shenhe();
              },
            },
          ],
        };
      } else if (this.isappear) {
        this.btnType = {
          btns: [
            {
              str: `查看房屋权属证明`,
              color: "#FF9652",
              fn: async () => {
                this.printHt();
              },
            },
          ],
        };
      }
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight
          ? this.$refs.btn.$el.offsetHeight
          : 0;
        let noticeHeight =
          this.$refs.notice && this.$refs.notice.$el.scrollHeight
            ? this.$refs.notice.$el.scrollHeight
            : 0;
        this.$refs.pageDetail.style.height = `calc(100% - ${
          btnHeight + 60 + noticeHeight
        }px)`;
        this.loadOnceFn();
      }, 0);
      this.$loading.hide();
    },
    //添加
    addFn() {
      this.jd_gr.push({
        grqch: "",
        grxh: "",
        zjlb: "居民身份证",
        zjhm: "",
        sfyx: "1",
        grlb: "",
        cxtype: "个人",
      });
    },
    //删除
    async delFn(gr) {
      await this.$loading.show();
      if (this.jd_gr.length == 1) {
        this.$message.warning("至少要有一位被查询人!");
        await this.$loading.hide();
        return;
      }
      gr.sfyx = "0";
      this.jd_gr.splice(
        this.jd_gr.findIndex((val) => val.sfyx == "0"),
        1
      );
      await this.$loading.hide();
    },
    //删除查询结果
    deleteJy(){
      this.searchJyList=false
      this.listData=[]
    },
    //查询交易历史
    searchJy() {
      if (!this.formValidateFn()) {
        this.$message.warning("请完善被查询人信息!");
        this.tab = "tab_yd_gr_1";
        return;
      } else {
        if (!this.jd_gr[0].cxtype) {
          this.$message.warning("请完善被查询人信息!");
          this.tab = "tab_yd_gr_1";
          return;
        }
      }
      if (!this.$refs.uploads.validate()) {
        this.tab = "tab_zjlb_0";
        return;
      }
      this.$loading.show();
      this.$http
        .post("fwqsCxzm/apply", {
          jd_gr: this.jd_gr,
          businessinfo: {},
          glywbh: null,
          hd: {
            sjly:
              this.versionType.indexOf("宝鸡") != -1 ? this.cxfw : this.cxyt,
          },
          jd_f: null,
          jd_jbr: null,
          jd_ql: {},
          kdxx: [],
          ldgh: [],
          optUserID: null,
          sfcjdyyw: "",
          ssywbh: null,
          tdcrj: [],
          xgr: {},
          yd_f: {},
          yd_gr: [],
          yd_jbr: null,
          yd_ql: {},
          ywbh: this.ywbh,
          ywxh: null,
          zjjg: {},
          zjr: [],
        })
        .then(async (res) => {
          await this.$http
            .post("/v1/business/judgeXtfwqszmCando", { ywbh: this.ywbh })
            .then(async (res) => {
              if (res && res.doNextOP && res.doNextOP == "YES") {
                await this.$http
                  .post("/v1/business/queryFwqsxxList", { ywbh: this.ywbh })
                  .then(async (res1) => {
                    this.searchJyList=true
                    this.listData = res1;
                    this.searchFndata();
                  });
              }
            });
        });
    },
    seezm() {
      if (!this.formValidateFn()) {
        this.$message.warning("请完善被查询人信息!");
        this.tab = "tab_yd_gr_1";
        return;
      } else {
        if (!this.jd_gr[0].cxtype) {
          this.$message.warning("请完善被查询人信息!");
          this.tab = "tab_yd_gr_1";
          return;
        }
      }
      if (!this.$refs.uploads.validate()) {
        this.tab = "tab_zjlb_0";
        return;
      }
      this.$loading.show();
      this.$http
        .post("fwqsCxzm/apply", {
          jd_gr: this.jd_gr,
          businessinfo: {},
          glywbh: null,
          hd: {
            sjly:
              this.versionType.indexOf("宝鸡") != -1 ? this.cxfw : this.cxyt,
          },
          jd_f: null,
          jd_jbr: null,
          jd_ql: {},
          kdxx: [],
          ldgh: [],
          optUserID: null,
          sfcjdyyw: "",
          ssywbh: null,
          tdcrj: [],
          xgr: {},
          yd_f: {},
          yd_gr: [],
          yd_jbr: null,
          yd_ql: {},
          ywbh: this.ywbh,
          ywxh: null,
          zjjg: {},
          zjr: [],
        })
        .then(async (res) => {
          await this.$http
            .post("/v1/business/judgeXtfwqszmCando", { ywbh: this.ywbh })
            .then(async (res) => {
              if (res && res.doNextOP && res.doNextOP == "YES") {
                // await this.$http.post('/v1/business/queryFwqsxxList', {ywbh:this.ywbh}).then(async res1=>{
                //   console.log(res1)
                //   	// console.log('可提交');
                //     // await this.$loading.hide();
                //     // await this.printHt()
                // })
                console.log("可提交");
                await this.$loading.hide();
                await this.printHt();
                // this.$router.push(`/jy_fw_list?ywbh=${this.ywbh}`)
              }
            })
            .catch(async (err) => {
              await this.$message.error(err);
              await this.$loading.hide();
            });
        });
    },
    submit() {
      if (!this.formValidateFn()) {
        this.$message.warning("请完善被查询人信息!");
        this.tab = "tab_yd_gr_1";
        return;
      } else {
        if (!this.jd_gr[0].cxtype) {
          this.$message.warning("请完善被查询人信息!");
          this.tab = "tab_yd_gr_1";
          return;
        }
      }
      if (!this.$refs.uploads.validate()) {
        this.tab = "tab_zjlb_0";
        return;
      }
      this.$loading.show();
      this.$http
        .post("fwqsCxzm/apply", {
          jd_gr: this.jd_gr,
          businessinfo: {},
          glywbh: null,
          hd: {
            sjly:
              this.versionType.indexOf("宝鸡") != -1 ? this.cxfw : this.cxyt,
          },
          jd_f: null,
          jd_jbr: null,
          jd_ql: {},
          kdxx: [],
          ldgh: [],
          optUserID: null,
          sfcjdyyw: "",
          ssywbh: null,
          tdcrj: [],
          xgr: {},
          yd_f: {},
          yd_gr: [],
          yd_jbr: null,
          yd_ql: {},
          ywbh: this.ywbh,
          ywxh: null,
          zjjg: {},
          zjr: [],
        })
        .then(async (res) => {
          this.$loading.hide();
          this.$message.success("保存成功");
          // await this.$router.push('/list_history')

          // if (this.versionType.indexOf('铜陵') != -1) {
          //   await this.isSpouse()
          // } else {

          // }
        });
    },
    //202211.01增加房屋权属证明预览
    async printHt() {
      let url = "";
      await this.$http
        .post("/v1/business/queryPdfForWorkflow", { ywbh: `${this.ywbh}` })
        .then(async (res) => {
          let processHtData = res;
          if (processHtData.length > 0) {
            for (let i = 0; processHtData.length > i; i++) {
              for (let j = 0; processHtData[i].wj.length > j; j++) {
                if (processHtData[i].wj[j].mc == "房屋权属查询证明") {
                  url = processHtData[i].wj[j].lj;
                }
              }
            }
          }
        });
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url),
        wjmc: "房屋权属查询证明",
        ywbh: this.ywbh,
        isApFresh: this.isApFresh,
      });
    },
    //生成房屋权属证明
    ywPdfPushTrigger() {
      let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1640&ywbh=${this.ywbh}&isup=1&wjxh=80&mustupload=true`;
      http_no_response.post(pdfUrl);
    },
    //获取资料上传列表
    async getZjlbFn() {
      this.zjlbData = [];
      await this.$api
        .getZjList({ ywbh: `${this.ywbh}` })
        .then(async (res) => {
          //   let obj = res.total.filter(
          //     (item) => item.wjmc.indexOf("房屋权属查询证明") != -1
          //   )[0];
          //   res.total.forEach((item, index) => {
          //     if (item.wjmc.indexOf("房屋权属查询证明") != -1) {
          //       res.total.splice(index, 1);
          //     }
          //   });
          //   if (obj.uploadList.length > 0) {
          //     res.total.push(obj);
          //   }
          this.zjlbData = res.total;
          console.log(4512, this.zjlbData);
          await this.$loading.hide();
          this.tab = "tab_hd_1";
        })
        .catch(async (err) => {
          await this.$loading.hide();
        });
    },
    getYwbh() {
      this.$http
        .post("fwqsCxzm/apply", {
          jd_gr: [],
          businessinfo: {},
          glywbh: null,
          hd: {},
          jd_f: null,
          jd_jbr: null,
          jd_ql: {},
          kdxx: [],
          ldgh: [],
          optUserID: null,
          sfcjdyyw: "",
          ssywbh: null,
          tdcrj: [],
          xgr: {},
          yd_f: {},
          yd_gr: [],
          yd_jbr: null,
          yd_ql: {},
          ywbh: null,
          ywxh: null,
          zjjg: {},
          zjr: [],
        })
        .then((res) => {
          this.ywbh = res.ywbh;
          // this.hdxh = res.ywxh
          this.getZjlbFn();
        });
    },
    async shenhe() {
      if (!this.formValidateFn()) {
        this.$message.warning("请完善被查询人信息!");
        this.tab = "tab_yd_gr_1";
        return;
      } else {
        if (!this.jd_gr[0].cxtype) {
          this.$message.warning("请完善被查询人信息!");
          this.tab = "tab_yd_gr_1";
          return;
        }
      }
      if (!this.$refs.uploads.validate()) {
        this.tab = "tab_zjlb_0";
        return;
      }
      this.$confirm("提交后不可修改，是否继续?", [
        {
          text: "取消",
          onPress: () => {},
        },
        {
          text: "确认",
          onPress: () => {
            this.$loading.show();
            this.$http
              .post("fwqsCxzm/apply", {
                jd_gr: this.jd_gr,
                businessinfo: {},
                glywbh: null,
                hd: {
                  sjly:
                    this.versionType.indexOf("宝鸡") != -1
                      ? this.cxfw
                      : this.cxyt,
                },
                jd_f: null,
                jd_jbr: null,
                jd_ql: {},
                kdxx: [],
                ldgh: [],
                optUserID: null,
                sfcjdyyw: "",
                ssywbh: null,
                tdcrj: [],
                xgr: {},
                yd_f: {},
                yd_gr: [],
                yd_jbr: null,
                yd_ql: {},
                ywbh: this.ywbh,
                ywxh: null,
                zjjg: {},
                zjr: [],
              })
              .then(async (res) => {
                if (this.versionType.indexOf("宝鸡") >= 0) {
                  this.$http
                    .post("/export/bjJtfwxxQuerymxfile", {
                      ywbh: this.ywbh,
                      qx: this.cxfw,
                    })
                    .then(async (res) => {
                      this.$api
                        .submitData({
                          hdxh: this.hdxh,
                          ywbh: this.ywbh,
                          yijian: "同意",
                        })
                        .then((res) => {
                          this.$message.success("提交成功");
                          this.$loading.hide();
                          this.$router.push("/list_history");
                        });
                    });
                } else {
                  this.$api
                    .submitData({
                      hdxh: this.hdxh,
                      ywbh: this.ywbh,
                      yijian: "同意",
                    })
                    .then((res) => {
                      if (this.versionType.indexOf("铜陵") >= 0) {
                        this.ywPdfPushTrigger();
                      }
                      this.$message.success("提交成功");
                      this.$loading.hide();
                      this.$router.push("/list_history");
                    });
                }
              });
          },
        },
      ]);
    },
    isSpouse() {
      let arr = this.jd_gr
        .filter((item) => item.grlb == "本人" || item.grlb == "配偶")
        .map((item) => {
          item.js = item.grlb;
          return item;
        });
      this.$loading.show();
      this.$http
        .post("/fwqsCxzm/verifyMaritalInfo", {
          jtcys: arr,
          ywbh: this.ywbh,
        })
        .then((res) => {
          if (res.sfspo == "是") {
            this.$api
              .submitData({ hdxh: 83005, ywbh: this.ywbh, yijian: "同意" })
              .then((res) => {
                this.$api
                  .submitData({ hdxh: 83006, ywbh: this.ywbh, yijian: "同意" })
                  .then((res) => {
                    this.$api
                      .submitData({
                        hdxh: 83007,
                        ywbh: this.ywbh,
                        yijian: "同意",
                      })
                      .then((res) => {
                        this.$loading.hide();
                        this.$router.push("/list_history");
                      });
                  });
              });
          } else {
            this.$loading.hide();
            this.$router.push(
              "/ownershipSearch?ywbh=" + this.ywbh + "&ywxh=",
              this.hdxh
            );
          }
        })
        .catch(() => {
          this.$loading.hide();
          this.$router.push("/list_history");
        });
    },
    //表单验证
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
          this.tabArr.forEach((val) => {
            if (this.$refs[val] && this.$refs[val].validate) {
              if (!this.$refs[val].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
            if (
              this.$refs[val] &&
              this.$refs[val][0] &&
              this.$refs[val][0].validate
            ) {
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
        console.log("表单验证：", returnValidate);
        return returnValidate;
      }
    },
    /*eslint-disable*/
    //关闭窗口
    closeYW() {
      this.isShow = false;
    },
    //拍照
    async GrabImage() {
      return new Promise((resolve, reject) => {
        let params = {
          camidx: this.camidx,
          make_uuid: "0", //是否生成UUID
          image_storage_info: {
            xdpi: "200", //图像 dpi。默认"200"。
            ydpi: "200", //图像 dpi。默认"200"。
            jpg_quality: "72", //图片质量10-100
          },
          image_process_info: {
            cut_type: "0", //切边方式："0"不切边：即不对页面进行裁剪 "1"自动切边：主要针对文档/证件采集时，根据材料边缘进行自动裁剪 "2" 自定义切边 "3" 书刊展平：对曲面书籍进行展平处理。 该功能仅对部分型号提供支持 "4" 人脸切边：对人脸自动进行裁剪
            multi_object: "1", //是否启用多图像输出，默认不启用。当 cut_type 为"1"时，可能会裁剪出多个子图像。此时该参数指示是否同时将这些图像输出，若否，则输出最大的图像。"0"或"false"：不启用,"1"或"true"：启用
            rotate: "0", //旋转角度，必须为 90 的倍数，默认为"0"。
          },
        };
        let url = "http://127.0.0.1:38088/video=grabimage";
        this.$http
          .post(url, params)
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    takePhoto(id) {
      this.imgzf = id;
      //小程序环境
      if (window.__wxjs_environment == "miniprogram") {
        window.bitPlugins.wxChooseImage().then((data) => {
          console.log("wxChooseImage", data);
          this.$bit.dealImage(data, 1400, (dataurl) => {
            this.uploadImg(dataurl);
          });
        });
      } else {
        //判断是否是盐城app
        if (
          window.baseConfig.versionType.indexOf("盐城") != -1 &&
          this.$bit.deviceType == "Mobile" &&
          !this.cordovash
        ) {
          window.bitPlugins.uploadFile().then((data) => {
            data.forEach(async (v) => {
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + v,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl);
                }
              );
            });
          });
        } else {
          //高拍仪
          if (this.carmerShow) {
            this.GrabImage().then(async (res) => {
              this.carmerData = res.images[0].base64;
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + this.carmerData,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl);
                }
              );
            });
          } else {
            //盐城一体机高拍仪
            if (
              window.baseConfig.versionType.indexOf("盐城") != -1 &&
              this.$bit.deviceType == "PC" &&
              this.dqgrInfo.dqdwlb.indexOf("资规") != -1
            ) {
              /*王剑峰20220513-003 盐城线下身份证上传图片不清晰 不合并身份证 mergeImg:false*/
              this.mergeImg = false;
              if (this.$refs.externalDevices) {
                this.externalDevices = this.$refs.externalDevices;
                let data = {
                  uuid: this.$bit.uuid(),
                  sysIp: localStorage.getItem("deviceNo"),
                };
                this.externalDevices
                  .gpyRequest1(data)
                  .then((res) => {
                    if (res.length > 1) {
                      this.$confirm("请只拍摄一张", [
                        {
                          text: "知道啦",
                        },
                      ]);
                    } else {
                      this.$bit.dealImage(
                        "data:image/jpeg;base64," + res[0],
                        1400,
                        (dataurl) => {
                          this.uploadImg(dataurl);
                        }
                      );
                    }
                  })
                  .catch((err) => {
                    this.$message.error(err);
                  });
              }
            } else {
              this.dialog = true;
            }
          }
        }
      }
    },
    //相册上传
    uploadFile1(e) {
      this.dialog = false;
      let file = Array.from(e.target.files)[0];
      let reader = new FileReader();
      reader.readAsDataURL(file);
      const that = this;
      reader.onload = function () {
        that.valueUrl = this.result;
        let img = new Image();
        img.src = that.valueUrl;
        if (that.imgzf == 1) {
          that.imgsrczok = true;
          that.imgsrczm = that.valueUrl;
        } else if (that.imgzf == 2) {
          that.imgsrcfok = true;
          that.imgsrcfm = that.valueUrl;
        }
        img.onload = function () {
          if (that.imgsrczok && that.imgsrcfok) {
            that.$bit.dealImage(that.imgsrczm, 1400, (imageData) => {
              that.$http
                .post("/idcardorc/idcardOrc", {
                  idcardstr: imageData,
                })
                .then((res) => {
                  if (res) {
                    let isAdded = false;
                    that.jd_gr.forEach((item) => {
                      if (item.zjhm == res.idcard_number.result) {
                        isAdded = true;
                      }
                    });
                    if (isAdded) {
                      that.$message.error("被查询人已存在！");
                      that.imgsrcfm = null;
                      that.imgsrcfok = false;
                      that.imgsrczm = null;
                      that.imgsrczok = false;
                      that.isShow = false;
                    } else {
                      if (res.idcard_number.result == that.grInfo.zjhm) {
                        that.jd_gr.unshift({
                          grqch: res.name.result,
                          grxh: "",
                          zjlb: "居民身份证",
                          zjhm: res.idcard_number.result,
                          sfyx: "1",
                          grlb: "本人",
                        });
                      } else {
                        that.jd_gr.unshift({
                          grqch: res.name.result,
                          grxh: "",
                          zjlb: "居民身份证",
                          zjhm: res.idcard_number.result,
                          sfyx: "1",
                          grlb: "",
                        });
                      }
                      that.$message.success("添加成功!");
                      that.imgsrcfm = null;
                      that.imgsrcfok = false;
                      that.imgsrczm = null;
                      that.imgsrczok = false;
                      that.isShow = false;
                    }
                  } else {
                    that.$message.error(res.msg);
                  }
                });
            });
          }
        };
      };
    },
    //删除图片、pdf
    deleteImgz(e) {
      //阻止冒泡
      e.stopPropagation();
      this.imgsrczok = false;
      this.imgsrczm = null;
    },
    deleteImgf(e) {
      //阻止冒泡
      e.stopPropagation();
      this.imgsrcfok = false;
      this.imgsrcfm = null;
    },
    //拍照上传
    carmerFold() {
      this.dialog = false;
      let cordova = window.cordova;
      const that = this;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        });
        //成功回调
        function takeSuccess(imageData) {
          that.$bit.dealImage(
            "data:image/jpeg;base64," + imageData,
            1400,
            (dataurl) => {
              that.uploadImg(dataurl);
            }
          );
        }
        //失败回调
        function onFail(message) {
          that.$message.error("拍照失败.014MDX");
        }
      } else {
        that.$message.error("请在app中进行操作.014MDX");
      }
    },
  },
};
</script>
<style scoped lang="scss">
.page-detail {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}
.tab-up-item {
  z-index: 9999;
}
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.idcard-wrap {
  width: 80%;
  max-width: 400px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.idcard-wrap .message {
  display: flex;
  align-items: center;
}
.idcard-wrap .message .title {
  margin-left: 10px;
  height: 40px;
  line-height: 40px;
  font-size: 18px;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
}
.idcard-wrap .message .btn {
  color: #2196f3;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  margin-left: 5px;
  height: 40px;
  line-height: 40px;
  outline: none;
}
.upload {
  margin: 10px 0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
.upload .delete {
  cursor: pointer;
  position: absolute;
  top: 15px;
  left: calc(50% + 50px);
  z-index: 2;
}
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
.file-wrap {
  display: flex;
  /* justify-content: space-around; */
  flex-direction: column;
  align-items: center;
  width: 40%;
  max-width: 300px;
  height: auto;
  background-color: #bdbdbd;
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.file {
  position: relative;
  display: inline-block;
  background: #ffffff;
  /* border: 1px solid #99d3f5; */
  border-radius: 6px;
  padding: 4px 12px;
  overflow: hidden;
  color: #000;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  line-height: 20px;
  margin: 10px 0;
}
.file input {
  position: absolute;
  font-size: 100px;
  right: 0;
  top: 0;
  opacity: 0;
  cursor: pointer;
}
</style>