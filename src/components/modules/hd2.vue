<template>
  <!-- 活动 -->
  <div class="modules-div">
    <v-form ref="form_hd2" lazy-validation>
      <div v-if="!notitle" class="bit-title">
        <bit-title :title="title"></bit-title>
      </div>
      <div class="modules-content">
        <v-card outlined>
          <v-card-text class="pa-1 pb-3 pt-1">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input disabled auto-grow label="业务大类名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
              </v-col>
              <!-- 业务细类 -->
              <template>
                <template v-if="ywdy.hddy.llywmc.indexOf('标注')!=-1">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select disabled label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                  </v-col>
                  <template v-if="ywdy.hddy.llywmc.indexOf('房屋性质')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select noDefault :disabled="!bzCanEdit()" required auto-grow label="房屋性质" v-model="data.hd.fwxz" :items="tempSelectList.fwxz" itemText="dickey" itemValue="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                    </v-col>
                  </template>
                  <template v-if="ywdy.hddy.llywmc.indexOf('资金监管')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!bzCanEdit()" required auto-grow label="取消资金监管原因" v-model="data.hd.yy" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                  </template>
                </template>
                <template v-else-if="data.hd.ywxlxhAbled==false">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select disabled label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                  </v-col>
                </template>
                <template v-else-if="versionType.indexOf('重庆')!=-1&&ywdy.hddy.llywmc.indexOf('更内容')<0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务细类名称" :value="chhongqingmc"></bit-input>
                  </v-col>
                </template>
                <template v-else-if="(ywdy.hddy.sjywmc == '期房限制备案注销'||ywdy.hddy.sjywmc == '现房限制注销')&&versionType.indexOf('北海')!=-1">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select :disabled="!zxyyCanEdit()" label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                  </v-col>
                </template>
                <template v-else-if="(ywdy.hddy.sjywmc == '现房买卖注销'||ywdy.hddy.sjywmc == '存量房买卖合同注销')&&versionType.indexOf('北海')!=-1">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select disabled label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                  </v-col>
                </template>
                <template v-else-if="(ywdy.hddy.sjywmc=='期房买卖注销'||ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || ywdy.hddy.sjywmc=='期房买卖')&&versionType.indexOf('北海')!=-1">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!canEdit()" :required="canEdit()" uppercase auto-grow label="公积金支付购房首付款确认金额" v-model="data.businessinfo.gjjtqje" suffix="元" :rules="canEdit()?formRules.NOEmpty:[]"></bit-input>
                  </v-col>
                </template>
                <template v-else-if="ywdy.hddy.sjywmc == '存量房抵押'&&versionType.indexOf('延安')!=-1">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!canEdit()" :required="canEdit()" label="贷款用途" :rules="canEdit()?formRules.NOEmpty:[]" v-model="data.yd_ql.dyq[0].sm" ></bit-input>
                  </v-col>
                </template>
                <template v-else-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
                  <template v-if="ywdy.hddy.hdczqllb=='抵押权'">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :disabled="!zxyyCanEdit()" label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                    </v-col>
                  </template>
                  <template v-else>
                    <template v-if="versionType.indexOf('铜陵')!=-1">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select :disabled="!zxyyCanEdit()" label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                      </v-col>
                    </template>
                  </template>
                  <template v-if="ywdy.hddy.hdczqllb=='限制权'&&versionType.indexOf('邢台')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :disabled="!zxyyCanEdit()" label="业务细类名称" v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                    </v-col>
                  </template>
                </template>
                <template v-else>
                  <template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :disabled="!canEdit()" label="业务细类名称" required v-model="data.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh" :rules="formRules.NOEmpty"></bit-select>
                    </v-col>
                  </template>
                </template>
              </template>
              <!-- 拆迁安置 -->
              <template v-if="+data.hd.ywxlxh == 18297">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                    <bit-input-2 :disabled="!canEdit()" required uppercase auto-grow label="实付金额" v-model="data.yd_ql.syq[0].cjjg" suffix="万元" :rules="formRules.moneyRules"></bit-input-2>
                  </template>
                  <template v-else>
                    <bit-input :disabled="!canEdit()" required uppercase auto-grow label="实付金额" v-model="data.yd_ql.syq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
                  </template>
                </v-col>
              </template>
              <template v-else>
                <!-- 所有权 -->
                <template v-if="(ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && (ywdy.hddy.hdbgdnr.indexOf('转移') != -1||ywdy.hddy.hdbgdnr.indexOf('更内容') != -1||ywdy.hddy.sjywmc.indexOf('异议') != -1))||(versionType.indexOf('北海')!=-1&&ywdy.hddy.sjywmc=='期房买卖注销')">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount<2&&ywdy.hddy.llywmc.indexOf('补证换证') == -1&&ywdy.hddy.sjywmc.indexOf('存量房主更名') == -1">
                    <template v-if="isStaff==='是'&&$bitconfig.showWY()&&versionType.indexOf('宝鸡')==-1">
                      <bit-input-2 :disabled="!canEdit('cjjg')" :required="canEdit('cjjg')" uppercase auto-grow label="成交价格" v-model="data.yd_ql.syq[0].cjjg" suffix="万元" :rules="canEdit()?nsdjRules():[]"></bit-input-2>
                    </template>
                    <template v-else>
                      <template v-if="ywdy.hddy.sjywmc.indexOf('异议') == -1">
                        <bit-input :disabled="!canEdit('cjjg')" :required="canEdit('cjjg')" uppercase auto-grow label="成交价格" v-model="data.yd_ql.syq[0].cjjg" suffix="元" :rules="canEdit()?nsdjRules():[]"></bit-input>
                      </template>
                    </template>
                  </v-col>
                  <template v-if="ywdy.hddy.llywmc.indexOf('存量房')!=-1&&versionType.indexOf('北海')<0&&(data.hCount<2||versionType.indexOf('邢台')>=0)&&ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :required="canEdit()" label="付款方式" :disabled="!canEdit()" v-model="data.yd_ql.syq[0].fkfs" :items="fkfsData" itemValue="dickey" itemText="dickey" :rules="canEdit()?formRules.NOEmpty:[]"></bit-select>
                    </v-col>
                    <template v-if="data.yd_ql.syq[0].fkfs&&(data.yd_ql.syq[0].fkfs.indexOf('分期付款')!=-1||(data.yd_ql.syq[0].fkfs.indexOf('按揭贷款')!=-1&&versionType.indexOf('邢台')>=0))">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                          <bit-input-2 :disabled="!canEdit('sfkje')" :required="canEdit('sfkje')" uppercase auto-grow label="首付款" v-model="data.yd_ql.syq[0].sfkje" suffix="万元"></bit-input-2>
                        </template>
                        <template v-else>
                          <bit-input :disabled="!canEdit('sfkje')" :required="canEdit('sfkje')" uppercase auto-grow label="首付款" v-model="data.yd_ql.syq[0].sfkje" suffix="元"></bit-input>
                        </template>
                      </v-col>
                    </template>
                    <template v-if="data.yd_ql.syq[0].fkfs&&data.yd_ql.syq[0].fkfs.indexOf('按揭贷款')!=-1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :required="canEdit()" label="贷款方式" :disabled="!canEdit()" v-model="data.yd_ql.syq[0].dklb" :items="dklbData" itemValue="dickey" itemText="dickey" :rules="canEdit()?formRules.NOEmpty:[]"></bit-select>
                        </v-col>
                      </template>
                  </template>
                  <template v-if="ywdy.hddy.llywmc.indexOf('期房')!=-1||ywdy.hddy.llywmc.indexOf('现房')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select v-if="data.hd.gfmd&&data.hd.gfmd == '工抵房'" :required="canEdit()" label="付款方式" disabled v-model="data.yd_ql.syq[0].fkfs" :items="fkfsData" itemValue="dickey" itemText="dickey" :rules="canEdit()?formRules.NOEmpty:[]"></bit-select>
                      <bit-select v-else :required="canEdit()" label="付款方式" :disabled="!canEdit()" v-model="data.yd_ql.syq[0].fkfs" :items="fkfsData" itemValue="dickey" itemText="dickey" :rules="canEdit()?formRules.NOEmpty:[]"></bit-select>
                    </v-col>
                    <template v-if="data.yd_ql.syq[0].fkfs&&(data.yd_ql.syq[0].fkfs.indexOf('分期付款')!=-1||(data.yd_ql.syq[0].fkfs.indexOf('按揭贷款')!=-1))">
                      <template v-if="data.yd_ql.syq[0].fkfs.indexOf('按揭贷款')!=-1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :required="canEdit()" label="贷款方式" :disabled="!canEdit()" v-model="data.yd_ql.syq[0].dklb" :items="dklbData" itemValue="dickey" itemText="dickey" :rules="canEdit()?formRules.NOEmpty:[]"></bit-select>
                        </v-col>
                      </template>
                      <template v-if="data.hCount<2">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                            <bit-input-2 :disabled="!canEdit('sfkje')" :required="canEdit('sfkje')" uppercase auto-grow label="首付款" v-model="data.yd_ql.syq[0].sfkje" suffix="万元" :rules="canEdit()?sfkRules('万元'):[]"></bit-input-2>
                          </template>
                          <template v-else>
                            <bit-input :disabled="!canEdit('sfkje')" :required="canEdit('sfkje')" uppercase auto-grow label="首付款" v-model="data.yd_ql.syq[0].sfkje" suffix="元" :rules="canEdit()?sfkRules('元'):[]"></bit-input>
                          </template>
                        </v-col>
                      </template>
                      <template v-else>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                            <bit-input-2 :disabled="!canEdit('sfkje')" :required="canEdit('sfkje')" uppercase auto-grow label="首付款" v-model="data.yd_ql.syq[0].sfkje" suffix="万元"></bit-input-2>
                          </template>
                          <template v-else>
                            <bit-input :disabled="!canEdit('sfkje')" :required="canEdit('sfkje')" uppercase auto-grow label="首付款" v-model="data.yd_ql.syq[0].sfkje" suffix="元"></bit-input>
                          </template>
                        </v-col>
                      </template>

                    </template>

                  </template>
                  <template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!zxyyCanEdit()" required auto-grow label="注销原因" v-model="data.yd_ql.syq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                  </template>
                  <template v-if="ywdy.hddy.sjywmc.indexOf('异议')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!zxyyCanEdit()" required auto-grow label="异议原因" v-model="data.yd_ql.syq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                  </template>
                  <template v-if="ywdy.hddy.sjywmc.indexOf('补证换证')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input required auto-grow label="原因" v-model="data.yd_ql.syq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                  </template>
									<!-- 资金监管余额 -->
									<template v-if="data.zjjg&&data.zjjg.zjjgFlag===1">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="监管账号" v-model="data.zjjg.jgzzh"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="账号余额" v-model="data.zjjg.zzhye" suffix="元"></bit-input>
										</v-col>	
									</template>
                </template>
                <!-- 抵押权 -->
                <template v-if="ywdy.hddy.hdczqllb.indexOf('抵押权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow date label="申请日期" v-model="data.hd.cjsj"></bit-input>
                  </v-col>
                  <template v-if="ywdy.hddy.sjywmc.indexOf('注销')==-1&&ywdy.hddy.llywmc.indexOf('存量房')!=-1&&versionType.indexOf('盐城')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :disabled="!canEdit()" :required="canEdit()" noDefault label="是否为购房贷款" v-model="data.hd.sfgfdk" :items="[{dickey:'是',dicvalue:'是'},{dickey:'否',dicvalue:'否'}]" itemText="dickey" itemValue="dickey" :rules="canEdit()?formRules.NOEmpty:[]"></bit-select>
                    </v-col>
                  </template>
                  <template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1&&data.yd_ql.dyq&&data.yd_ql.dyq.length&&data.yd_ql.dyq.length>0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!zxyyCanEdit()" required auto-grow label="注销原因" v-model="data.yd_ql.dyq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                  </template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('邢台')!=-1">
									  <bit-input  :disabled="!canEdit()" auto-grow label="备注" v-model="data.hd.bz"></bit-input>
									</v-col>
                </template>
                <!-- 用益权 -->
                <template v-if="ywdy.hddy.hdczqllb.indexOf('用益权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
                  <template v-if="versionType.indexOf('铜陵')==-1">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                          <bit-input-2 :disabled="!canEdit()" required uppercase auto-grow label="出租价格" v-model="data.yd_ql.yyq[0].cjjg" suffix="万元" :rules="formRules.moneyRules"></bit-input-2>
                        </template>
                        <template v-else>
                          <bit-input :disabled="!canEdit()" required uppercase auto-grow label="出租价格" v-model="data.yd_ql.yyq[0].cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
                        </template>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit()" required auto-grow label="租赁面积" v-model="data.hd.zlmj" :rules="formRules.NOEmpty" suffix="㎡"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit()" required auto-grow label="租赁部位" v-model="data.hd.zlbw" :rules="formRules.NOEmpty"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :disabled="!canEdit()" required :today="true" auto-grow date label="合同生效日期" placeholder="请选择日期" v-model="data.yd_ql.yyq[0].htsxrq" :max="data.yd_ql.yyq[0].htzzrq" :rules="formRules.NOEmpty"></bit-date>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :disabled="!canEdit()" required auto-grow date label="出租起始日期" v-model="data.yd_ql.yyq[0].qlqsrq" :today="false" :rules="formRules.NOEmpty"></bit-date>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :disabled="!canEdit()" required auto-grow date label="出租结束日期" v-model="data.yd_ql.yyq[0].qljsrq" :today="false" :rules="formRules.NOEmpty"></bit-date>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit()" required uppercase auto-grow label="月租金" v-model="data.hd.yzj" suffix="元" :rules="formRules.moneyRules"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit()" uppercase auto-grow label="年租金" v-model="data.hd.nzj" suffix="元"></bit-input>
                      </v-col>
                      <template v-if="grInfo.dwinfo.dwlb.indexOf('住建') != -1 || grInfo.dwinfo.dwlb.indexOf('资规') != -1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select-3 required :disabled="!canEdit()" label="领证人" v-model="data.hd.lzr" :items="lzrItems" itemText="grqch" itemValue="zjhm" :rules="formRules.NOEmpty" @change="lzrFn" append-icon="mdi-refresh"  @click:append="refreshData"></bit-select-3>
                        </v-col>
                      </template>
                      <template v-else>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select required label="领证人" v-model="data.hd.lzr" :items="lzrItems" itemText="grqch" itemValue="zjhm" :rules="formRules.NOEmpty" @change="lzrFn"></bit-select>
                        </v-col>
                      </template>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="(data.hd.zhyt=='居住'||data.hd.zhyt=='商业'||data.hd.zhyt=='办公'||data.hd.zhyt=='民宿')||!data.hd.zhyt">
                        <bit-select required :disabled="!canEdit()" label="租后用途" v-model="data.hd.zhyt" :items="zhytItems" itemText="text" itemValue="value" :rules="formRules.NOEmpty"></bit-select>
                        <!-- <bit-input :disabled="!canEdit()" required  auto-grow label="租后用途" v-model="data.hd.zhyt" :rules="formRules.NOEmpty"></bit-input> -->
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-else>
                        <bit-input :disabled="!canEdit()" required  auto-grow label="租后用途" v-model="data.hd.zhyt" :rules="formRules.NOEmpty" append-icon="mdi-refresh" @click:append="resetZhyt"></bit-input>
                      </v-col>
                    </template>
                     <template v-else>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date :disabled="!canEdit()" required auto-grow date label="居住权起始时间" v-model="data.yd_ql.yyq[0].qlqsrq" :today="false" :rules="formRules.NOEmpty"></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date :disabled="!canEdit()" required auto-grow date label="居住权终止时间" v-model="data.yd_ql.yyq[0].qljsrq" :today="false" :rules="formRules.NOEmpty"></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canEdit()" required uppercase auto-grow label="居住权使用费" v-model="data.yd_ql.yyq[0].cjjg" suffix="元/月" :rules="formRules.moneyRules"></bit-input>
                        </v-col>
                    </template>
                      <template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!zxyyCanEdit()" required auto-grow label="注销原因" v-model="data.yd_ql.yyq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="ywdy.hddy.sjywmc.indexOf('变更')!=-1">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!zxyyCanEdit()" required auto-grow label="变更内容" v-model="data.yd_ql.yyq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                        </v-col>
                      </template>
                  </template>
                <!-- 限制权 -->
                <template v-if="ywdy.hddy.hdczqllb.indexOf('限制权') != -1 && ywdy.hddy.hdbgdnr.indexOf('转移') != -1">
                  <template v-if="versionType.indexOf('邢台')!=-1">
                    <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')==-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit()" auto-grow label="限制原因" v-model="data.jd_ql.xzq[0].sm"></bit-input>
                    </v-col>
                  </template>
                  <template v-else>
                    <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')==-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit()" required auto-grow :label="versionType.indexOf('北海')>=0?'限制原因/说明':'限制原因'" v-model="data.jd_ql.xzq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                  </template>
                  <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!zxyyCanEdit('yy')" required auto-grow label="限制注销原因/说明" v-model="data.yd_ql.xzq[0].sm" :rules="formRules.NOEmpty"></bit-input>
                  </v-col>
                </template>
              </template>
              <v-col v-if="versionType.indexOf('铜陵')>=0&&ywdy.hddy.llywmc.indexOf('补证换证') == -1&&ywdy.hddy.sjywmc.indexOf('存量房主更物') == -1&&ywdy.hddy.sjywmc.indexOf('存量房主更名') == -1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <v-select :disabled="!DZQMQZ()" prefix="是否开启电子签名签章" required :rules="formRules.NOEmpty" v-model="sfqzqzvalue" :noDefault='true' :items="sfqzqzxz" itemText="text" @change="selectchange" itemValue="value"></v-select>
              </v-col>
              <v-col v-if="versionType.indexOf('济源')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <v-select :disabled="!DZQMQZ()" prefix="是否开启电子签名签章" required v-model="sfqzqzvalue" :rules="formRules.NOEmpty"  :items="sfqzqzxz" itemText="text" @change="selectchange" itemValue="value"></v-select>
              </v-col>
              <v-col v-if="versionType.indexOf('北海')>=0&&ywdy.hddy.sjywmc=='期房限制备案注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input :disabled="!zxyyCanEdit()" required auto-grow :label="versionType.indexOf('北海')>=0?'限制注销原因/说明':'限制原因'" v-model="data.jd_ql.xzq[0].sm" :rules="formRules.NOEmpty"></bit-input>
              </v-col>
              <v-col v-if="versionType.indexOf('北海')>=0&&ywdy.hddy.sjywmc=='现房限制注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input :disabled="!zxyyCanEdit()" required auto-grow :label="versionType.indexOf('北海')>=0?'限制注销原因/说明':'限制原因'" v-model="data.jd_ql.xzq[0].sm" :rules="formRules.NOEmpty"></bit-input>
              </v-col>
              <v-col v-if="versionType.indexOf('宝鸡')>=0&&ywdy.hddy.sjywmc=='存量房限制注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input :disabled="!zxyyCanEdit('zh')" required auto-grow :label="'解封来文字号'" v-model="data.jd_ql.xzq[0].jyywzmzshm" :rules="formRules.NOEmpty"></bit-input>
              </v-col>

              <v-col v-if="versionType.indexOf('盐城')>=0&&(ywdy.hddy.sjywmc.indexOf('期房买卖')>=0||ywdy.hddy.sjywmc.indexOf('现房买卖')>=0)&&ywdy.hddy.sjywmc.indexOf('抵押')<0 " class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select noDefault :disabled="!canEdit()" label="是否使用黄海明珠人才购房凭证" v-model="data.businessinfo.sfhhmzrc" :items="shifou" itemText="text"  itemValue="value"></bit-select>
              </v-col>
              <v-col v-if="versionType.indexOf('盐城')>=0&&data.businessinfo.sfhhmzrc&&data.businessinfo.sfhhmzrc=='1'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input  :disabled="!canEdit()" label="补贴金额" required v-model="data.businessinfo.btje" suffix="元" :rules="formRules.moneyRules"></bit-input>
              </v-col>
              <!-- 是否换新购 -->
              <v-col v-if="showHxg&&versionType.indexOf('盐城')>=0&&(ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || ywdy.hddy.sjywmc=='期房买卖')" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select noDefault :disabled="!canEdit()" label="是否换新购" v-model="data.businessinfo.sfhxg" :items="shifou" itemText="text"  itemValue="value"></bit-select>
              </v-col>
              <v-col v-if="versionType.indexOf('盐城')>=0&&data.businessinfo.sfhxg&&data.businessinfo.sfhxg=='1'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input  :disabled="!canEdit()" label="换新购房票金额" required v-model="data.businessinfo.hxgfpje" suffix="元" :rules="formRules.moneyRules"></bit-input>
              </v-col>
              <!-- 共有产权 -->
                <v-col v-if="showgycq&&versionType.indexOf('盐城')>=0&&(ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || ywdy.hddy.sjywmc=='期房买卖')" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select noDefault required :rules="formRules.NOEmpty" :disabled="!canEdit()" label="是否与安居公司共有产权" v-model="data.businessinfo.sfgycq" :items="shifou" itemText="text"  itemValue="value"></bit-select>
              </v-col>
              <v-col v-if="versionType.indexOf('盐城')>=0&&data.businessinfo.sfgycq&&data.businessinfo.sfgycq=='1'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input  :disabled="!canEdit()"  label="共有产权结算凭证金额" required v-model="data.businessinfo.gycqjsje" suffix="元" :rules="formRules.moneyRules"></bit-input>
              </v-col>

              <v-col v-if="versionType.indexOf('北海')>=0&&(ywdy.hddy.sjywmc=='期房买卖注销'||ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || ywdy.hddy.sjywmc=='期房买卖')" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <v-select :disabled="!canEdit()" prefix="工抵房" required @change="gdfxz"  v-model="data.hd.gfmd" :items="gdfinfo" itemText="text"  itemValue="value"></v-select>
              </v-col>
              <v-col v-if="showDdgh&&ywdy.hddy.hdczqllb.indexOf('用益权') == -1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input  :disabled="!canEdit('ddgh')" label="卖方欠款金额" suffix="元" :required="canEdit('ddgh')" v-model="data.businessinfo.mfqkxx" :rules="canEdit('ddgh')?mfqkxxRules():[]"></bit-input>
              </v-col>
              <v-col v-if="showDdgh&&ywdy.hddy.hdczqllb.indexOf('用益权') == -1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input  :disabled="!canEdit('ddgh')" label="卖方贷款银行收款账户开户行" :required="canEdit('ddgh')" v-model="data.businessinfo.yhskzhkhh"  :rules="canEdit('ddgh')?formRules.NOEmpty:[]"></bit-input>
              </v-col>
              <v-col v-if="showDdgh&&ywdy.hddy.hdczqllb.indexOf('用益权') == -1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input  :disabled="!canEdit('ddgh')" label="卖方贷款银行收款账户账号" :required="canEdit('ddgh')" v-model="data.businessinfo.yhskzhxx"  :rules="canEdit('ddgh')?formRules.NOEmpty:[]"></bit-input>
              </v-col>

              <v-col v-if="lb.indexOf('测试')>=0&&versionType.indexOf('北海')>=0&&(ywdy.hddy.sjywmc.indexOf('存量房买卖') != -1||ywdy.hddy.sjywmc.indexOf('存量房转移') != -1)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input    label="首付款金额" :disabled="!canEdit('bhsfkje')" required  v-model="data.yd_ql.syq[0].sfkje"  suffix="元" :rules="formRules.moneyRules"></bit-input>
              </v-col>
                <!-- 是否换新购 -->
              <v-col v-if="lb.indexOf('测试')>=0&&versionType.indexOf('延安')>=0&&(ywdy.hddy.sjywmc.indexOf('存量房转移')>=0||ywdy.hddy.sjywmc.indexOf('期房买卖')>=0||ywdy.hddy.sjywmc.indexOf('现房买卖')>=0)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select noDefault :disabled="!caneditBc()" required :rules="formRules.NOEmpty"  label="是否线上缴费" v-model="data.businessinfo.yasfxsjf" :items="sfqzqzxz" itemText="text"  itemValue="value"></bit-select>
              </v-col>
               <v-col  v-if="lb.indexOf('测试')>=0&&versionType.indexOf('延安')>=0&&data.businessinfo.yasfxsjf=='是'&&(ywdy.hddy.sjywmc.indexOf('存量房转移')>=0)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select required  :disabled='!caneditBc()' label="上次取得房屋方式" :rules="formRules.NOEmpty" v-model="data.businessinfo.ssqdfwfs" :items="$selectList.scqdfwfs" itemText="dicvalue" itemValue="dickey"></bit-select>
              </v-col>
              <v-col  v-if="lb.indexOf('测试')>=0&&versionType.indexOf('延安')>=0&&(ywdy.hddy.sjywmc.indexOf('存量房转移')>=0)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"> 
                  <bit-date :disabled='!caneditBc()' required :today="false"  auto-grow date label="上次取得房屋时间" :noDefault='true' :rules="formRules.NOEmpty" v-model='data.businessinfo.ssdjsj'></bit-date>
              </v-col>
              <v-col v-if="lb.indexOf('测试')>=0&&versionType.indexOf('延安')>=0&&(ywdy.hddy.sjywmc.indexOf('存量房转移')>=0)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input :disabled='!caneditBc()'  required auto-grow label="上次取得房屋成本" suffix="元" :rules="formRules.NOEmpty " v-model="data.businessinfo.ssqdfwjg"></bit-input>
              </v-col>  
              <v-col v-if="lb.indexOf('测试')>=0&&data.businessinfo.yasfxsjf=='是'&&versionType.indexOf('延安')>=0&&(ywdy.hddy.sjywmc.indexOf('现房买卖')>=0&&ywdy.hddy.sjywmc!='现房买卖抵(抵押)')" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input :disabled='!caneditBc()'  required auto-grow label="发票编码" :rules="formRules.NOEmpty " v-model="data.businessinfo.fpbm"></bit-input>
              </v-col>  
              <!-- <v-col v-if="versionType.indexOf('铜陵')>=0&& sfqzqzvalue == '是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <template  v-for="(item,index) in data.jd_gr" >
                    <v-btn styl="margin-left:10px" @click="uploadVideo(item)" style="margin-left: 5px;margin-top: 5px;" :key="'sp'+index" v-if="ywdy.hddy.hdczqllb == item.qllb"  depressed small color="primary" >
                      获取{{item.grqch}}认证视频
                    </v-btn>
                  </template>
                  <template  v-for="(item,index) in data.yd_gr" >
                    <v-btn styl="margin-left:10px" style="margin-left: 5px;margin-top: 5px;" :key="'sp'+index" v-if="ywdy.hddy.hdczqllb == item.qllb"  depressed small color="primary" >
                      获取{{item.grqch}}认证视频
                    </v-btn>
                  </template>
              </v-col> -->
              <!-- <v-col v-if="versionType.indexOf('邢台')>=0&&ywdy.hddy.sjywmc.indexOf('注销')<0&&(ywdy.hddy.sjywmc.indexOf( '期房买卖' ) != -1||ywdy.hddy.sjywmc.indexOf( '现房买卖' ) != -1||ywdy.hddy.sjywmc.indexOf( '存量房转移' ) != -1)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <v-checkbox :disabled="!canEdit()" v-model="data.hd.lnrgf" label="京津老年人本人购房" value="1"></v-checkbox>
                  <v-checkbox :disabled="!canEdit()" v-model="data.hd.lnrgf" label="子女（亲属）购房供京津老年人居住" value="2"></v-checkbox>
                  <v-checkbox :disabled="!canEdit()" v-model="data.hd.lnrgf" label="非来冀康养京津老年人购房情况" value="3" ></v-checkbox>
              </v-col> -->
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </v-form>
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import BitSelect3 from '../ui/bit-select-3/bit-select-3.vue';
export default {
  name: 'hd2',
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
    forceNoChange: {
      type: Boolean,
      default: false
    }
  },
  components: {BitSelect3},
  data() {
    return {
      formRules,
      fkfsData: [],
      dklbData: [],
      nameExit,
      editZdArr: ['cjjg', ''],
      versionType: window.baseConfig.versionType,
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
      lb: window.baseConfig.lb,

      //20200316重庆用户要求写死
      chhongqingmc: '存量房买卖',

      sfqzqzvalue: null,
      sfqzqzxz: [{ text: '是', value: "是" }, { text: '否', value: "否" }],
      gdfinfo: [{ text: '是', value: "工抵房" }, { text: '否', value: "普通购房" }],
      shifou: [{ text: '是', value: 1 }, { text: '否', value:0 }],
      //租赁业务 租赁月月
      zl_month:0,
      //租后用途
      zhytItems:[
        {text:'居住',value:'居住'},
        {text:'办公',value:'办公'},
        {text:'商业',value:'商业'},
        {text:'民宿',value:'民宿'},
        {text:'其它(自行填写)',value:'其它(自行填写)'},
      ],
      //领证人
      lzrItems:[],
      showHxg:false,
      showgycq:false,
      //带抵过户信息展示
      showDdgh:false,
      zyzj:''
    };
  },
  watch: {
    // 监听起始日期变化
    'data.yd_ql.yyq.0.qlqsrq'(newVal) {
      this.syncArrayValues('qlqsrq', newVal);
    },
    // 监听结束日期变化
    'data.yd_ql.yyq.0.qljsrq'(newVal) {
      this.syncArrayValues('qljsrq', newVal);
    },
    'data.yd_ql.yyq.0.cjjg'(newVal) {
      this.syncArrayValues('cjjg', newVal);
    }
  },
  async created() {
    console.log(5554,this.data)
    //带抵过户信息展示判断
    if(this.versionType.indexOf('北海')>=0){
      this.data.yd_gr.forEach(item=>{
        if(item.sfzsyddyqr&&item.sfzsyddyqr == '是'){
          this.showDdgh = true
        }
      })
      if(this.ywdy.hddy.sjywmc.indexOf('存量房转移') != -1){
        
        try {
          this.zyzj = this.data.jd_ql.syq[0].cjjg - this.data.hd.dkje
        } catch (error) {
          this.zyzj = ''
        }
      }
      
    }
    if(this.ywdy.hddy.sjywmc.indexOf('房屋租赁')!=-1){
      if(this.data&&(this.versionType.indexOf('北海')>=0||this.versionType.indexOf('济源')>=0)){
      //组装领证人选择项-北海
      //1.ydgr
      let lzr=[]
      console.log(58455,this.data)
      this.data.yd_gr.forEach(v=>{
        if(v.qllb=='用益权'){
          lzr.push({grqch:v.grqch,zjhm:v.zjhm})
        }
      })
      //2.jd_gr
      if(this.data.jd_gr.length>0){
        console.log(515222,this.data.jd_gr)
        this.data.jd_gr.forEach(m=>{
          if(m.qllb=='用益权'&&m.zjhm){
            lzr.push({grqch:m.grqch,zjhm:m.zjhm})
          }
        })
      }
      this.lzrItems=lzr
      console.log(58956,this.lzrItems)
      }
      if(this.data.yd_ql.yyq[0].qlqsrq&&this.data.yd_ql.yyq[0].qljsrq){
        const startDate = new Date(this.data.yd_ql.yyq[0].qlqsrq)
        const endDate = new Date(this.data.yd_ql.yyq[0].qljsrq)
        console.log(895545,startDate,endDate)
        this.zl_month=this.getMonthDifference(startDate,endDate)
        console.log(545522,this.zl_month)
        //时间大于360个月说明是权利的起终时间
        if(this.zl_month>359){
          console.log(899556)
          this.data.yd_ql.yyq[0].qlqsrq=''
          this.data.yd_ql.yyq[0].qljsrq=''
          this.zl_month=0
        }
      }
     
    }
    if(this.versionType.indexOf('北海')>=0){
      if(this.data.hd.gfmd == null ||this.data.hd.gfmd == undefined || this.data.hd.gfmd == ''){
        this.data.hd.gfmd = '普通购房'
      }
    }
    if(this.versionType.indexOf('铜陵')>=0){
      //this.sfqzqzxz.push({text:'远程签名',value:'远程签名'})
    }
    const sfgycq = ['盐城城投国强置业有限公司','盐城国辰置业有限公司','江苏城投中庚房地产开发有限公司','盐城市房屋投资经营有限公司','盐城领城房地产开发有限公司','盐城城投置业有限公司','盐城李一房产置业有限公司']
    const allowedGr=['盐城房投地产开发有限公司','盐城国辰置业有限公司','盐城宸楚置业有限公司','盐城中晟置业有限公司','江苏东亭置业有限公司']
    try {
      this.data.yd_gr.forEach(item=>{
        if(item.dwqch!=''&&item.dwqch!=undefined&&item.dwqch!=null){
          if(allowedGr.includes(item.dwqch)){
            this.showHxg = true
          }
          if(sfgycq.includes(item.dwqch)){
            this.showgycq = true
          }
        }
        if(item.grqch!=''&&item.grqch!=undefined&&item.grqch!=null){
          if(allowedGr.includes(item.grqch)){
            this.showHxg = true
          }
           if(sfgycq.includes(item.dwqch)){
            this.showgycq = true
          }
        }
      })
      if(this.data.businessinfo.sfhxg == null||this.data.businessinfo.sfhxg == ''||this.data.businessinfo.sfhxg == undefined){
        this.showHxg = false
      }
   
    } catch (error) {
      console.log(error)
      this.showHxg = false
      this.showgycq = false
    }
    try {
      this.data.yd_gr.forEach(item=>{
        if(item.grqch!=''&&item.grqch!=undefined&&item.grqch!=null){
          if(allowedGr.includes(item.grqch)){
            this.showHxg = true
          }
          if(sfgycq.includes(item.grqch)){
            this.showgycq = true
          }
        }
        if(item.grqch!=''&&item.grqch!=undefined&&item.grqch!=null){
          if(allowedGr.includes(item.grqch)){
            this.showHxg = true
          }
           if(sfgycq.includes(item.grqch)){
            this.showgycq = true
          }
        }
      })
      if(this.data.businessinfo.sfhxg == null||this.data.businessinfo.sfhxg == ''||this.data.businessinfo.sfhxg == undefined){
        this.showHxg = false
      }
   
    } catch (error) {
      console.log(error)
      this.showHxg = false
      this.showgycq = false
    }
   
    //北海 存量房 带押交易 
    if(this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('邢台')!=-1){
      this.ywdy.ywxl.forEach(v=>{
        if(v.ywdyxh==this.data.hd.ywxlxh&&v.hdmc=='带押交易'){
          if(this.versionType.indexOf('邢台')!=-1){
            this.$confirm(`此商品房存在抵押情况，是否继续签订商品房买卖合同?`,[{
              text:'否',
              onPress:()=>{
                this.$router.push('/list_history')
              }
            },{
              text:'是',
            }
            ])
          }else{
            this.$confirm(`该不动产存在抵押!请知晓`,[{
              text:'知道了'
            }])
          }
        }
      })
    }
    if((this.ywdy.hddy.sjywmc=='期房买卖抵(买卖)' || this.ywdy.hddy.sjywmc=='期房买卖')&&this.versionType.indexOf('北海')!=-1){
      if(this.data.businessinfo.gjjtqje == null ||this.data.businessinfo.gjjtqje == undefined || this.data.businessinfo.gjjtqje == ''){
        this.data.businessinfo.gjjtqje = 0
      }
    }

    if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
      this.fkfsData = [{ dickey: '分期付款' }];
    } else {
      this.fkfsData = JSON.parse(window.localStorage.getItem('tempSelectList')).fkfs;
    }
    if(this.versionType.indexOf('邢台')>=0){
      this.fkfsData = JSON.parse(window.localStorage.getItem('tempSelectList')).fkfs;
      this.fkfsData.push({ dickey: '按揭贷款' })
    }
    if(this.versionType.indexOf('邢台')>=0&&this.ywdy.hddy.sjywmc=='现房买卖'){
      this.fkfsData= this.fkfsData.filter(item=>item.dickey=='一次性付款')

    }
    if(this.versionType.indexOf('邢台')>=0&&this.ywdy.hddy.sjywmc=='现房买卖抵(买卖)'){
      this.fkfsData= this.fkfsData.filter(item=>item.dickey!='一次性付款')
    }
    this.dklbData = JSON.parse(window.localStorage.getItem('tempSelectList')).dklb;
    if (this.versionType.indexOf('铜陵') >= 0||this.versionType.indexOf('济源') >= 0) {
      this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh }).then(res => {
        if (res && res.ywsfxyqz == '是') {
          this.sfqzqzvalue = '是'
        }
        if (res && res.ywsfxyqz == '否') {
          this.sfqzqzvalue = '否'
        }
        if(this.data.hd.tlsfqzsj == '远程签名'){
          this.sfqzqzvalue = '远程签名'
        }
      })
    }
  },
  mounted() { },
  methods: {
    caneditBc(){
      if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
        return true;
      }
    },
    // 同步数组内所有元素的指定属性值
    syncArrayValues(field, value) {
      this.data.yd_ql.yyq.forEach((item, index) => {
        if (index !== 0) { // 跳过第一个元素（触发源）
          this.$set(item, field, value); // 确保响应式更新
        }
      });
    },
    gdfxz(){
      if(this.data.hd.gfmd == '工抵房'){
        this.$nextTick(()=>{
          this.data.yd_ql.syq[0].fkfs = '其他方式'
          this.$forceUpdate()
        })
      }else{
        if(this.data.hd.gfmd == '普通购房'){
          this.$nextTick(()=>{
            this.data.yd_ql.syq[0].fkfs = null
            this.$forceUpdate()
          })
        }
      }
    },
    lzrFn(e){
      console.log(e)
    },
    resetZhyt(){
      this.data.hd.zhyt='居住'
    },
    refreshData(){
      if(this.ywdy.hddy.sjywmc.indexOf('房屋租赁')!=-1){
        if(this.data&&(this.versionType.indexOf('北海')>=0||this.versionType.indexOf('济源')>=0)){
        //组装领证人选择项-北海
        //1.ydgr
        let lzr=[]
        this.data.yd_gr.forEach(v=>{
          if(v.qllb=='用益权'){
            lzr.push({grqch:v.grqch,zjhm:v.zjhm})
          }
        })
        //2.jd_gr
        if(this.data.jd_gr.length>0){
          this.data.jd_gr.forEach(m=>{
            if(m.qllb=='用益权'){
              lzr.push({grqch:m.grqch,zjhm:m.zjhm})
            }
          })
        }
        this.lzrItems=lzr
        }
      }
    },
    uploadVideo(item){
      this.$http.post('/adiAllPost/dsj-dzyq-media-wxq',{ywbh:this.ywbh})
    },
    //计算月数
    getMonthDifference(startDate, endDate) {
      const startYear = startDate.getFullYear();
      const startMonth = startDate.getMonth();
      const endYear = endDate.getFullYear();
      const endMonth = endDate.getMonth();
    
      let months = (endYear - startYear) * 12;
      months += endMonth - startMonth;
      return months;
    },
    reset() {
      this.$refs.form_hd2.reset();
    },
    validate() {
      return this.$refs.form_hd2.validate();
    },
    canEdit(zd) {
      // if (this.ywdy.hddy.sjywmc.indexOf('补证换证') != -1) {
      //   return false
      // }
      //添加北海是否能编辑判断 产生资金监管子账号后不可编辑数据
      if (this.versionType.indexOf('北海') >= 0 && this.data && this.data.zjjg && this.data.zjjg.jgzhmc && this.data.hd.sjywmc == '存量房转移（买卖）') {
        return false
      }
      if(this.versionType.indexOf('北海') >= 0 &&this.grInfo.dqdwlb.indexOf('银行')>=0 && zd == 'bhsfkje'&&this.data.hd.sjywmc == '存量房买卖抵(抵押)'){
        return false
      }
      if(zd=='ddgh'&&this.grInfo.dqdwlb.indexOf('银行')<0){
        return false
      }
      if(zd=='ddgh'&&this.grInfo.dqdwlb.indexOf('银行')>=0&&this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动'){
        return true
      }
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.forceNoChange) {
        //这里添加一个判断  如果传入了forceNoChange 为true 则不允许修改
        return false
      } else if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('更内容') != -1) {
        if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
          return true
        } else {
          return false;
        }
      } else if (this.ywdy.hddy.hdczqllb === '限制权') {
        if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else {
          return false;
        }
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        if (this.versionType.indexOf('延安') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && zd == 'cjjg') {
          return true;
        }else  if (this.versionType.indexOf('宝鸡') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && zd == 'cjjg') {
          return true;
        } else if (this.confirm.dlr == '是') {
          return false;
        } else {
          return false;
        }
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        if (this.versionType.indexOf('府谷') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && (zd == 'cjjg' || zd == 'sfkje')) {
          return true;
        } else if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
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
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.confirm.isFQR == '是') {
            return true;
          } else {
            return false;
          }
        } else {
          if(this.versionType.indexOf('铜陵') >= 0 && this.$route.query.ywxh=='81055'){
            return true
          }else{
            console.log(5852,zd)
            return this.$bit.canEditFn(this.data, this.confirm, this.ywdy);
          }
        }
      }
    },
    //注销原因是否可编辑
    zxyyCanEdit() {
      if(this.versionType.indexOf('宝鸡')>=0&&this.ywdy.hddy.sjywmc == '存量房限制注销'){
        if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' ){
          return true
        }
      }
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
        return true;
      } else {
        if(this.ywdy.hddy.sjywmc == '房屋租赁备案注销'){
          return true
        }else{
          return false;
        }
      }
    },
    //标注 房屋性质 监管原因 是否可编辑
    bzCanEdit() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
        return true;
      } else {
        return false;
      }
    },
    //首付款校验
    sfkRules(dw) {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return [];
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签' || (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1)) {
        return [];
      } else {
		  if(this.versionType.indexOf('邢台') != -1){
			  if(this.data.yd_ql.syq[0].fkfs&&this.data.yd_ql.syq[0].fkfs.indexOf('按揭贷款')!=-1){
				  if (dw == '元') {
				  		return [...this.formRules.moneyRules, ...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg, 0.15, '成交价格')];
				  } else if (dw == '万元') {
				  		return [...this.formRules.moneyRules, ...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg / 10000, 0.15, '成交价格')];
				  } 
			  }else{
				 return [...this.formRules.moneyRules]; 
			  }
		  }else if(this.versionType.indexOf('盐城') != -1 && this.data.businessinfo.sfgycq && this.data.businessinfo.sfgycq =='1'){
			  if (dw == '元') {
			  		return [...this.formRules.moneyRules, ...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg, 0.575, '成交价格')];
			  } else if (dw == '万元') {
			  		return [...this.formRules.moneyRules, ...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg / 10000, 0.575, '成交价格')];
			  } 
		  }else{
			 if (dw == '元') {
			 		return [...this.formRules.moneyRules, ...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg, 0.15, '成交价格')];
			 } else if (dw == '万元') {
			 		return [...this.formRules.moneyRules, ...this.formRules.aGEbn(this.data.yd_ql.syq[0].cjjg / 10000, 0.15, '成交价格')];
			 } 
		  }
      }
    },
    //卖方欠款金额校验
    mfqkxxRules() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return [];
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        return [];
      } else {
    	  console.log('卖方欠款金额',this.data.businessinfo.mfqkxx);
		  console.log('成交价格',this.data.yd_ql.syq[0].cjjg);
    	  return [...this.formRules.moneyRules, ...this.formRules.mfqkjeJYbn(this.data.businessinfo.mfqkxx,this.data.yd_ql.syq[0].cjjg)];
      }
    },
    //拟售单价和最低限价校验
    nsdjRules() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return [];
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签' || (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1)) {
        return [];
      } /* else if(this.showDdgh && this.data.businessinfo.mfqkxx && this.ywdy.hddy.llywmc.indexOf('存量房') != -1 ){
		  console.log('卖方欠款金额',this.data.businessinfo.mfqkxx);
		  return [...this.formRules.moneyRules, ...this.formRules.mfqkjeJYbn(this.data.businessinfo.mfqkxx,this.data.yd_ql.syq[0].cjjg)];
	  } */ else {
        if (this.data.yd_f.zhlist[0].hlist[0].nsdj && this.ywdy.hddy.llywmc.indexOf('存量房') == -1 ) {
          //北海曾彦宁20220921-003  需求处理清单
		  if(this.versionType.indexOf('合浦') != -1 || this.versionType.indexOf('邢台') != -1){
			  return [...this.formRules.moneyRules];
		  }else if (this.versionType.indexOf('北海') != -1) {
            return [...this.formRules.moneyRules, ...this.formRules.nsdjBHJYbn(this.data.yd_ql.syq[0].cjjg,
              this.data.yd_f.zhlist[0].hlist[0].nsdj,
              this.data.yd_f.zhlist[0].hlist[0].jzmj)];
          } else {
            //吴同20220517-004,规划用途”为“车库等”不需要进行85折的校验。
            if (this.data.yd_f.zhlist[0].hlist[0].zdxj && this.data.yd_f.zhlist[0].hlist[0].ghyt == '住宅') {
              if (this.versionType.indexOf('盐城') != -1) {
                return [...this.formRules.moneyRules, ...this.formRules.zdxjJYbn(this.data.yd_ql.syq[0].cjjg,
                  this.data.yd_f.zhlist[0].hlist[0].nsdj,
                  this.data.yd_f.zhlist[0].hlist[0].zdxj,
                  this.data.yd_f.zhlist[0].hlist[0].jzmj)];
              }
            } else {
              if (this.data.yd_f.zhlist[0].hlist[0].ghyt == '住宅') {
                if (this.versionType.indexOf('盐城') != -1) {
                  return [...this.formRules.moneyRules, ...this.formRules.nsdjJYbn(this.data.yd_ql.syq[0].cjjg,
                    this.data.yd_f.zhlist[0].hlist[0].nsdj,
                    this.data.yd_f.zhlist[0].hlist[0].jzmj)];
                } else {
                  return [...this.formRules.moneyRules, ...this.formRules.qtjgJYbn(this.data.yd_ql.syq[0].cjjg,
                    this.data.yd_f.zhlist[0].hlist[0].nsdj,
                    this.data.yd_f.zhlist[0].hlist[0].jzmj)];
                }
              } else {
                return [...this.formRules.moneyRules, ...this.formRules.qtjgJYbn(this.data.yd_ql.syq[0].cjjg,
                  this.data.yd_f.zhlist[0].hlist[0].nsdj,
                  this.data.yd_f.zhlist[0].hlist[0].jzmj)];
              }
            }
          }
        } else {
          return [...this.formRules.moneyRules];
        }
      }
    },
    //限制权 法院只能发起司法限制 住建资规发起行政限制
    ywxlOptsFn() {
      if (this.ywdy.hddy.hdczqllb == '限制权') {
        if (this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
          return this.ywdy.ywxl.filter(val => val.hdmc === '司法限制');
        } else if (this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
          return this.ywdy.ywxl.filter(val => val.hdmc === '行政限制');
        }
      } else {
        return this.ywdy.ywxl;
      }
    },
    selectchange(e) {
      if (e == '否') {
        this.$confirm('确认取消电子签名或签章,如果取消将删除所有的电子签名签章数据!', [
          {
            text: '取消', onPress: async () => {
              this.sfqzqzvalue = '是'
            }
          },
          {
            text: '确定', onPress: async () => {
              this.$loading.show()
              this.data.hd.tlsfqzsj = ''
              this.$api.saveData(this.data)
              await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: this.ywbh })
              await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '否' })
              this.$eventBus.$emit("dzqzqz", '否')
              this.$loading.hide()
            }
          },
        ])
      }else if(e == '远程签名'){
        this.$confirm('确认需要开启远程签名？', [
          {
            text: '取消', onPress: async () => {
              this.sfqzqzvalue = '否'
            }
          },
          {
            text: '确定', onPress: async () => {
              this.$loading.show()
              await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: this.ywbh })
              await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
              this.data.hd.tlsfqzsj = '远程签名'
              this.$api.saveData(this.data)
              await this.$http.post('/jgdzqz/tlskipqyqz', { ywbh: this.ywbh })
              this.$eventBus.$emit("dzqzqz", '是')
              this.$loading.hide()
            }
          },
        ])
      
      }
       else {
        this.$confirm('确认需要开启电子签名签章？', [
          {
            text: '取消', onPress: async () => {
              this.sfqzqzvalue = '否'
            }
          },
          {
            text: '确定', onPress: async () => {
              this.$loading.show()
              this.data.hd.tlsfqzsj = ''
              this.$api.saveData(this.data)
              await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: this.ywbh })
              await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
              this.$eventBus.$emit("dzqzqz", '是')
              this.$loading.hide()
            }
          },
        ])


      }
    },
    selectchange_next(e){
      this.$loading.show()
      if (e == '否'){
        this.$http.post('/jgdzqz/bcywsfxyqz',{
          ywbh:this.ywbh,
          ywsfxyqz:'否',
          type:'dw'
        }).then(res1=>{
          this.$message.success('已关闭电子签章')
          this.$loading.hide()
          
        })
      }else{
        this.$http.post('/jgdzqz/bcywsfxyqz',{
          ywbh:this.ywbh,
          ywsfxyqz:'是',
          type:'dw'
        }).then(res1=>{
          this.$message.success('已开启电子签章')
          this.$loading.hide()
        })
      }
    },
    DZQMQZ() {
      console.log(448878,this.ywdy,this.data,this.confirm)
      if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.confirm.isFQR == '是') {
        return true
      } else {
        return false
      }
    },
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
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
  margin-bottom: -16px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
.select-container {
  position: relative;
  padding: 0;
  margin-bottom: 2px;
}
</style>
