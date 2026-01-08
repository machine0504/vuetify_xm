<template>
  <!-- 将登人 -->
  <div>
    <div class="modules-div" v-show="!scanShow">
      <v-form ref="form_jd_gr2" lazy-validation>
        <div class="bit-title">
          <bit-title :title="title">
            <template slot="btn">
              <!-- 代理人模式 所有权-->
              <template
                v-if="hasDlr&&isStaff != '是' && (ywdy.hddy.hdczqllb === '所有权' || ywdy.hddy.hdczqllb === '用益权') && (canEdit() || ywdy.hddy.sjywmc == '房屋租赁备案注销') && data.hd.jfjfz != '是' && ywdy.hddy.hdbgdnr.indexOf('更内容') == -1 && versionType.indexOf('重庆') < 0 && ywdy.hddy.sjywmc.indexOf('存量房异议登记') == -1">
                <v-switch class="bit-list-switch" v-model="zjrModel" label="代理人模式"
                  @change="zjrModelChangeFn"></v-switch>
              </template>
              <!-- 存量房异议登记 资规账号也可开启代理人模式 -->
              <template v-else-if="ywdy.hddy.sjywmc === '存量房异议登记' && grInfo && grInfo.dqdwlb && grInfo.dqdwlb.indexOf('资规') != -1 && canEdit()">
                <v-switch class="bit-list-switch" v-model="zjrModel" label="代理人模式" @change="zjrModelChangeFn"></v-switch>
              </template>
              <template v-if="canEdit({}, 'dlr') && (isStaff == '是' || isAgent == '是' || zjrModel) && showadd">
                <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn">
                  <v-icon size="36">mdi-plus-circle</v-icon>
                </v-btn>
              </template>
            </template>
          </bit-title>
        </div>
        <template v-if="data.jd_gr.length == 0 || tlyydj">
          <template v-if="ywdy.hddy.sjywmc === '存量房异议登记'">
            <template v-for="(gr, index) in data.jd_gr">
              <template
                v-if="gr.qllb == ywdy.hddy.hdczqllb && (gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
                <div class="modules-content" :key="'index_jd_gr' + index">
                  <div class="tool-btn-div" v-if="grInfo && grInfo.dqdwlb && grInfo.dqdwlb.indexOf('资规') != -1">
                    <template v-if="canEdit() && externalDevices && isStaff == '是'">
                      <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                    </template>
                    <template v-if="canEdit({}, 'dlr') && isStaff == '是'">
                      <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                    </template>
                    <template v-if="canEdit() && (!zjrModel || (zjrModel && gr.grlb.indexOf('代理') == -1))">
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input auto-grow label="姓名" :rules="formRules.NOEmpty" required
                        v-model="gr.grqch"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select required auto-grow label="证件名称" :items="tempSelectList.zjzl_ty" itemValue="dickey"
                        itemText="dicvalue" :rules="formRules.NOEmpty" v-model="gr.zjlb"></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input auto-grow label="证件号码" required :rules="[...formRules.NOEmpty, ...formRules.IDRules]"
                        v-model="gr.zjhm"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input required auto-grow label="电话号码" :rules=formRules.NOEmpty v-model="gr.lxdh"></bit-input>
                    </v-col>
                  </v-row>
                </div>
              </template>
            </template>
          </template>
          <template v-if="changedlr">
            <template v-for="(gr, index) in data.zjr">
              <div class="modules-content"
                v-if="gr.zjrlb === '将登代理人' && (!gr.grlb || gr.grlb && gr.grlb.indexOf('解除限制') == -1)"
                :key="'index_jd_dlr' + index">
                <v-card outlined>
                  <div class="tool-btn-div">
                    <template>
                      <template v-if="canEdit() && externalDevices && isStaff == '是'">
                        <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                      </template>
                      <template v-if="canEdit({}, 'dlr') && isStaff == '是'">
                        <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                      </template>
                      <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addzjr">
                        <v-icon size="36">mdi-plus-circle</v-icon>
                      </v-btn>
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <template>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="ywdy.hddy.hdczqllb != '抵押权' || versionType.indexOf('延安') != -1">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="角色"
                            v-model="gr.grlb" :items="dllbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input required auto-grow label="代理人全称" v-model="gr.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select noDefault required auto-grow label="证件名称" v-model="gr.zjlb"
                            :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"
                            :rules="formRules.NOEmpty"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                        </v-col>
                        <template v-if="isStaff == '是'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-if="versionType.indexOf('北海') >= 0 && ywdy.hddy.sjywmc == '期房限制备案新建'" auto-grow
                              label="电话号码" v-model="gr.lxdh"></bit-input>
                            <bit-input v-else required auto-grow label="电话号码" v-model="gr.lxdh"
                              :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          </v-col>
                        </template>
                        <template v-else>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input required auto-grow label="电话号码" v-model="gr.lxdh"
                              :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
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

        <template v-if="data.jd_gr.length > 0 && !tlyydj">
          <!-- 抵押权 -->
          <template
            v-if="gjjDwxx.grqch && isStaff != '是' && ywdy.hddy.hdczqllb === '抵押权' && ywdy.hddy.sjywmc.indexOf('抵(抵押)') != -1 && canEdit()">
            <!-- 贷款方式 -->
            <div class="dkfs-div px-1 pt-3 pb-1" style="display: flex;justify-content: flex-end;align-items: center;">
              <span style="margin-right: 4px;">贷款方式:</span>
              <v-radio-group class="bit-label-radio-group" v-model="dkfs" row @change="dkfsChangeFn">
                <v-radio class="bit-radio" label="商业" value="商业"></v-radio>
                <v-radio class="bit-radio" label="公积金" value="公积金"></v-radio>
                <v-radio class="bit-radio" label="组合" value="组合"></v-radio>
              </v-radio-group>
            </div>
          </template>
          <template v-for="(gr, index) in data.jd_gr">
            <template
              v-if="gr.qllb == ywdy.hddy.hdczqllb && (gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
              <div class="modules-content" :key="'index_jd_gr' + index">
                <v-card outlined>
                  <div class="tool-btn-div" v-if="(isStaff == '是' || isAgent == '是' || zjrModel)">
                    <template v-if="canEdit() && externalDevices && isStaff == '是'">
                      <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                    </template>
                    <template v-if="canEdit({}, 'dlr') && isStaff == '是'">
                      <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                    </template>
                    <template v-if="canEdit() && (!zjrModel || (zjrModel && gr.grlb.indexOf('代理') == -1))">
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <div v-if="ywdy.hddy.sjywmc == '存量房抵押变更' && grInfo.dqdwlb.indexOf('有房家庭') != -1 && canEdit()"
                    class="tool-btn-div">
                    <template>
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <span class="tip-span"
                      v-if="gr.grlb == '受让方' && $bitconfig.showZFTC(ywdy.hddy) && $bit.isGRFn(gr.zjlb)">根据税务部门要求,需如实填写家庭房屋套次信息,否则将承担相应法律责任。</span>
                    <v-row class="pa-0 ma-0">
                      <!-- 权利人 -->
                      <template v-if="gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方'">
                        <template
                          v-if="gr.grlb == '受让方' || gr.grlb == '抵押权人' || (gr.grlb == '承租方' && versionType.indexOf('铜陵') < 0) || gr.grlb == '限制方'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                              :required="canEdit(gr)" auto-grow label="角色" v-model="gr.grlb"
                              :items="zjrModel ? grlbOpts : allOpts" itemValue="dicKey" itemText="dicValue"
                              @change="grlbChangeFn(gr)" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                            <bit-select v-else disabled auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts"
                              itemValue="dicKey" itemText="dicValue"></bit-select>
                          </v-col>
                        </template>
                        <template v-if="gr.grlb == '承租方' && versionType.indexOf('铜陵') != -1 && isStaff == '是'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                              :required="canEdit(gr)" auto-grow label="角色" v-model="gr.grlb"
                              :items="zjrModel ? grlbOpts : allOpts" itemValue="dicKey" itemText="dicValue"
                              @change="grlbChangeFn(gr)" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                          </v-col>
                        </template>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'"
                            v-model="gr.grqch" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          <bit-input v-else disabled auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'"
                            v-model="gr.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            noDefault :required="canEdit(gr)" auto-grow label="证件名称" v-model="gr.zjlb"
                            :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                          <bit-input v-else disabled auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="证件号码" v-model="gr.zjhm"
                            :rules="(gr.zjlb == '居民身份证' && canEdit(gr)) ? [...formRules.NOEmpty, ...formRules.IDRules] : (canEdit(gr) ? formRules.NOEmpty : [])"></bit-input>
                          <bit-input v-else disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showHJ()">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="户籍" v-model="gr.hj"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          <bit-input v-else :disabled="!canEdit(gr)" auto-grow label="户籍" v-model="gr.hj"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel"
                            :disabled="!canEdit(gr, 'lxdh')"
                            :required="canEdit(gr, 'lxdh') && (versionType.indexOf('北海') < 0 || ywdy.hddy.sjywmc.indexOf('限制') < 0)"
                            auto-grow label="电话号码" v-model="gr.lxdh"
                            :rules="(canEdit(gr, 'lxdh') && (versionType.indexOf('北海') < 0 || ywdy.hddy.sjywmc.indexOf('限制') < 0)) ? formRules.NOEmpty : []"></bit-input>
                          <bit-input v-else disabled auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="$bit.isGRFn(gr.zjlb) && $bitconfig.showWX()">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel"
                            :disabled="!canEdit(gr, 'wxno')" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          <bit-input v-else disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr, 'dz')"
                            auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                          <bit-input v-else disabled auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="$bit.isGRFn(gr.zjlb) && $bitconfig.showJYZXZ() && (versionType.indexOf('北海') < 0 || ywdy.hddy.sjywmc.indexOf('限制') < 0)">
                          <bit-select :disabled="!canEdit(gr) && +gr.sfyx != 1" :required="canEdit(gr)" auto-grow
                            label="交易者性质" v-model="gr.jyzxz" :items="tempSelectList.grxz" itemValue="dickey"
                            itemText="dickey" noDefault :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                        </v-col>
                        <!-- 20221101 住建 审批局 非首活动隐藏是否持证  PS：应保持数据的一致性-->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="ywdy.hddy.hdczqllb == '所有权' && ywdy.hddy.sjywmc != '商品房交易备案确认'">
                          <template v-if="ywdy.hddy.hdwzh == '首活动'">
                            <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
                              <bit-select :disabled="(!canEdit(gr) && +gr.sfyx != 1) && (!sfczCanEdit(gr))"
                                :required="canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)" auto-grow label="是否持证"
                                v-model="gr.sfcz"
                                :items="[{ dicKey: '是', dicValue: '是' }, { dicKey: '否', dicValue: '否' }]"
                                :rules="(canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)) ? formRules.NOEmpty : []"
                                itemValue="dicKey" itemText="dicValue"></bit-select>
                            </template>
                            <template v-else>
                              <template v-if="ywdy.hddy.ywdyxh != '92300'&&ywdy.hddy.ywdyxh!='92400'">
                                <bit-select :disabled="(!canEdit(gr) && +gr.sfyx != 1) && (!sfczCanEdit(gr))"
                                  :required="canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)" auto-grow label="是否持证"
                                  :hint="versionType.indexOf('铜陵') >= 0 ? '共同持证只需一人选是,其他共有人选否;单独持证,需所有转入方选是,每增加一本证工本费10元' : ''"
                                  noDefault v-model="gr.sfcz"
                                  :items="[{ dicKey: '是', dicValue: '是' }, { dicKey: '否', dicValue: '否' }]"
                                  :rules="(canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)) ? formRules.NOEmpty : []"
                                  itemValue="dicKey" itemText="dicValue"></bit-select>
                              </template>
                            </template>
                          </template>
                          <template
                            v-if="ywdy.hddy.hdwzh != '首活动' && (grInfo.dwinfo.dwlb.indexOf('住建') == -1 && grInfo.dwinfo.dwlb.indexOf('审批') == -1)">
                            <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
                              <bit-select :disabled="(!canEdit(gr) && +gr.sfyx != 1) && (!sfczCanEdit(gr))"
                                :required="canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)" auto-grow label="是否持证"
                                v-model="gr.sfcz"
                                :items="[{ dicKey: '是', dicValue: '是' }, { dicKey: '否', dicValue: '否' }]"
                                :rules="(canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)) ? formRules.NOEmpty : []"
                                itemValue="dicKey" itemText="dicValue"></bit-select>
                            </template>
                            <template v-else>
                              <bit-select :disabled="(!canEdit(gr) && +gr.sfyx != 1) && (!sfczCanEdit(gr))"
                                :required="canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)" auto-grow label="是否持证"
                                noDefault v-model="gr.sfcz"
                                :items="[{ dicKey: '是', dicValue: '是' }, { dicKey: '否', dicValue: '否' }]"
                                :rules="(canEdit(gr) || +gr.sfyx == 1 || sfczCanEdit(gr)) ? formRules.NOEmpty : []"
                                itemValue="dicKey" itemText="dicValue"></bit-select>
                            </template>
                          </template>

                        </v-col>
                        <!-- 房屋套次  20210319 根据实际情况 将登不含本次交易房屋-->
                         <!-- 延安添加税费判断 -->
                        <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="(versionType.indexOf('延安')<0||data.businessinfo.yasfxsjf=='是')&&ywdy.hddy.sjywmc != '商品房交易备案确认' && $bitconfig.showZFTC(ywdy.hddy) && $bit.isGRFn(gr.zjlb) && ywdy.hddy.hdczqllb == '所有权' && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
                          <template v-if="versionType.indexOf('铜陵') != -1">
                            <template v-if="ywdy.hddy.ywdyxh != '92300'&&ywdy.hddy.ywdyxh!='92400'">
                              <bit-select :disabled="(!canEdit(gr) && +gr.sfyx != 1) && (!zftcCanEdit(gr))"
                                :required="canEdit(gr) || +gr.sfyx == 1 || zftcCanEdit(gr)" auto-grow label="家庭住房套数"
                                v-model="gr.jtzfts"
                                :items="[{ dicKey: '0', dicValue: '零套' }, { dicKey: '1', dicValue: '一套' }, { dicKey: '2', dicValue: '二套' }, { dicKey: '3', dicValue: '三套及以上' }]"
                                itemValue="dicKey" itemText="dicValue"
                                :rules="(canEdit(gr) || +gr.sfyx == 1 || zftcCanEdit(gr)) ? formRules.NOEmpty : []"
                                hint="不含本次交易房屋（指办理了产权证的房屋）">
                              </bit-select>
                            </template>
                          </template>
                          <template v-else>
                            <bit-radio :disabled="(!canEdit(gr) && +gr.sfyx != 1) && (!zftcCanEdit(gr))"
                              :required="canEdit(gr) || +gr.sfyx == 1 || zftcCanEdit(gr)" auto-grow label="家庭住房套数"
                              v-model="gr.jtzfts"
                              :items="[{ dicKey: '0', dicValue: '零套' }, { dicKey: '1', dicValue: '一套' }, { dicKey: '2', dicValue: '二套及以上' }]"
                              itemValue="dicKey" itemText="dicValue"
                              :rules="(canEdit(gr) || +gr.sfyx == 1 || zftcCanEdit(gr)) ? formRules.NOEmpty : []"
                              hint="不含本次交易房屋（指办理了产权证的房屋）"></bit-radio>
                          </template>
                        </v-col>
                        <v-col v-if='!showqlinfo' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :disabled="!canEdit(gr)" required auto-grow label="共有情况" v-model="gr.ql_gyqk"
                            :items="gyqk" @input="changefe" itemValue="dicvalue" itemText="dickey" noDefault>
                          </bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.ql_gyqk == '按份共有'">
                          <bit-input :disabled="!canEdit(gr)" required auto-grow label="共有份额" v-model="gr.ql_gyfe"
                            suffix="%" :rules="formRules.gyfeRules">
                          </bit-input>
                        </v-col>
                        <template
                          v-if="ywdy.hddy.sjywmc == '存量房抵押' && versionType.indexOf('延安') >= 0 && isStaff == '是'">
                          <dyqxx :ywdy="ywdy" :data='data' :qlarr='gr.dyxxsz'></dyqxx>
                        </template>
                        <!-- 家庭成员 -->
                        <template v-if="ywdy.hddy.ywdyxh != '92300'">
                          <template
                            v-if="ywdy.hddy.hdczqllb == '所有权' && ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && $bit.isGRFn(gr.zjlb) && (isMiddleman == '是' || isStaff == '是' || isAgent == '是' || zjrModel || confirm.jddlr == '是' || (confirm.haszjr == '是' && $bit.isBRFn(gr)))">
                            <familyMembersStaff ref="form_family_members_staff" :data="gr" :ywdy="ywdy" :ywbh="ywbh"
                              :canEdit="canEdit(gr) || jtcyCanEdit()" :isStaff="isStaff" :isMiddleman="isMiddleman"
                              :isAgent="isAgent"></familyMembersStaff>
                          </template>
                          <template
                            v-else-if="ywdy.hddy.hdczqllb == '所有权' && ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && $bit.isBRFn(gr) && $bit.isGRFn(gr.zjlb)">
                            <familyMembers ref="form_family_members" :data="gr" :ywdy="ywdy" :ywbh="ywbh"
                              :canEdit="canEdit(gr) || jtcyCanEdit()" :isStaff="isStaff" :isMiddleman="isMiddleman"
                              :isAgent="isAgent"></familyMembers>
                          </template>
                        </template>
                      </template>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </template>
            <!-- 经办人 -->
            <template v-if="gr.grlb.indexOf('代理') != -1 && gr.grlb.indexOf('解除限制') == -1">
              <div class="modules-content" :key="'index_jd_gr1' + index">
                <v-card outlined>
                  <div class="tool-btn-div" v-if="canEdit({}, 'dlr') && (isStaff == '是' || isAgent == '是' || zjrModel)">
                    <template v-if="externalDevices && isStaff == '是'">
                      <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                    </template>
                    <template v-if="isStaff == '是'">
                      <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                    </template>
                    <template v-if="!zjrModel || (zjrModel && gr.grlb.indexOf('代理') == -1)">
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="角色"
                          v-model="gr.grlb" :items="(isStaff == '是' || isAgent == '是') ? allOpts : dllbOpts"
                          itemValue="dicKey" itemText="dicValue" :rules="formRules.NOEmpty"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="(!canEdit() && +gr.sfyx != 1) || zjrModel" required auto-grow
                          label="代理人全称" v-model="gr.grqch"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select :disabled="(!canEdit() && +gr.sfyx != 1) || zjrModel" noDefault required auto-grow
                          label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey"
                          itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="(!canEdit() && +gr.sfyx != 1) || zjrModel" required auto-grow label="证件号码"
                          v-model="gr.zjhm"
                          :rules="(gr.zjlb == '居民身份证') ? [...formRules.NOEmpty, ...formRules.IDRules] : formRules.NOEmpty"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit(gr) && +gr.sfyx != 1" required auto-grow label="电话号码"
                          v-model="gr.lxdh" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                        <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号"
                          v-model="gr.wxno"></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </template>
            <!-- 申请执行人送达人员 -->
            <template v-if="gr.grlb == '申请执行人' || gr.grlb == '送达人员'">
              <div class="modules-content" :key="'index_jd_gr1' + index">
                <v-card outlined>
                  <div class="tool-btn-div" v-if="canEdit() && (isStaff == '是' || isAgent == '是' || zjrModel)">
                    <template v-if="externalDevices && isStaff == '是'">
                      <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(gr)">读卡</v-btn>
                    </template>
                    <template v-if="isStaff == '是'">
                      <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                    </template>
                    <template v-if="!zjrModel || (zjrModel && gr.grlb.indexOf('代理') == -1)">
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <!-- 申请执行人 -->
                      <template v-if="gr.grlb == '申请执行人' || gr.js == '申请执行人'">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="角色" v-model="gr.grlb"
                            :items="zjrModel ? grlbOpts : allOpts" itemValue="dicKey" itemText="dicValue"
                            @change="grlbChangeFn(gr)" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'"
                            v-model="gr.grqch" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            noDefault :required="canEdit(gr)" auto-grow label="证件名称" v-model="gr.zjlb"
                            :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="证件号码" v-model="gr.zjhm"
                            :rules="(gr.zjlb == '居民身份证' && canEdit(gr)) ? [...formRules.NOEmpty, ...formRules.IDRules] : (canEdit(gr) ? formRules.NOEmpty : [])"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input
                            v-if="(isStaff == '是' || isAgent == '是' || zjrModel) && (versionType.indexOf('北海') >= 0 && ywdy.hddy.sjywmc == '期房限制备案新建')"
                            :disabled="!canEdit(gr)" auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                          <bit-input v-else-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="电话号码" v-model="gr.lxdh"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="$bit.isGRFn(gr.zjlb) && $bitconfig.showWX()">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel"
                            :disabled="!canEdit(gr, 'wxno')" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr, 'dz')"
                            auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                        </v-col>
                      </template>
                      <!-- 送达人员 -->
                      <template v-if="gr.grlb == '送达人员' || gr.js == '送达人员'">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="角色" v-model="gr.grlb"
                            :items="zjrModel ? grlbOpts : allOpts" itemValue="dicKey" itemText="dicValue"
                            @change="grlbChangeFn(gr)" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="姓名" v-model="gr.grqch"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            noDefault :required="canEdit(gr)" auto-grow label="证件名称" v-model="gr.zjlb"
                            :items="[{ dickey: '工作证', dicvalue: '工作证' }, { dickey: '公务证', dicvalue: '公务证' }]"
                            itemValue="dickey" itemText="dicvalue"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="证件号码" v-model="gr.zjhm"
                            :rules="(gr.zjlb == '居民身份证' && canEdit(gr)) ? [...formRules.NOEmpty, ...formRules.IDRules] : (canEdit(gr) ? formRules.NOEmpty : [])"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input
                            v-if="(isStaff == '是' || isAgent == '是' || zjrModel) && (versionType.indexOf('北海') >= 0 && ywdy.hddy.sjywmc == '期房限制备案新建')"
                            :disabled="!canEdit(gr)" auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                          <bit-input v-else-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr)"
                            :required="canEdit(gr)" auto-grow label="电话号码" v-model="gr.lxdh"
                            :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel"
                            :disabled="!canEdit(gr, 'wxno')" auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input v-if="isStaff == '是' || isAgent == '是' || zjrModel" :disabled="!canEdit(gr, 'dz')"
                            auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                        </v-col>
                      </template>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </template>
            <template v-if="ywdy.hddy.sjywmc.indexOf('存量房主更名') != -1 && gr.qllb == '所有权'">
              <div class="modules-content" :key="'index_jd_gr' + index">
                <v-card outlined>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <!-- 权利人 -->
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow :label="$bit.isGRFn(gr.zjlb) ? '姓名' : '全称'" v-model="gr.grqch"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="证件名称" v-model="gr.zjlb" item-text="dickey" item-value="dickey"
                          :items="$selectList.zjzl_ty"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </template>
          </template>
          <!-- 代理人 -->
          <template v-if="data.zjr.length > 0 && !changedlr">
            <template v-for="(gr, index) in data.zjr">
              <div class="modules-content"
                v-if="gr.zjrlb === '将登代理人' && (!gr.grlb || gr.grlb && gr.grlb.indexOf('解除限制') == -1)"
                :key="'index_jd_dlr' + index">
                <v-card outlined>
                  <div class="tool-btn-div" v-if="canEdit({}, 'dlr') && isStaff == '是'">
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
                    <v-row class="pa-0 ma-0" v-if="!changedlr">
                      <template>
                        <div class="tool-btn-div" v-if="versionType.indexOf('北海') != -1&&ywdy.hddy.sjywmc == '房屋租赁备案注销'">
                          <template>
                            <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                              <v-icon size="36">mdi-minus-circle</v-icon>
                            </v-btn>
                          </template>
                        </div>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="ywdy.hddy.hdczqllb != '抵押权' || versionType.indexOf('延安') != -1">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="角色"
                            v-model="gr.grlb" :items="dllbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="代理人全称"
                            v-model="gr.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" noDefault required auto-grow label="证件名称"
                            v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"
                            :rules="formRules.NOEmpty"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="证件号码"
                            v-model="gr.zjhm"></bit-input>
                        </v-col>
                        <template v-if="isStaff == '是'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-if="versionType.indexOf('北海') >= 0 && ywdy.hddy.sjywmc == '期房限制备案新建'"
                              :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="电话号码"
                              v-model="gr.lxdh"></bit-input>
                            <bit-input v-else :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="电话号码"
                              v-model="gr.lxdh" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号"
                              v-model="gr.wxno"></bit-input>
                          </v-col>
                        </template>
                        <template v-else>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="电话号码"
                              v-model="gr.lxdh" :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input :disabled="!canEdit() && +gr.sfyx != 1" auto-grow label="微信号"
                              v-model="gr.wxno"></bit-input>
                          </v-col>
                        </template>

                      </template>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </template>
          </template>

          <template v-if="changedlr">
            <template v-for="(gr, index) in data.zjr">
              <div class="modules-content"
                v-if="gr.zjrlb === '将登代理人' && (!gr.grlb || gr.grlb && gr.grlb.indexOf('解除限制') == -1)"
                :key="'index_jd_dlr' + index">
                <v-card outlined>
                  <div class="tool-btn-div">
                    <template>
                      <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addzjr">
                        <v-icon size="36">mdi-plus-circle</v-icon>
                      </v-btn>
                      <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)">
                        <v-icon size="36">mdi-minus-circle</v-icon>
                      </v-btn>
                    </template>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <template>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                          v-if="ywdy.hddy.hdczqllb != '抵押权' || versionType.indexOf('延安') != -1">
                          <bit-select :disabled="!canEdit() && +gr.sfyx != 1" required auto-grow label="角色"
                            v-model="gr.grlb" :items="dllbOpts" itemValue="dicKey" itemText="dicValue"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input required auto-grow label="代理人全称" v-model="gr.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select noDefault required auto-grow label="证件名称" v-model="gr.zjlb"
                            :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"
                            :rules="formRules.NOEmpty"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input required auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
                        </v-col>
                        <template v-if="isStaff == '是'">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-if="versionType.indexOf('北海') >= 0 && ywdy.hddy.sjywmc == '期房限制备案新建'" auto-grow
                              label="电话号码" v-model="gr.lxdh"></bit-input>
                            <bit-input v-else required auto-grow label="电话号码" v-model="gr.lxdh"
                              :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                          </v-col>
                        </template>
                        <template v-else>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input required auto-grow label="电话号码" v-model="gr.lxdh"
                              :rules="canEdit(gr) ? formRules.NOEmpty : []"></bit-input>
                          </v-col>
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showWX()">
                            <bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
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
      </v-form>
    </div>
    <!-- <v-container v-show="scanShow" class="pa-5 pa-md-6 pa-lg-10" style="display: flex; justify-content: center; align-items: center">
      <v-card max-width="375" elevation="12" style="position: relative; width: 100%">
        <v-row class="ma-0 px-5" justify="center" style="padding-top: 20px; flex-direction: column; align-items: center">
          <template>
            <div class="t">
              <div class="l">
                <span style="white-space: normal; word-break: break-all">请保存二维码,发送给申请人,使用APP扫码签字</span>
              </div>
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
/*eslint-disable*/
import { formRules } from '@/common/validate-rules.js';
import familyMembers from '@/components/modules/familyMembers.vue';
import familyMembersStaff from '@/components/modules/familyMembersStaff.vue';
import dyqxx from '@/components/modules/dyqxx.vue';
import QRCode from "qrcodejs2";
export default {
  name: 'jd_gr2',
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
    changeInfo: {
      type: Boolean,
      default: false
    },
    forceNoChange: {
      type: Boolean,
      default: false
    },
    showqlinfo: {
      type: Boolean,
      default: true
    },
  },
  components: { familyMembers, familyMembersStaff, dyqxx },
  data() {
    return {
      formRules,
      versionType: window.baseConfig.versionType,
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      allOpts: [],
      grlbOpts: [],
      dllbOpts: [],
      juzhuOpts: [
        { dicValue: "居住权人", dicKey: "居住权人" },
        { dicValue: "居住权代理人", dicKey: "居住权代理人" }
      ],
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.isGR ? '是' : this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
      dkfs: '',
      gjjDwxx: {
        grqch: '',
        zjhm: '',
        zjlb: '',
        lxdh: '',
        wxno: '',
        dz: '',
      },
      zjrModel: false,
      jdGrSnapshot: null,
      //新增
      scanShow: false,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      externalDevices: null,
      jd_length: 0,
      showadd: true,

      //北海提供一个能够添加和删除代理人的按钮
      changedlr: false,
      //铜陵异议登记
      tlyydj: false,
      //有无代理人
      hasDlr: true,
    };
  },
  async created() {
    console.log(884554, this.data)
    //判断有无代理人
    if(this.versionType.indexOf('北海') != -1&&this.ywdy.hddy.sjywmc.indexOf('房屋租赁备案注销') != -1){
      this.hasDlr = false
      this.$http.post('/v2/business/queryDlrInfoByYwbh',{
        ywbh:this.ywbh
      }).then(res=>{
        if(res.hasDlr){
          this.hasDlr = true
        }
      })
    }
    //铜陵 期房业务 删除 买方那里删除资规局的数据 20240530
    if (this.versionType.indexOf('铜陵') != -1 && this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1 && this.grInfo.dqdwlb.indexOf('资规') != -1) {
      this.data.jd_gr = this.data.jd_gr.filter(item => item.zjlb !== '统一社会信用代码')
      console.log(7895555, this.data.jd_gr, this.grInfo.zjhm)
      this.data.jd_gr = this.data.jd_gr.filter(item => item.zjhm !== this.grInfo.zjhm)
    }
    if (this.changeInfo) {
      this.isAgent = '是'
    }
    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
    }
    await this.getGrlbDicFn(this.ywdy.hddy);
    await this.getZfgjjDwxx();
    await this.dkfsFn();
    if (this.versionType.indexOf('北海') >= 0 && (this.ywdy.hddy.sjywmc.indexOf('期房买卖') >= 0 || this.ywdy.hddy.sjywmc.indexOf('现房买卖') >= 0)) {
      this.data.jd_gr.forEach(item => {
        if (item.zjhm == this.grInfo.zjhm) {
          this.changedlr = true
        }
      })
      this.data.zjr.forEach(zjr => {
        if (zjr.zjrlb == '将登代理人' && zjr.zjhm == this.grInfo.zjhm) {
          this.changedlr = true
        }
      })
    }
    if (this.ywdy.hddy.sjywmc.indexOf('存量房主更名') != -1) {
      if (this.data.jd_gr && this.data.jd_gr.length > 0) {
        this.data.jd_ql = this.data.yd_ql
        this.data.jd_f = this.data.yd_f
      } else {
        this.data.jd_gr = JSON.parse(JSON.stringify(this.data.yd_gr))
        this.data.jd_ql = this.data.yd_ql
        this.data.jd_f = this.data.yd_f
      }
    }
  },
  watch: {
    data: {
      handler() {
        // 去重 jd_gr（按 qllb|grlb|zjlb|zjhm|fwdm）
        if (this.data && Array.isArray(this.data.jd_gr) && this.data.jd_gr.length > 1) {
          const toKey = v => `${v.qllb}|${v.grlb}|${v.zjlb}|${v.zjhm}|${v.fwdm || ''}`;
          const map = new Map();
          for (const v of this.data.jd_gr) {
            map.set(toKey(v), v);
          }
          const unique = Array.from(map.values());
          if (unique.length !== this.data.jd_gr.length) {
            this.$set(this.data, 'jd_gr', unique);
          }
        }
        this.jd_length = 0
        this.data.jd_gr.forEach(item => {
          if (item.qllb == this.ywdy.hddy.hdczqllb) {
            this.jd_length = this.jd_length + 1
          }
        })
        this.gyqkfn()
      },

      deep: true,
      immediate: true,
    },
    'data.zjr': {
      handler(newZjr, oldZjr) {
        console.log('[watch] data.zjr =>', { newZjr, oldZjr });
      },
      deep: true,
      immediate: true,
    },
    changedlr: {
      handler(newVal, oldVal) {
        const zjrArr = (this.data && Array.isArray(this.data.zjr)) ? this.data.zjr : [];
        console.log('[watch] changedlr =>', {
          oldVal,
          newVal,
          zjrModel: this.zjrModel,
          zjrLen: zjrArr.length,
          zjr: zjrArr,
        });
      },
      immediate: true,
    },
    zjrModel: {
      handler(newVal, oldVal) {
        const zjrArr = (this.data && Array.isArray(this.data.zjr)) ? this.data.zjr : [];
        console.log('[watch] zjrModel =>', {
          oldVal,
          newVal,
          changedlr: this.changedlr,
          zjrLen: zjrArr.length,
          zjr: zjrArr,
        });
      },
      immediate: true,
    },
  },
  async mounted() {
    this.jd_length = 0
    this.data.jd_gr.forEach(item => {
      if (item.qllb == this.ywdy.hddy.hdczqllb) {
        this.jd_length = this.jd_length + 1
      }
    })
    if (this.ywdy.hddy.sjywmc.indexOf('存量房异议登记') != -1) {
      this.tlyydj = true
      if (this.data.jd_gr.length == 0) {
        this.data.jd_gr.unshift({
          qllb: this.ywdy.hddy.hdczqllb,
          grlb: '受让方',
          grqch: this.grInfo.grqch,
          zjlb: this.grInfo.zjlb,
          zjhm: this.grInfo.zjhm,
          lxdh: this.grInfo.lxdh,
          hj: '',
          wxno: '',
          dz: '',
          mz: '',
          gj: '',
          sshy: '',
          fzjg: '',
          sfyx: '1'
        })
        this.data.jd_ql = JSON.parse(JSON.stringify(this.data.yd_ql))
        this.data.jd_f = this.data.yd_f
      }
    }
  },
  methods: {
    bindQRCode: function () {
      //承载页
      let shareContent = `bitscan/staff/qianzi?ywxh=${this.ywdy.hddy.ywdyxh}&ywbh=${this.ywbh}&grInfo=${JSON.stringify(this.grInfo)}&signType=${2}`;
      this.$refs.qrCodeDiv.innerHTML = ''
      new QRCode(this.$refs.qrCodeDiv, {
        text: encodeURIComponent(shareContent),
        width: 200,
        height: 200,
        colorDark: "#333333", //二维码颜色
        colorLight: "#ffffff", //二维码背景色
        correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
      });
    },
    close() {
      this.scanShow = false;
    },
    reset() {
      if (this.$refs.form_family_members_staff && this.$refs.form_family_members_staff[0]) {
        this.$refs.form_family_members_staff[0].reset();
      }
      if (this.$refs.form_family_members && this.$refs.form_family_members[0]) {
        this.$refs.form_family_members[0].reset();
      }
      this.$refs.form_jd_gr2.reset();
    },
    validate() {
      if (this.$refs.form_family_members_staff && this.$refs.form_family_members_staff[0]) {
        return this.$refs.form_jd_gr2.validate() && this.$refs.form_family_members_staff[0].validate();
      } else if (this.$refs.form_family_members && this.$refs.form_family_members[0]) {
        return this.$refs.form_jd_gr2.validate() && this.$refs.form_family_members[0].validate();
      } else {
        return this.$refs.form_jd_gr2.validate();
      }
    },
    dealJtcyFn() {
      if (this.$refs.form_family_members_staff) {
        if (this.$refs.form_family_members_staff.length > 0) {
          this.$refs.form_family_members_staff.forEach(val => {
            if (val.dealJtcyFn) {
              val.dealJtcyFn();
            }
          })
        }
      } else if (this.$refs.form_family_members) {
        if (this.$refs.form_family_members.length > 0) {
          this.$refs.form_family_members.forEach(val => {
            if (val.dealJtcyFn) {
              val.dealJtcyFn();
            }
          })
        }
      }
    },
    //贷款方式判断
    async dkfsFn() {
      if (this.ywdy.hddy.hdczqllb === '抵押权') {
        if (this.ywdy.hddy.sjywmc.indexOf('抵(抵押)') != -1) {
          let isSY = false;
          let isGJJ = false;
          this.data.jd_gr.forEach(val => {
            if (val.qllb === '抵押权' && val.grlb === '抵押权人') {
              if (val.grqch.indexOf('公积金管理中心') != -1) {
                isGJJ = true;
              } else {
                isSY = true;
              }
            }
          })
          if (isGJJ && isSY) {
            this.dkfs = '组合';
          } else if (!isGJJ && isSY) {
            this.dkfs = '商业';
          } else if (isGJJ && !isSY) {
            this.dkfs = '公积金';
          }
        } else {
          this.dkfs = '商业';
        }
      } else {
        this.dkfs = '';
      }
    },
    //贷款方式改变 dkfsChangeFn
    async dkfsChangeFn() {
      await this.$loading.show();
      let grObj = {};
      if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
        grObj.qllb = '抵押权';
        grObj.grlb = '抵押权人';
        grObj.grqch = this.grInfo.grqch;
        grObj.zjhm = this.grInfo.zjhm ? this.grInfo.zjhm : '';
        grObj.zjlb = this.grInfo.zjlb ? this.grInfo.zjlb : '';
        grObj.lxdh = this.grInfo.lxdh ? this.grInfo.lxdh : '';
        grObj.wxno = this.grInfo.wxno ? this.grInfo.wxno : '';
        grObj.dz = this.grInfo.dz ? this.grInfo.dz : '';
        grObj.sfyx = '1';
      } else {
        grObj.qllb = '抵押权';
        grObj.grlb = '抵押权人';
        grObj.grqch = this.grInfo.dwinfo.dwqch;
        grObj.zjhm = this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '';
        grObj.zjlb = this.grInfo.dwinfo.zjlb ? this.grInfo.dwinfo.zjlb : '';
        grObj.lxdh = this.grInfo.dwinfo.lxdh ? this.grInfo.dwinfo.lxdh : '';
        grObj.wxno = this.grInfo.dwinfo.wxno ? this.grInfo.dwinfo.wxno : '';
        grObj.dz = this.grInfo.dwinfo.dz ? this.grInfo.dwinfo.zd : '';
        grObj.sfyx = '1';
      }
      let gjjObj = {};
      gjjObj.qllb = '抵押权';
      gjjObj.grlb = '抵押权人';
      gjjObj.grqch = this.gjjDwxx.grqch;
      gjjObj.zjhm = this.gjjDwxx.zjhm;
      gjjObj.zjlb = this.gjjDwxx.zjlb;
      gjjObj.lxdh = this.gjjDwxx.lxdh;
      gjjObj.wxno = this.gjjDwxx.wxno;
      gjjObj.dz = this.gjjDwxx.dz;
      gjjObj.sfyx = '1';
      this.data.jd_gr.forEach(val => {
        if (val.qllb === '抵押权' && val.grlb === '抵押权人') {
          val.sfyx = '0';
        }
      })

      if (this.dkfs == '商业') {
        this.data.jd_gr.unshift(grObj);
      } else if (this.dkfs == '公积金') {
        this.data.jd_gr.unshift(gjjObj);
      } else if (this.dkfs == '组合') {
        this.data.jd_gr.unshift(gjjObj);
        this.data.jd_gr.unshift(grObj);
      }
      let len = this.data.jd_gr.length;
      for (let i = 0; i < len; i++) {
        this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
      }
      await this.$loading.hide();
      await this.$message.warning('已重置抵押权人及抵押权信息,请注意核对信息!');
    },
    //获取公积金单位信息
    async getZfgjjDwxx() {
      if (this.ywdy.hddy.hdczqllb === '抵押权' && this.ywdy.hddy.sjywmc.indexOf('抵(抵押)') != -1) {
        await this.$api.getZfgjjDwxx().then(async res => {
          if (res) {
            this.gjjDwxx = {
              grqch: res.dwqch ? res.dwqch : '',
              zjlb: res.zjlb ? res.zjlb : '',
              zjhm: res.zjhm ? res.zjhm : '',
              lxdh: res.lxdh ? res.lxdh : '',
              wxno: res.wxno ? res.wxno : '',
              dz: res.dz ? res.dz : '',
            }
          }
        })
      }
    },
    //代理人模式 change
    zjrModelChangeFn(e) {
      this.data.hd.zjrModel = this.zjrModel;
      const ensureAgentDefaults = (arr) => {
        if (!arr || !Array.isArray(arr)) return;
        arr.forEach(v => {
          if (!v.zjrlb) v.zjrlb = '将登代理人';
          if (!v.grlb) v.grlb = '受让方受托代理';
        });
      };
      const toKey = v => `${v.zjrlb || ''}|${v.zjlb || ''}|${v.zjhm || ''}`;
      const dedupeZjr = () => {
        if (this.data && Array.isArray(this.data.zjr)) {
          const map = new Map();
          this.data.zjr.forEach(v => map.set(toKey(v), v));
          this.$set(this.data, 'zjr', Array.from(map.values()));
        }
      };

      if (e) {
        const zjrArr = (this.data && Array.isArray(this.data.zjr)) ? this.data.zjr : [];
        ensureAgentDefaults(zjrArr);
        const hasAgent = zjrArr.some(v => v.zjrlb === '将登代理人' && (!v.sfyx || v.sfyx !== '0'));

        if (this.ywdy.hddy.sjywmc === '存量房异议登记') {
          if (!hasAgent) {
            this.data = this.$bit.addZJRFn(this.data, '将登代理人');
          }
          this.changedlr = true;
          ensureAgentDefaults(this.data.zjr || []);
        } else if (this.ywdy.hddy.sjywmc === '房屋租赁备案注销') {
          // 保存当前 jd_gr 快照，仅添加代理人，避免清空丢失承租方信息
          this.jdGrSnapshot = JSON.parse(JSON.stringify(this.data.jd_gr));
          if (!hasAgent) {
            this.data = this.$bit.addZJRFn(this.data, '将登代理人');
          }
        } else {
          // 其他业务：维持原行为，但避免重复添加代理人
          this.data.jd_gr = [];
          this.addGrFn({});
          if (!hasAgent) {
            this.data = this.$bit.addZJRFn(this.data, '将登代理人');
          }
        }
        dedupeZjr();
      } else {
        // 关闭代理人模式：清理代理人数据，避免再次开启出现重复
        if (this.ywdy.hddy.sjywmc === '存量房异议登记') {
          this.data = this.$bit.delZJRFn(this.data, '将登代理人');
          if (this.data && Array.isArray(this.data.zjr)) {
            this.data.zjr = this.data.zjr.filter(v => v.zjrlb !== '将登代理人');
          }
          this.changedlr = false;
        } else if (this.ywdy.hddy.sjywmc === '房屋租赁备案注销') {
          this.data = this.$bit.delZJRFn(this.data, '将登代理人');
          if (this.data && Array.isArray(this.data.zjr)) {
            this.data.zjr = this.data.zjr.filter(v => v.zjrlb !== '将登代理人');
          }
          if (this.jdGrSnapshot && Array.isArray(this.jdGrSnapshot)) {
            const toKeyJd = v => `${v.qllb || ''}|${v.grlb || ''}|${v.zjlb || ''}|${v.zjhm || ''}`;
            const map = new Map();
            this.jdGrSnapshot.forEach(v => { map.set(toKeyJd(v), JSON.parse(JSON.stringify(v))); });
            (Array.isArray(this.data.jd_gr) ? this.data.jd_gr : []).forEach(v => {
              const key = toKeyJd(v);
              map.set(key, JSON.parse(JSON.stringify(v)));
            });
            this.data.jd_gr = Array.from(map.values());
            this.data.jd_gr = this.data.jd_gr.filter(val => !(val.sfyx && val.sfyx === '0'));
          }
          this.jdGrSnapshot = null;
        } else {
          // 其他业务：维持原行为，同时确保移除代理人
          this.data.jd_gr = [];
          this.data = this.$bit.addJDGRFn(this.data, this.ywdy.hddy);
          this.data = this.$bit.delZJRFn(this.data, '将登代理人');
          if (this.data && Array.isArray(this.data.zjr)) {
            this.data.zjr = this.data.zjr.filter(v => v.zjrlb !== '将登代理人');
          }
        }
      }
    },
    //获取getGrlbDic
    async getGrlbDicFn(data) {
      await this.$loading.show();
      data.qllb = data.hdczqllb;
      data.sfyd = '将登';
      await this.$api.getGrlbDic(data).then(async res => {
        this.allOpts = res;
        this.allOpts.push({ dicValue: "申请执行人", dicKey: "申请执行人" });
        this.allOpts.push({ dicValue: "送达人员", dicKey: "送达人员" });
        this.grlbOpts = res.filter((val) => { return val.dicValue.indexOf('代理') == -1 });
        console.log(551145, this.grlbOpts)
        this.dllbOpts = res.filter((val) => { return val.dicValue.indexOf('代理') != -1 });
        if (this.ywdy.hddy.llywmc.indexOf('注销') != -1 && this.ywdy.hddy.sjywmc != '房屋租赁备案注销') {
          this.allOpts = this.allOpts.filter((val) => { return val.dicValue.indexOf('代理') != -1 });
          //20240619
          this.allOpts = this.allOpts.concat(this.grlbOpts)
        }
        await this.$loading.hide();
      });
    },
    //将登
    addGrFn(gr) {
      if (this.zjrModel) {
        this.data.jd_gr.unshift({
          qllb: gr.qllb ? gr.qllb : this.ywdy.hddy.hdczqllb,
          grlb: gr.grlb ? gr.grlb : this.allOpts[0].dicKey,
          grqch: gr.grqch ? gr.grqch : '',
          zjlb: gr.zjlb ? gr.zjlb : '居民身份证',
          zjhm: gr.zjhm ? gr.zjhm : '',
          lxdh: gr.lxdh ? gr.lxdh : '',
          hj: gr.hj ? gr.hj : '',
          wxno: gr.wxno ? gr.wxno : '',
          dz: gr.dz ? gr.dz : '',
          mz: gr.mz ? gr.mz : '',
          gj: gr.gj ? gr.gj : '',
          sshy: gr.sshy ? gr.sshy : '',
          fzjg: gr.fzjg ? gr.fzjg : '',
          sfyx: '1'
        })
      } else {
        if (this.ywdy.hddy.sjywmc == '存量房抵押' && this.versionType.indexOf('延安') >= 0 && this.isStaff == '是') {
          if (this.isStaff == '是') {
            this.data.jd_gr.push({
              qllb: gr.qllb ? gr.qllb : this.ywdy.hddy.hdczqllb,
              grlb: gr.grlb ? gr.grlb : this.allOpts[0].dicKey,
              grqch: gr.grqch ? gr.grqch : '',
              zjlb: gr.zjlb ? gr.zjlb : '居民身份证',
              zjhm: gr.zjhm ? gr.zjhm : '',
              lxdh: gr.lxdh ? gr.lxdh : '',
              hj: gr.hj ? gr.hj : '',
              wxno: gr.wxno ? gr.wxno : '',
              dz: gr.dz ? gr.dz : '',
              mz: gr.mz ? gr.mz : '',
              gj: gr.gj ? gr.gj : '',
              sshy: gr.sshy ? gr.sshy : '',
              fzjg: gr.fzjg ? gr.fzjg : '',
              sfyx: '1',
              ql_gyqk: gr.ql_gyqk ? gr.ql_gyqk : '',
              dyxxsz: [{
                fwdm: this.data.yd_ql.dyq[0].fwdm ? this.data.yd_ql.dyq[0].fwdm : '',
                djdydm: this.data.yd_ql.dyq[0].djdydm ? this.data.yd_ql.dyq[0].djdydm : '',
                hdjdydm: this.data.yd_ql.dyq[0].hdjdydm ? this.data.yd_ql.dyq[0].hdjdydm : '',
                cjjg: '',
                qllx: this.data.yd_ql.dyq[0].qllx ? this.data.yd_ql.dyq[0].qllx : '',
                pgjg: this.data.yd_ql.dyq[0].cjjg ? this.data.yd_ql.dyq[0].cjjg : '',
                qlxz: this.data.yd_ql.dyq[0].qlxz ? this.data.yd_ql.dyq[0].qlxz : '',
                sm: this.data.yd_ql.dyq[0].sm ? this.data.yd_ql.dyq[0].sm : '',
                sfyx: '1'
              }]
            })
          }
        } else {
          if (this.ywdy.hddy.sjywmc == '期房限制备案新建' || this.ywdy.hddy.sjywmc == '现房限制新建') {
            this.data.jd_gr.unshift({
              qllb: gr.qllb ? gr.qllb : this.ywdy.hddy.hdczqllb,
              grlb: gr.grlb ? gr.grlb : this.allOpts[0].dicKey,
              grqch: gr.grqch ? gr.grqch : '',
              zjlb: gr.zjlb ? gr.zjlb : '居民身份证',
              zjhm: gr.zjhm ? gr.zjhm : '',
              lxdh: gr.lxdh ? gr.lxdh : '',
              hj: gr.hj ? gr.hj : '',
              wxno: gr.wxno ? gr.wxno : '',
              dz: gr.dz ? gr.dz : '',
              mz: gr.mz ? gr.mz : '',
              gj: gr.gj ? gr.gj : '',
              sshy: gr.sshy ? gr.sshy : '',
              fzjg: gr.fzjg ? gr.fzjg : '',
              sfyx: '1',
              ql_gyqk: gr.ql_gyqk ? gr.ql_gyqk : '',
            })
          } else {
            this.data.jd_gr.push({
              qllb: gr.qllb ? gr.qllb : this.ywdy.hddy.hdczqllb,
              grlb: gr.grlb ? gr.grlb : this.allOpts[0].dicKey,
              grqch: gr.grqch ? gr.grqch : '',
              zjlb: gr.zjlb ? gr.zjlb : '居民身份证',
              zjhm: gr.zjhm ? gr.zjhm : '',
              lxdh: gr.lxdh ? gr.lxdh : '',
              hj: gr.hj ? gr.hj : '',
              wxno: gr.wxno ? gr.wxno : '',
              dz: gr.dz ? gr.dz : '',
              mz: gr.mz ? gr.mz : '',
              gj: gr.gj ? gr.gj : '',
              sshy: gr.sshy ? gr.sshy : '',
              fzjg: gr.fzjg ? gr.fzjg : '',
              sfyx: '1',
              ql_gyqk: gr.ql_gyqk ? gr.ql_gyqk : '',
            })
          }

        }

      }
      //重庆添加一个触发事件
      this.$emit('changge_jd')
    },
    //将登 删除
    async delGrFn(gr) {
      this.changeDelete()
      await this.$loading.show();
      console.log(this.data)
      console.log(this.$bit.returnQLRLenFn(this.data, this.ywdy.hddy))
      if (gr.grlb == '申请执行人' || gr.js == '申请执行人') {
        if (this.data.hd.ywxlxh == '18345') {
          if (this.$bit.returnQLRLenFn(this.data, this.ywdy.hddy).jdSqzxrLen > 1) {
            gr.sfyx = '0';
            this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
            this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
            await this.$loading.hide();
          } else {
            await this.$loading.hide();
            await this.$message.warning('至少需要一个申请执行人!');
          }
        } else {
          gr.sfyx = '0';
          this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          await this.$loading.hide();
        }
      } else if (gr.grlb == '送达人员' || gr.js == '送达人员') {
        gr.sfyx = '0';
        this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
        this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
        await this.$loading.hide();
      } else {
        if (this.ywdy.hddy.sjywmc == '存量房抵押变更' && this.grInfo.dqdwlb.indexOf('有房家庭') != -1) {
          gr.sfyx = '0';
          this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          if (this.$bit.returnQLRLenFn(this.data, this.ywdy.hddy).jdLen > 1 || gr.grlb.indexOf('代理') != -1) {
            gr.sfyx = '0';
            this.data.zjr.splice(this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
            this.data.jd_gr.splice(this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
            await this.$loading.hide();
          } else {
            await this.$loading.hide();
            await this.$message.warning('至少需要一个权利人!');
          }
        }
      }


    },
    //添加代理人
    addzjr() {
      let zjrObj = {
        dwlb: this.grInfo.dwinfo.dwlb,
        dwqch: '',
        dwxh: '',
        grqch: '',
        grxh: '',
        zjhm: '',
        zjlb: '',
        zjrlb: '将登代理人',
        grlb: '受让方受托代理',
        js: '',
        lxdh: '',
        wxno: ''
      }
      this.data.zjr.push(zjrObj);
      this.$forceUpdate()
    },
    //将登个人类别改变
    async grlbChangeFn(gr) {
      if (this.confirm.isStaff == '是') {
        if (gr.grlb.indexOf('代理') !== -1) {
          let newGr = Object.assign({}, gr, { js: gr.grlb });
          await this.delGrFn(gr);
          this.data.zjr.push({
            ...newGr, ...{
              zjrlb: '将登代理人',
              sfyx: '1'
            }
          });
        }
      }
    },
    //外设读卡
    async cardOCR(gr) {
      let params = {
        name: 'cardOCR',
        uuid: this.$bit.uuid()
      }
      await this.externalDevices.cardOCR(params).then(res => {
        console.log('返回的数据:', res)
        gr.grqch = res.value.grqch;
        gr.zjhm = res.value.zjhm;
        gr.zjlb = res.value.zjlb;
        gr.dz = res.value.dz;
      })
    },
    //外设签名(先实名在签字)
    async signature(gr) {
      if (this.data.ywbh) {
        //北海 延安线下不进行身份证固化
        //20210616 张老师指示铜陵线下不进行人证固化
        if (this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('济源') != -1) {
          let params = {
            gr: {
              grqch: gr.grqch,
              zjhm: gr.zjhm,
              zjlb: gr.zjlb,
            },
            hddy: this.ywdy.hddy,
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
          }).catch(err => {
            console.log(err)
          });
        }
        else if (this.versionType.indexOf('铜陵') != -1) {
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
                    hddy: this.ywdy.hddy,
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
                ywbh: this.data.ywbh,
                hddy: this.ywdy.hddy,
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

    //修改
    canEdit(gr, zd) {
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
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true && this.versionType.indexOf('盐城') < 0) {
        return false;
      }
      //这里添加一个判断  如果传入了forceNoChange 为true 则不允许修改
      if (this.forceNoChange) {
        return false
      }
      //重庆只要传入changeInfo 为true就能修改
      if (this.changeInfo) {
        return true
      }

      if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1 && this.ywdy.hddy.sjywmc != '房屋租赁备案注销') {
        if (zd && (zd == 'lxdh' || zd == 'wxno' || zd == 'dlr' || zd == 'button')) {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else if (this.ywdy.hddy.sjywmc.indexOf('更内容') != -1 && this.ywdy.hddy.sjywmc != '存量房买卖更内容') {
        if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
          try {
            if (zd && this.editZdArr.indexOf(zd) != -1) {
              return true;
            } else {
              return false;
            }
          } catch (e) { }

        } else {
          return false;
        }
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        if ((this.versionType.indexOf('宝鸡') != -1 || this.versionType.indexOf('延安') != -1) && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else if (this.confirm.dlr == '是' && this.data.hd.hdwzh == '首活动' && this.ywdy.hddy.hdczqllb == '所有权') {
          if (this.grInfo.dwinfo.dwlb === '经纪企业') {
            return false;
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else {
          if (this.versionType.indexOf('府谷') >= 0 && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动') {
            return true
          }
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
          } else if (gr && this.ywdy.hddy.hdczqllb == '抵押权' && this.confirm.isJD == '是') {
            return (this.$bit.canEditJDFn(this.data, this.confirm) && this.isLoginQlFn(gr));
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
          if (gr) {
            return (this.$bit.canEditJDFn(this.data, this.confirm) && this.isLoginQlFn(gr));
          } else {
            return this.$bit.canEditJDFn(this.data, this.confirm);
          }
        }
      }

    },

    //家庭成员 是否可修改
    //交房及办证  未提交前 发起人可修改
    jtcyCanEdit() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动') {
        if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
          if (this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
            return true;
          } else {
            return false;
          }

        } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
          return true
        }
        else {
          return false;
        }
      } else {
        return false;
      }
    },
    //是否持证 是否可修改
    //交房及办证  未提交前 发起人可修改
    sfczCanEdit(gr) {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动') {
        if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
          if (this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是') {
            return true;
          } else {
            return false;
          }
        } else {
          if (this.confirm.isValidatecode && this.isLoginQlFn(gr)) {
            return true;
          } else {
            return false;
          }
        }
      } else {
        return false;
      }
    },
    //住房套次
    //交房即发证 发起人可修改
    zftcCanEdit(gr) {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动') {
        if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
          if (this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是') {
            return true;
          } else {
            return false;
          }
        } else {
          if (this.confirm.isValidatecode && this.isLoginQlFn(gr)) {
            return true;
          } else {
            return false;
          }
        }
      } else {
        return false;
      }
    },
    //当前权利是否是登录人
    isLoginQlFn(gr) {
      let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      let returnBoolean = false;
      if (grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
        if (gr.grqch == grInfo.grqch && gr.zjhm == grInfo.zjhm) {
          returnBoolean = true;
        }
      } else {
        if (gr.grqch == grInfo.grqch) {
          returnBoolean = true;
        }
      }
      return returnBoolean;
    },
    selectchange() {
      this.$forceUpdate();
    },
    changefe(e) {
      let gr = {}
      this.data.jd_gr.forEach(item => {
        if (item.qllb == '所有权' && (gr.ql_gyqk == '' || gr.ql_gyqk == undefined || gr.ql_gyqk == null)) {
          gr.ql_gyqk = item.ql_gyqk
        }
      })
      if (e == '按份共有' || e == '共同共有') {
        let i = 0
        this.data.jd_gr.forEach(item => {
          if (item.qllb == '所有权') {
            i++
          }
        })
        if (i <= 1) {
          this.addGrFn(gr)
        }
      }
      this.$forceUpdate();
    },
    gyqkfn() {
      // 存量房异议登记：不限次数添加申请人，不受共有情况限制
      if (this.ywdy && this.ywdy.hddy && this.ywdy.hddy.sjywmc === '存量房异议登记') {
        this.showadd = true;
        this.gyqk = this.tempSelectList.gyqk;
        return;
      }
      if (this.versionType.indexOf('延安') >= 0 || this.versionType.indexOf('北海') >= 0) {
        if (this.jd_length > 1) {
          this.gyqk = this.tempSelectList.gyqk.filter(item => {
            return item.dickey == '按份共有' || item.dickey == '共同共有'
          })
        } else {
          this.gyqk = this.tempSelectList.gyqk
        }
        let gr = this.data.jd_gr.filter(gr => {
          return gr.qllb == '所有权'
        })
        if (gr.length == 1) {
          if (gr[0].ql_gyqk == '单独所有') {
            this.showadd = false
          }
        } else {
          this.showadd = true
        }
      }
    },

    changeDelete() {
      if (this.versionType.indexOf('延安') >= 0 || this.versionType.indexOf('北海') >= 0) {
        let gr = this.data.jd_gr.filter(gr => {
          return gr.qllb == '所有权'
        })
        if (gr.length == 2) {
          this.data.jd_gr.forEach(gr => {
            gr.ql_gyqk = '单独所有'
          })
        }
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
