<template>
  <div>
    <!-- 已登人 -->
    <div class="modules-div" v-show="!scanShow">
      <v-form ref="form_yd_gr2" lazy-validation>
        <div class="bit-title">
          <bit-title :title="title" v-if="!notitle">
            <template slot="btn" v-if="canEdit({},'dlr') && isStaff == '是'">
              <v-btn title="添加" class="add-btn px-0" depressed text color="primary" @click="addGrFn">
                <v-icon size="36">mdi-plus-circle</v-icon>
              </v-btn>
            </template>
          </bit-title>
        </div>
        <template v-if="data.yd_gr.length == 0">
          <div class="modules-content"></div>
        </template>
        <template v-if="data.yd_gr.length > 0">
          <template v-for="(gr, index) in data.yd_gr">
            <template v-if="(ywdy.hddy.sjywmc.indexOf('存量房主更名')!=-1||ywdy.hddy.sjywmc.indexOf('存量房异议登记')!=-1)&&(gr.qllb=='所有权')">
              <div class="modules-content" :key="'index_yd_gr' + index">
              <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1">
                  <v-row class="pa-0 ma-0">
                    <!-- 权利人 -->
                    <template>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="true" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="true" auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="true" auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                          </v-col>
                    </template>
                  </v-row>
                </v-card-text>
              </v-card>
            </div>
            </template>
            <template v-else>
              <div class="modules-content" v-if="(ywdy.hddy.sjywmc=='存量房抵押'&&gr.qllb=='所有权')||(ywdy.hddy.sjywmc!='存量房抵押'&&gr.qllb == ywdy.hddy.hdczqllb&&gr.grlb.indexOf('债务人')==-1)||gr.grlb.indexOf('代理')>=0" :key="'index_yd_gr' + index">
                <v-card outlined>
                  <div class="tool-btn-div"  v-if="canEdit({},'dlr') && isStaff == '是'">
                    <template v-if="gr.grlb.indexOf('代理') != -1&&externalDevices">
                      <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                    </template>
                    <template>
                      <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                    </template>
                    <template v-if="gr.grlb.indexOf('代理') != -1||ydCanEdit">
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <span class="tip-span" v-if="versionType.indexOf('重庆')<0&&gr.grlb == '出让方' && $bitconfig.showZFTC(ywdy.hddy) && $bit.isGRFn(gr.zjlb)">
                      根据税务部门要求,需如实填写家庭房屋套次信息,否则将承担相应法律责任。
                    </span>
                    <v-row class="pa-0 ma-0">
                      <!-- 权利人 -->
                      <template v-if="gr.grlb == '出让方' || gr.grlb == '抵押人' || gr.grlb == '出租方' || gr.grlb == '被限制方'">
                        <template v-if="ywdy.hddy.sjywmc.indexOf('房屋租赁备案')!=-1||ywdy.hddy.sjywmc.indexOf('居住权登记')!=-1">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('重庆')<0&&versionType.indexOf('铜陵')<0&&ywdy.hddy.hdczqllb != '抵押权'">
                            <bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" itemValue="dicKey" itemText="dicValue" disabled></bit-select>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                          </v-col>
                        </template>
                        <template v-else>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('重庆')<0&&ywdy.hddy.hdczqllb != '抵押权'&&ywdy.hddy.sjywmc!='存量房国有建设用地使用权及房屋所有权注销登记'">
                              <bit-select auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input :disabled="(!canEdit() && +gr.sfyx != 1)||canEdit2()" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input :disabled="(!canEdit() && +gr.sfyx != 1)||canEdit2()" auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input :disabled="(!canEdit() && +gr.sfyx != 1)||canEdit2()" auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                            </v-col>
                        </template>
                        <template v-if="isStaff=='是'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-if="versionType.indexOf('北海')>=0&&(ywdy.hddy.sjywmc=='期房限制备案注销'||ywdy.hddy.sjywmc=='期房限制备案新建')" :disabled="!canEdit(gr,'lxdh') && +gr.sfyx != 1" auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                            <bit-input v-else :disabled="!canEdit(gr,'lxdh') && +gr.sfyx != 1" :required="canEdit(gr,'lxdh')" auto-grow label="电话号码" v-model="gr.lxdh" :rules="(canEdit(gr,'lxdh'))?formRules.NOEmpty:[]"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bit.isGRFn(gr.zjlb)&&$bitconfig.showWX()">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                          </v-col>
                        </template>
                        <template v-else>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bit.isGRFn(gr.zjlb)&&$bitconfig.showWX()">
                            <bit-input disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                          </v-col>
                        </template>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bit.isGRFn(gr.zjlb)&&$bitconfig.showJYZXZ()&&(versionType.indexOf('北海')<0||ywdy.hddy.sjywmc.indexOf('限制')<0)">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" :required="canEdit(gr)" auto-grow label="交易者性质" v-model="gr.jyzxz" :items="tempSelectList.grxz" itemValue="dickey" itemText="dickey" noDefault  :rules="canEdit(gr)?formRules.NOEmpty:[]"></bit-select>
                        </v-col>
                        <!-- 房屋套次  20210319 根据实际情况 已登含本次交易房屋-->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('重庆')<0&&$bitconfig.showZFTC(ywdy.hddy) && $bit.isGRFn(gr.zjlb)&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
                          <bit-radio :disabled="!canEdit() && +gr.sfyx != 1" :required="canEdit() || gr.sfyx == 1" auto-grow label="家庭住房套数"  v-model="gr.jtzfts" :items="[{ dicKey: '1', dicValue: '一套' }, { dicKey: '2', dicValue: '二套' }, { dicKey: '3', dicValue: '三套及以上' }]" itemValue="dicKey" itemText="dicValue" :hint="versionType.indexOf('铜陵')>=0?'含本次交易房屋(指办理了产权证的房屋)':'含本次交易房屋'"></bit-radio>
                        </v-col>
                        <!-- //延安添加循环 -->
                        <template v-for="(ql, index) in data.yd_ql.syq">
                          <v-col :key="'index_yd_ql_syq' + index" v-if="gr.zjhm==ql.zjhm&&versionType.indexOf('延安')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="已登所有权证号" v-model="ql.djywzmzshm"></bit-input>
                          </v-col>
                          <v-col :key="'index_yd_ql_syq2' + index" v-if="gr.zjhm==ql.zjhm&&versionType.indexOf('延安')>=0" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
                          </v-col>
                          <v-col :key="'index_yd_ql_syq3' + index" v-if="gr.zjhm==ql.zjhm&&versionType.indexOf('延安')>=0" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
                          </v-col>
                          <v-col :key="'index_yd_ql_syq4' + index" v-if="gr.zjhm==ql.zjhm&&versionType.indexOf('延安')>=0" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input>
                          </v-col>
                          <v-col :key="'index_yd_ql_syq5' + index" v-if="gr.zjhm==ql.zjhm&&versionType.indexOf('延安')>=0" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="土地使用结束日期" v-model="ql.qljsrq"></bit-input>
                          </v-col>
                          <v-col :key="'index_yd_ql_syq6' + index" v-if="gr.zjhm==ql.zjhm&&versionType.indexOf('延安')>=0&&data.hCount>1" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="坐落" v-model="ql.zl"></bit-input>
                          </v-col>
                        </template>
                        <!-- 家庭成员 -->
                        <template v-if="versionType.indexOf('重庆')<0&&ywdy.hddy.sjywmc!='存量房国有建设用地使用权及房屋所有权注销登记'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&$bit.isGRFn(gr.zjlb)&&(isMiddleman=='是'||isStaff=='是'||isAgent=='是'||confirm.yddlr=='是'||(confirm.haszjr=='是'&&$bit.isBRFn(gr)))">
                          <familyMembersStaff ref="form_family_members_staff" :data="gr" :ywdy="ywdy" :ywbh="ywbh" :canEdit="canEdit(gr)" :isStaff="isStaff" :isMiddleman="isMiddleman" :isAgent="isAgent"></familyMembersStaff>
                        </template>
                        <template v-else-if="versionType.indexOf('重庆')<0&&ywdy.hddy.sjywmc!='存量房国有建设用地使用权及房屋所有权注销登记'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1&&$bit.isBRFn(gr)&& $bit.isGRFn(gr.zjlb)">
                          <familyMembers ref="form_family_members" :data="gr" :ywdy="ywdy" :ywbh="ywbh" :canEdit="canEdit(gr)" :isStaff="isStaff" :isMiddleman="isMiddleman" :isAgent="isAgent"></familyMembers>
                        </template>
                      </template>
                      <!-- 经办人 -->
                      <template v-if="gr.grlb.indexOf('代理') != -1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb != '抵押权'||versionType.indexOf('延安')!=-1">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="角色" v-model="gr.grlb" :items="dllbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="代理人全称" v-model="gr.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" noDefault required auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="电话号码" v-model="gr.lxdh" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                        </v-col>
                      </template>
                    </v-row>

                  </v-card-text>
                </v-card>
              </div>
              <div class="modules-content"  v-if="(gr.sfzsyddyqr&&gr.sfzsyddyqr=='是')">
                <v-card outlined class="pa-0 ma-0">
                  <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled  auto-grow label="抵押人银行全称" v-model="gr.grqch"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled  auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="抵押人银行证件号码" v-model="gr.zjhm"></bit-input>
                    </v-col>
                  </v-row>
                </v-card>
              </div>
            </template>
          </template>
          <!-- 代理人 -->
          <template v-if="data.zjr.length>0">
            <template v-for="(gr,index) in data.zjr">
              <div class="modules-content" v-if="gr.zjrlb==='已登代理人'" :key="'index_yd_dlr' + index">
                <v-card outlined>
                  <div class="tool-btn-div" v-if="canEdit({},'dlr') && isStaff == '是'">
                    <template v-if="externalDevices">
                      <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                    </template>
                    <template>
                      <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                    </template>
                    <template>
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <template>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.hdczqllb != '抵押权'">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="角色" v-model="gr.grlb" :items="dllbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="代理人全称" v-model="gr.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" noDefault required auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                        </v-col>
                        <template v-if="isStaff=='是'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" :required="canEdit()" auto-grow label="电话号码" v-model="gr.lxdh" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          </v-col>
                        </template>
                        <template v-else>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="电话号码" v-model="gr.lxdh" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          </v-col>
                        </template>
                      </template>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </template>
          </template>
        </template>
        <!-- 债务人 -->
        <template v-if="data.yd_gr.length > 0 && ywdy.hddy.hdczqllb=='抵押权'">
          <div class="modules-div" v-show="!scanShow">
            <div class="bit-title">
              <bit-title :title="versionType.indexOf('延安')!=-1?'借款人':'债务人'">
                <template slot="btn" v-if="canEdit1()">
                  <v-btn title="添加" class="add-btn px-0" depressed text color="primary" @click="addZwrFn">
                    <v-icon size="36">mdi-plus-circle</v-icon>
                  </v-btn>
                </template>
              </bit-title>
            </div>
            <template v-if="data.yd_gr.length == 0">
              <div class="modules-content"></div>
            </template>
            <template v-if="data.yd_gr.length > 0">
              <template v-for="(gr, index) in data.yd_gr">
                <div class="modules-content" v-if="(gr.grlb.indexOf('债务人') !=-1) || (gr.js.indexOf('债务人') !=-1)" :key="'index_yd_zwr' + index">
                  <v-card outlined>
                    <div class="tool-btn-div" v-if="canEdit1()">
                      <template v-if="gr.grlb.indexOf('债务人') != -1 && externalDevices">
                        <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                      </template>
                      <template v-if="gr.grlb.indexOf('债务人') != -1">
                        <v-btn title="移除" class="del-btn" depressed text color="error" @click="delZwrFn(gr)">
                          <v-icon size="36">mdi-minus-circle</v-icon>
                        </v-btn>
                      </template>
                    </div>
                    <v-card-text class="pa-1 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <!-- 债务人 -->
                        <template>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit1()" :required="canEdit1()" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch" :rules="canEdit1()?formRules.maxLength(20):[]"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select :disabled="!canEdit1()" noDefault :required="canEdit1()" auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="canEdit1()?formRules.NOEmpty:[]"></bit-select>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit1()" :required="canEdit1()" auto-grow label="证件号码" v-model="gr.zjhm" :rules="canEdit1()?(gr.zjlb=='居民身份证'?formRules.IDRules:formRules.maxLength(50)):[]"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit1()" :required="canEdit1()" auto-grow label="电话号码" v-model="gr.lxdh" :rules="canEdit1()?formRules.maxLength(11):[]"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input :disabled="!canEdit1()" auto-grow label="微信号" v-model="gr.wxno" :rules="formRules.nullableAndMaxLength(40)"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit1()" auto-grow label="联系地址" v-model="gr.dz" :rules="formRules.nullableAndMaxLength(200)"></bit-input>
                          </v-col>
                        </template>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </template>
            </template>
          </div>
        </template>
				<!-- 担保人 宝鸡 -->
				<template v-if="data.yd_gr.length > 0 && ywdy.hddy.hdczqllb=='抵押权'&&versionType.indexOf('宝鸡')!=-1">
				  <div class="modules-div" v-show="!scanShow">
				    <div class="bit-title">
				      <bit-title :title="'担保人'">
				        <template slot="btn" v-if="canEdit1()">
				          <v-btn title="添加" class="add-btn px-0" depressed text color="primary" @click="addDbrFn">
				            <v-icon size="36">mdi-plus-circle</v-icon>
				          </v-btn>
				        </template>
				      </bit-title>
				    </div>
				    <template v-if="data.yd_gr.length == 0">
				      <div class="modules-content"></div>
				    </template>
				    <template v-if="data.yd_gr.length > 0">
				      <template v-for="(gr, index) in data.yd_gr">
				        <div class="modules-content" v-if="(gr.grlb.indexOf('担保人') !=-1) || (gr.js.indexOf('担保人') !=-1)" :key="'index_yd_dbr' + index">
				          <v-card outlined>
				            <div class="tool-btn-div" v-if="canEdit1()">
				              <template v-if="gr.grlb.indexOf('担保人') != -1 && externalDevices">
				                <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
				              </template>
				              <template v-if="gr.grlb.indexOf('担保人') != -1">
				                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delDbrFn(gr)">
				                  <v-icon size="36">mdi-minus-circle</v-icon>
				                </v-btn>
				              </template>
				            </div>
				            <v-card-text class="pa-1 pb-3 pt-1">
				              <v-row class="pa-0 ma-0">
				                <!-- 担保人 -->
				                <template>
				                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				                    <bit-input :disabled="!canEdit1()" :required="canEdit1()" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch" :rules="canEdit1()?formRules.maxLength(20):[]"></bit-input>
				                  </v-col>
				                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				                    <bit-select :disabled="!canEdit1()" noDefault :required="canEdit1()" auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="canEdit1()?formRules.NOEmpty:[]"></bit-select>
				                  </v-col>
				                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				                    <bit-input :disabled="!canEdit1()" :required="canEdit1()" auto-grow label="证件号码" v-model="gr.zjhm" :rules="canEdit1()?(gr.zjlb=='居民身份证'?formRules.IDRules:formRules.maxLength(50)):[]"></bit-input>
				                  </v-col>
				                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				                    <bit-input :disabled="!canEdit1()" :required="canEdit1()" auto-grow label="电话号码" v-model="gr.lxdh" :rules="canEdit1()?formRules.maxLength(11):[]"></bit-input>
				                  </v-col>
				                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
				                    <bit-input :disabled="!canEdit1()" auto-grow label="微信号" v-model="gr.wxno" :rules="formRules.nullableAndMaxLength(40)"></bit-input>
				                  </v-col>
				                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				                    <bit-input :disabled="!canEdit1()" auto-grow label="联系地址" v-model="gr.dz" :rules="formRules.nullableAndMaxLength(200)"></bit-input>
				                  </v-col>
				                </template>
				              </v-row>
				            </v-card-text>
				          </v-card>
				        </div>
				      </template>
				    </template>
				  </div>
				</template>
      </v-form>
    </div>
    <!-- <v-container v-show="scanShow" class="pa-5 pa-md-6 pa-lg-10" style="display: flex; justify-content: center; align-items: center">
      <v-card max-width="375" elevation="12" style="position: relative; width: 100%">
        <v-row class="ma-0 px-5" justify="center" style="padding-top: 20px; flex-direction: column; align-items: center">
          <template>
            <div class="t">
              <div class="l"><span style="white-space: normal; word-break: break-all">请保存二维码,发送给申请人,使用APP扫码签字</span></div>
            </div>
          </template>
        </v-row>
        <v-row class="ma-4" justify="center">
          <div id="qrCode" ref="qrCodeDiv"></div>
        </v-row>
        <div class="mt-2" style="
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin-bottom: 10px;
          ">
          <v-btn class="px-3" large dark color="#FF9652" @click="close">关闭</v-btn>
        </div>
      </v-card>
    </v-container> -->
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import familyMembers from '@/components/modules/familyMembers.vue';
import familyMembersStaff from '@/components/modules/familyMembersStaff.vue';
import QRCode from 'qrcodejs2';
export default {
  name: 'yd_gr2',
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      }
    },
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      }
    },
    title: {
      type: String,
      default: ''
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
    },
    notitle: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    isGR: {
      type: Boolean,
      default: false
    },
    forceNoChange: {
      type: Boolean,
      default: false
    }
  },
  components: { familyMembers, familyMembersStaff },
  data() {
    return {
      formRules,
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      versionType: window.baseConfig.versionType,
      grlbOpts: [],
      dllbOpts: [],
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
      //新增
      scanShow: false,
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      externalDevices: null,
			ydCanEdit:false,
    };
  },
  async created() {
    //线下一体机时 若转出方地址为空则为身份证地址 不然则为系统保留的地址
    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
      if (this.$route.query.paramId) {
        if (JSON.parse(sessionStorage.getItem(this.$route.query.paramId)).ydgr_dz) {
          this.data.yd_gr.forEach(v => {
            if (!(v.dz)) {
              v.dz = JSON.parse(sessionStorage.getItem(this.$route.query.paramId)).ydgr_dz
            }
          })
        }
      }
    }
    await this.getGrlbDicFn(this.ywdy.hddy);
		//邢台抵押默认添加债务人
		if(this.canEdit1()&&this.versionType.indexOf('邢台')!=-1&&this.ywdy.hddy.hdczqllb=='抵押权'&&this.ywdy.hddy.sjywmc.indexOf('注销') == -1){
			let zwrCunt = 0;
			this.data.yd_gr.forEach(gr=>{
				if(gr.grlb=='债务人'||gr.js=='债务人'){
					zwrCunt++;
				}
			})
			if(zwrCunt<1){
				this.addZwrFn()
			}
		}
		if(this.versionType.indexOf('铜陵')!=-1&&(this.ywdy.hddy.sjywmc==='期房按揭'||this.ywdy.hddy.sjywmc==='现房按揭')){
			this.ydCanEdit = true
		}

    if(this.versionType.indexOf('铜陵')!=-1&&this.ywdy.hddy.sjywmc==='存量房抵押更正'){
			this.ydCanEdit = true
		}
  },
  watch: {},
  methods: {
    //面对面:改手机号、微信号为不必填。20210616
    isBT() {
      if (this.isStaff === '是') {
        return false;
      } else {

      }
    },
    close() {
      this.scanShow = false;
    },
    reset() {
      if (this.$refs.form_family_members_staff && this.$refs.form_family_members_staff[0]) {
        this.$refs.form_family_members_staff[0].reset();
      }
      if (this.$refs.form_family_membersthis.$refs.form_family_members[0]) {
        this.$refs.form_family_members[0].reset();
      }
      this.$refs.form_yd_gr2.reset();
    },
    validate() {
      if (this.$refs.form_family_members_staff && this.$refs.form_family_members_staff[0]) {
        return this.$refs.form_yd_gr2.validate() && this.$refs.form_family_members_staff[0].validate();
      } else if (this.$refs.form_family_members && this.$refs.form_family_members[0]) {
        return this.$refs.form_yd_gr2.validate() && this.$refs.form_family_members[0].validate();
      } else {
        return this.$refs.form_yd_gr2.validate();
      }
    },
    dealJtcyFn() {
      if (this.$refs.form_family_members_staff) {
        if (this.$refs.form_family_members_staff.length > 0) {
          this.$refs.form_family_members_staff.forEach(val => {
            val.dealJtcyFn();
          })
        }
      } else if (this.$refs.form_family_members) {
        if (this.$refs.form_family_members.length > 0) {
          this.$refs.form_family_members.forEach(val => {
            val.dealJtcyFn();
          })
        }
      }
    },
    //获取getGrlbDic
    async getGrlbDicFn(data) {
      await this.$loading.show();
      data.qllb = data.hdczqllb;
      data.sfyd = '已登';
      await this.$api.getGrlbDic(data).then(async res => {
        this.grlbOpts = res.filter(val => {
          return val.dicValue.indexOf('代理') == -1;
        });
        this.dllbOpts = res.filter(val => {
          return val.dicValue.indexOf('代理') != -1;
        });
        await this.$loading.hide();
      });
    },
    //已登 只能添加代理人
    addGrFn(dlr) {
      console.log(this.confirm, this.dllbOpts[0]);
			if(dlr!='是'&&this.ydCanEdit){
				this.$confirm('请选择您要添加的类型',[{text:'抵押人',onPress:()=>{
					this.data.yd_gr.push({
					  qllb: '抵押权',
					  grlb: '抵押人',
					  js: '抵押人',
					  grqch: '',
					  zjlb: '居民身份证',
					  zjhm: '',
					  lxdh: '',
					  hj: '',
					  wxno: '',
					  dz: '',
					  mz: '',
					  gj: '',
					  sshy: '',
					  fzjg: '',
					  sfyx: '1'
					});
				}},{text:'代理人',onPress:()=>{
					this.addGrFn('是');
				}}])
				return false;
			}
      if (this.confirm.isStaff == '是') {
        //代理人要放到zjr分组
        this.data.zjr.push({
          dwlb: '',
          dwqch: '',
          dwxh: '',
          grqch: '',
          grxh: '',
          zjhm: '',
          zjlb: '居民身份证',
          zjrlb: '已登代理人',
          qllb: this.ywdy.hddy.hdczqllb,
          grlb: this.dllbOpts[0].dicKey,
          js: this.dllbOpts[0].dicKey,
          lxdh: '',
          wxno: '',
          sfyx: '1'
        })
      } else {
        this.data.yd_gr.push({
          qllb: this.ywdy.hddy.hdczqllb,
          grlb: this.dllbOpts[0].dicKey,
          js: this.dllbOpts[0].dicKey,
          grqch: '',
          zjlb: '居民身份证',
          zjhm: '',
          lxdh: '',
          hj: '',
          wxno: '',
          dz: '',
          mz: '',
          gj: '',
          sshy: '',
          fzjg: '',
          sfyx: '1'
        });
      }

    },
    //已登 只能删除代理人
    async delGrFn(gr) {
      if (gr.grlb.indexOf('代理') != -1) {
        await this.$loading.show();
        gr.sfyx = '0';
        this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
        this.data.yd_gr.splice(this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
        await this.$loading.hide();
      } else if(this.ydCanEdit){
				if (this.$bit.returnQLRLenFn(this.data, this.ywdy.hddy).ydLen > 1 || gr.grlb.indexOf('代理') != -1) {
				  gr.sfyx = '0';
				  this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
				  this.data.yd_gr.splice(this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
				  await this.$loading.hide();
				} else {
				  await this.$loading.hide();
				  await this.$message.warning('至少需要一个权利人!');
				}
			} else {
        await this.$loading.hide();
        await this.$message.warning('不能删除该权利人!');
      }
    },
    //添加债务人
    addZwrFn() {
      this.data.yd_gr.push({
        qllb: '',
        grlb: '债务人',
        js: '债务人',
        grqch: '',
        zjlb: '居民身份证',
        zjhm: '',
        lxdh: '',
        hj: '',
        wxno: '',
        dz: '',
        mz: '',
        gj: '',
        sshy: '',
        fzjg: '',
        sfyx: '1'
      });
    },
    //删除债务人
    async delZwrFn(gr) {
      await this.$loading.show();
			//20230912 邢台抵押债务人必填
			//至少一个债务人
			if(this.versionType.indexOf('邢台')!=-1){
				let zwrCunt = 0;
				this.data.yd_gr.forEach(gr=>{
					if(gr.grlb=='债务人'||gr.js=='债务人'){
						zwrCunt++;
					}
				})
				if(zwrCunt>1){
					gr.sfyx = '0';
					this.data.yd_gr.splice(this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
					await this.$loading.hide();
				}else{
					await this.$loading.hide();
					 await this.$message.warning('至少有一个债务人!');
				}
			}else{
				gr.sfyx = '0';
				this.data.yd_gr.splice(this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
				await this.$loading.hide();
			}
    },
		//添加担保人
		addDbrFn() {
		  this.data.yd_gr.push({
		    qllb: '',
		    grlb: '担保人',
		    js: '担保人',
		    grqch: '',
		    zjlb: '居民身份证',
		    zjhm: '',
		    lxdh: '',
		    hj: '',
		    wxno: '',
		    dz: '',
		    mz: '',
		    gj: '',
		    sshy: '',
		    fzjg: '',
		    sfyx: '1'
		  });
		},
		//删除担保人
		async delDbrFn(gr) {
		  await this.$loading.show();
		  gr.sfyx = '0';
		  this.data.yd_gr.splice(this.data.yd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), 1);
		  await this.$loading.hide();
		},
    //外设读卡
    async cardOCR(gr) {
      let params = {
        name: 'cardOCR',
        uuid: this.$bit.uuid()
      }
      await this.externalDevices.cardOCR(params).then(res => {
        gr.grqch = res.value.grqch;
        gr.zjhm = res.value.zjhm;
        gr.zjlb = res.value.zjlb;
      })
    },
    //外设签名(先实名在签字)
    async signature(gr) {
      if (this.data.ywbh) {
        //北海线下不进行身份证固化
        //20210616 张老师指示铜陵线下不进行人证固化
        if (this.versionType.indexOf('北海') != -1||this.versionType.indexOf('济源') != -1) {
          let params = {
            gr: {
              grqch: gr.grqch,
              zjhm: gr.zjhm,
              zjlb: gr.zjlb,
            },
            hddy:this.ywdy.hddy,
            ywbh: this.data.ywbh,
            name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
            uuid: this.$bit.uuid(),
          };
          await this.externalDevices.signature(params).then(async (res1) => {
            console.log("返回的数据:", res1);
            await this.$loading.show();
            let arr = [
              {
                zjmc: "电子签名",
                czzt: gr.grqch,
                czztdm: gr.zjhm,
                suffix: "png",
                imgdata: res1.value.img,
              },
            ];
            if (params.name == "signbitKycFn") {
              arr.unshift({
                zjmc: "现场照",
                czzt: gr.grqch,
                czztdm: gr.zjhm,
                imgdata: res1.value.cameraImage,
              });
            }
            console.log(arr);
            this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
              try {
                this.$parent.$parent.$children[
                  this.$parent.$parent.$children.length - 1
                ].$children[0].refresh();
                await this.$loading.hide();
              } catch (e) {
                await this.$loading.hide();
              }
            });
          });
        } 
        else if(this.versionType.indexOf('铜陵') != -1) {
          let params = {
            gr: {
              grqch: gr.grqch,
              zjhm: gr.zjhm,
              zjlb: gr.zjlb,
            },
            ywbh: this.data.ywbh,
            name: "pdfshow", //铜陵签名时预览合同等pdf
            uuid: this.$bit.uuid(),
          };
          await this.externalDevices.pdfshowAndsignature(params).then(async (res1) => {
            console.log("返回的数据:", res1);
            // await this.$loading.show();
            // let arr = [
            //   {
            //     zjmc: "电子签名",
            //     czzt: gr.grqch,
            //     czztdm: gr.zjhm,
            //     suffix: "png",
            //     imgdata: res1.value.img,
            //   },
            // ];
            // arr.unshift({
            //   zjmc: "现场照",
            //   czzt: gr.grqch,
            //   czztdm: gr.zjhm,
            //   imgdata: res1.value.cameraImage,
            // });
            // this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
              try {
                this.$parent.$parent.$children[this.$parent.$parent.$children.length - 1].$children[0].refresh();
                await this.$loading.hide();
              } catch (e) {
                await this.$loading.hide();
              }
            // });
          }).catch(err => {
            console.log(err)
          });
        }
        else {
          await this.$bit.sfzable(this.data.ywbh).then(async (res) => {
            let wjxh;
            let wjmc;
            let uploadState = false;
            let sfzlist = ['身份证', '居民身份证', '转入方身份证', '转出方身份证']
            res.total.forEach((v) => {
              if (sfzlist.indexOf(v.wjmc) != -1) {
                uploadState = true;
                wjxh = v.wjxh;
                wjmc = v.wjmc;
                if (v.uploadList.length > 0) {
                  v.uploadList.forEach((m) => {
                    if (m.czztdm == gr.zjhm) {
                      uploadState = false;
                    }
                  });
                }
              }
            });
            if (uploadState) {
              await this.$idcardUpload(
                this.data.ywbh,
                res.total,
                gr,
                wjxh,
                wjmc
              ).then(async (res0) => {
                if (res0) {
                  let params = {
                    gr: {
                      grqch: gr.grqch,
                      zjhm: gr.zjhm,
                      zjlb: gr.zjlb,
                    },
                    hddy:this.ywdy.hddy,
                    ywbh: this.data.ywbh,
                    name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
                    uuid: this.$bit.uuid(),
                  };
                  await this.externalDevices.signature(params).then(async (res1) => {
                    console.log("返回的数据:", res1);
                    await this.$loading.show();
                    let arr = [
                      {
                        zjmc: "电子签名",
                        czzt: gr.grqch,
                        czztdm: gr.zjhm,
                        suffix: "png",
                        imgdata: res1.value.img,
                      },
                    ];
                    if (params.name == "signbitKycFn") {
                      arr.unshift({
                        zjmc: "现场照",
                        czzt: gr.grqch,
                        czztdm: gr.zjhm,
                        imgdata: res1.value.cameraImage,
                      });
                    }
                    console.log(arr);
                    this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
                      try {
                        this.$parent.$parent.$children[
                          this.$parent.$parent.$children.length - 1
                        ].$children[0].refresh();
                        await this.$loading.hide();
                      } catch (e) {
                        await this.$loading.hide();
                      }
                    });
                  });
                }
              });
            } else {
              let params = {
                gr: {
                  grqch: gr.grqch,
                  zjhm: gr.zjhm,
                  zjlb: gr.zjlb,
                },
                hddy:this.ywdy.hddy,
                ywbh: this.data.ywbh,
                name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
                uuid: this.$bit.uuid(),
              };
              await this.externalDevices.signature(params).then(async (res1) => {
                console.log("返回的数据:", res1);
                await this.$loading.show();
                let arr = [
                  {
                    zjmc: "电子签名",
                    czzt: gr.grqch,
                    czztdm: gr.zjhm,
                    suffix: "png",
                    imgdata: res1.value.img,
                  },
                ];
                if (params.name == "signbitKycFn") {
                  arr.unshift({
                    zjmc: "现场照",
                    czzt: gr.grqch,
                    czztdm: gr.zjhm,
                    imgdata: res1.value.cameraImage,
                  });
                }
                console.log(arr);
                this.$bit.autoUpLoadFn(arr, this.data.ywbh).then(async (res) => {
                  try {
                    this.$parent.$parent.$children[
                      this.$parent.$parent.$children.length - 1
                    ].$children[0].refresh();
                    await this.$loading.hide();
                  } catch (e) {
                    await this.$loading.hide();
                  }
                });
              });
            }
          });
        }
      } else {
        this.$confirm("未获取到业务编号!", [{ text: "知道了" }]);
      }
    },
    //外设实名
    async bitKycFn(gr) {
      let params = {
        gr: {
          grqch: gr.grqch,
          zjhm: gr.zjhm,
          zjlb: gr.zjlb
        },
        name: 'bitKycFn',
        hddy: { sfrmrz: 1 },
        uuid: this.$bit.uuid()
      }
      await this.externalDevices.bitKycFn(params).then(async res => {
        if (res.value.result) {
          await this.$message.success('认证对比通过!');
        }
      })
    },
    canEdit(gr, zd) {

      //20240605 铜陵期房/现房预抵押 默认返回true 看不懂判断 太复杂 
      if(this.versionType.indexOf('铜陵')!=-1&&(this.ywdy.hddy.sjywmc==='期房按揭'||this.ywdy.hddy.sjywmc==='现房按揭')){
        return true
      }
      //
			if(this.ydCanEdit){
				if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
				  return true;
				} else {
				  return false;
				}
			}
      if (this.ywdy.hddy.sjywmc.indexOf('补证换证') != -1) {
        return false
      }
      //添加北海是否能编辑判断 产生资金监管子账号后不可编辑数据
      if (this.versionType.indexOf('北海') >= 0 && this.data && this.data.zjjg && this.data.zjjg.jgzhmc && this.data.hd.sjywmc == '存量房转移（买卖）') {
        return false
      }
      //期房买卖更人 可修改
      if (this.isGR) {
        return true;
      }
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      }
      //这里添加一个判断  如果传入了forceNoChange 为true 则不允许修改
      if (this.forceNoChange) {
        return false
      }

      if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        if (zd && (zd == 'lxdh' || zd == 'wxno' || zd == 'dlr')) {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        if (this.confirm.dlr == '是') {
          return false;
        } else {
          return false;
        }
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else {
          return false;
        }
      } else {
        if (this.isMiddleman == '是') {
          if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
            return false;
          } else {
            return true;
          }
        } else if (this.isStaff == '是') {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
            return true;
          } else {
            return false;
          }
        } else {
          return this.$bit.canEditYDFn(this.data, this.confirm);
        }
      }
    },
    //债务人 是否能够编辑
    canEdit1() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        if (this.confirm.dlr == '是' && this.data.hd.hdwzh == '首活动' && this.ywdy.hddy.hdczqllb == '所有权') {
          return true;
        } else {
          return false;
        }
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else {
          return false;
        }
      } else {
        if (this.isMiddleman == '是') {
          if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
            return false;
          } else {
            return true;
          }
        } else if (this.isStaff == '是') {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
            return true;
          } else if (this.ywdy.hddy.hdczqllb == '抵押权' && this.confirm.isJD == '是') {
            return (this.$bit.canEditJDFn(this.data, this.confirm));
          } else {
            return false;
          }
        } else if (this.zjrModel) {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动') {
            return true;
          } else {
            return false;
          }
        } else {
          return this.$bit.canEditJDFn(this.data, this.confirm);
        }
      }
    },
    //能否编辑 汪佳琦20240625-002
    canEdit2(){
      if(this.grInfo){
        if(this.versionType.indexOf('铜陵')!=-1&&(this.ywdy.hddy.sjywmc=='存量房抵押'||this.ywdy.hddy.sjywmc=='存量房最高额抵押')&&(this.grInfo.dqdwlb.indexOf('资规')!=-1||this.grInfo.dqdwlb.indexOf('银行')!=-1||this.grInfo.dqdwlb.indexOf('担保企业')!=-1)){
          return true
        }else{
          return false
        }
      }else{
        console.log(51235645,this.grInfo)
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.tip-span {
  padding: 0 8px;
  font-size: 16px;
  display: inline-block;
  text-indent: 5px;
  color: #f0ad4e;
  line-height: 20px;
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
</style>
