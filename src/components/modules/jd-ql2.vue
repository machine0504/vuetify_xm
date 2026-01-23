<template>
  <!-- 将登权利 -->
  <div class="modules-div">
    <v-form ref="form_jd_ql2" lazy-validation>
      <div class="bit-title" v-if="!notitle||(isStaff=='是'||isAgent=='是'||zjrModel)">
        <bit-title :title="ywdy.hddy.sjywmc.indexOf('抵(抵押)')!=-1?'抵押权':title">
          <template slot="btn" v-if="ywdy.hddy.hdczqllb=='抵押权'&&versionType.indexOf( '铜陵' ) != -1">
          </template>
          <template slot="btn" v-else-if="canEdit()&&(isStaff=='是'||isAgent=='是'||zjrModel)&&ywdy.hddy.hdczqllb!='限制权'">
            <v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="addQlFn">
              <v-icon size="36">mdi-plus-circle</v-icon>
            </v-btn>
          </template>
        </bit-title>
      </div>
      <!-- 所有权 -->
      <template v-if="ywdy.hddy.hdczqllb=='所有权'">
        <template v-if="data.jd_ql.syq.length == 0">
          <div class="modules-content"></div>
        </template>
        <template v-if="data.jd_ql.syq.length > 0">
          <div class="modules-content" v-for="(ql, index) in data.jd_ql.syq" :key="'index_jd_ql_syq' + index">
            <v-card outlined>
              <div class="del-btn-div" v-if="canEdit(ql)&&(isStaff=='是'||isAgent=='是'||zjrModel)">
                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn(ql)">
                  <v-icon size="36">mdi-minus-circle</v-icon>
                </v-btn>
              </div>
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select :disabled="!canEdit(ql)&&+ql.sfyx!=1" noDefault required auto-grow label="全称" v-model="ql.zjhm" @change="qlrChange($event, 'syq', ql)" :items="syqrOpts" itemValue="zjhm" itemText="grqch" :rules="formRules.NOEmpty"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <div class="select-container" v-if="versionType.indexOf('北海')>=0&&(ywdy.hddy.sjywmc == '期房买卖'||ywdy.hddy.sjywmc == '现房买卖')" >
                      <v-select 
                        class="bit-select-com bit-required "
                        :menu-props="{contentClass:'bit-multiple-select-com-menu',offsetY:true}"
                        hide-details="auto" 
                        @input="changegyqk(index)"
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1&&!gyqkCanEdit(ql)"
                        noDefault  
                        prefix="共有情况"
                        v-model="ql.gyqk"
                        :items="tempSelectList.gyqk"
                        itemValue="dicvalue"
                        itemText="dickey" 
                        :rules="(canEdit(ql)||gyqkCanEdit(ql))?formRules.NOEmpty:[]" ></v-select>
                    </div>
                    <bit-select v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1&&!gyqkCanEdit(ql)" noDefault :required="canEdit(ql)||gyqkCanEdit(ql)" auto-grow label="共有情况" v-model="ql.gyqk" :items="tempSelectList.gyqk" itemValue="dicvalue" itemText="dickey" :rules="(canEdit(ql)||gyqkCanEdit(ql))?formRules.NOEmpty:[]" data-cy="qf_gyqk"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ql.gyqk == '按份共有'">
                    <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1&&!gyqkCanEdit(ql)" :required="canEdit(ql)||gyqkCanEdit(ql)" auto-grow label="共有份额" v-model="ql.gyfe" suffix="%" :rules="(canEdit(ql)||gyqkCanEdit(ql))?formRules.gyfeRules:[]"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="将登所有权证号" v-model="ql.djywzmzshm"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
                  </v-col>

                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1 && ywdy.hddy.sjywmc.indexOf('更内容') != -1">
                      <bit-date :disabled="!canEdit(ql,'qlqsrq')" :today="false" auto-grow date label="土地使用起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" :max="ql.qljsrq"></bit-date>
                    </template>
                    <template v-else>
                      <bit-input disabled auto-grow date label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input>
                    </template>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1 && ywdy.hddy.sjywmc.indexOf('更内容') != -1">
                      <bit-date :disabled="!canEdit(ql,'qljsrq')" :today="false" auto-grow date label="土地使用结束日期" placeholder="请选择日期" v-model="ql.qljsrq" :min="ql.qlqsrq"></bit-date>
                    </template>
                    <template v-else>
                      <bit-input disabled auto-grow date label="土地使用结束日期" v-model="ql.qljsrq"></bit-input>
                    </template>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount<2">
                    <template v-if="+data.hd.ywxlxh==18297">
                      <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                        <bit-input-2 disabled uppercase auto-grow label="实付金额" v-model="ql.cjjg" suffix="万元"></bit-input-2>
                      </template>
                      <template v-else>
                        <bit-input disabled uppercase auto-grow label="实付金额" v-model="ql.cjjg" suffix="元"></bit-input>
                      </template>

                    </template>
                    <template v-else>
                      <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                        <bit-input-2 disabled uppercase auto-grow label="成交价格" v-model="ql.cjjg" suffix="万元"></bit-input-2>
                      </template>
                      <template v-else>
                        <bit-input disabled uppercase auto-grow label="成交价格" v-model="ql.cjjg" suffix="元"></bit-input>
                      </template>

                    </template>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
                    <bit-input disabled auto-grow date label="坐落" v-model="ql.zl"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
      </template>

      <!-- 抵押权 -->
      <!-- 首次抵押时，显示分组名称为：抵押权；二次抵押时，显示分组名称为：新抵押权。 -->
      <template v-if="ywdy.hddy.hdczqllb=='抵押权'">
      
        <template v-if="data.jd_ql.dyq.length == 0">
          
          <div class="modules-content"></div>
        </template>
        <template v-if="data.jd_ql.dyq.length > 0">
        
          <!-- <div class="modules-content" v-for="(ql, index) in data.jd_ql.dyq" :key="'index_jd_ql_dyq' + index"> -->
          <div class="modules-content" v-for="(ql, index) in $bit.objArrayUniqueFn(data.jd_ql.dyq,['grqch','zjhm','dklb','zl'],(versionType.indexOf( '铜陵' ) != -1||versionType.indexOf( '邢台' ) != -1||versionType.indexOf( '济源' ) != -1))" :key="'index_jd_ql_dyq' + index">
            <v-card outlined>
              <div class="del-btn-div" v-if="canEdit()&&(isStaff=='是'||isAgent=='是')&&versionType.indexOf( '铜陵' ) == -1">
                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn(ql)">
                  <v-icon size="36">mdi-minus-circle</v-icon>
                </v-btn>
              </div>
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <template v-if="versionType.indexOf( '铜陵' ) == -1">
                    <template v-if="isStaff=='是'">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.sjywmc.indexOf('抵(抵押)')!=-1">
                        <bit-select :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" noDefault auto-grow label="贷款类别" v-model="ql.dklb" :items="[{ text: '商业贷款', value: '商业贷款' }, { text: '公积金贷款', value: '公积金贷款' }]" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-select>
                      </v-col>
                    </template>
                    <template v-else>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ywdy.hddy.sjywmc.indexOf('抵(抵押)')!=-1">
                        <bit-select disabled auto-grow noDefault label="贷款类别" v-model="ql.dklb" :items="[{ text: '商业贷款', value: '商业贷款' }, { text: '公积金贷款', value: '公积金贷款' }]"></bit-select>
                      </v-col>
                    </template>
                    <!-- 纯抵押 8.20 mdx -->
                    <template v-if="ywdy.hddy.sjywmc=='存量房抵押'||ywdy.hddy.sjywmc=='存量房最高额抵押'">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow noDefault label="贷款类别" v-model="ql.dklb" :items="[{ text: '商业贷款', value: '商业贷款' }, { text: '公积金贷款', value: '公积金贷款' },{text:'组合贷款',value:'组合贷款'},{text:'其它',value:'其它'}]" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-select>
                      </v-col>
                    </template>
                    <!-- 权利必须关联到人 不显示2020-11-29 -->
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" :style="{'display':isStaff=='是'?'initial':'none'}">
                      <bit-select :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="全称" v-model="ql.zjhm" @change="qlrChange($event, 'dyq', ql)" :items="dyqrOpts" itemValue="zjhm" itemText="grqch" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-select>
                    </v-col>
                  </template>
                  <template v-if="versionType.indexOf('延安')!=-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)&&!ql.qlqx" :today="false" auto-grow date label="债务履行起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="canEdit(ql)&&!ql.qlqx?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)&&!ql.qlqx" :today="false" auto-grow date label="债务履行终止日期" placeholder="请选择日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="canEdit(ql)&&!ql.qlqx?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)&&(!ql.qlqsrq||!ql.qljsrq)" auto-grow label="贷款期限" v-model="ql.qlqx" suffix="个月" :rules="canEdit(ql)&&(!ql.qlqsrq||!ql.qljsrq)?formRules.intRules:[]"></bit-input>
                    </v-col>
                  </template>
                  <template v-else>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" :today="false" auto-grow date label="债务履行起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" :today="false" auto-grow date label="债务履行终止日期" placeholder="请选择日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                  </template>

                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<!-- 20230421 盐城抵押物价值改为非必填 -->
										<template v-if="versionType.indexOf('盐城')!=-1||versionType.indexOf('济源')!=-1">
											<template v-if="isStaff==='是'&&$bitconfig.showWY()">
												<bit-input-2 :disabled="!canEdit(ql)&&+ql.sfyx!=1" uppercase auto-grow :label="'抵押物价值'" v-model="ql.pgjg" suffix="万元"></bit-input-2>
											</template>
											<template v-else>
												<bit-input :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" uppercase auto-grow :label="'抵押物价值'" v-model="ql.pgjg" suffix="元"></bit-input>
											</template>
										</template>
										<template v-else>
											<template v-if="isStaff==='是'&&$bitconfig.showWY()">
												<bit-input-2 :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" uppercase auto-grow :label="'抵押物价值'" v-model="ql.pgjg" suffix="万元" :rules="canEdit(ql)?formRules.moneyRules:[]"></bit-input-2>
											</template>
											<template v-else>
												<bit-input  :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" uppercase auto-grow :label="'抵押物价值'" v-model="ql.pgjg" suffix="元" :rules="canEdit(ql)?formRules.moneyRules:[]"></bit-input>
											</template>
										</template>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                      <bit-input-2 :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" uppercase auto-grow label="被担保债权数额" placeholder="请输入金额" v-model="ql.cjjg" suffix="万元" :rules="canEdit(ql)?formRules.moneyRules:[]"></bit-input-2>
                    </template>
                    <template v-else>
                      <bit-input  :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" uppercase auto-grow label="被担保债权数额" placeholder="请输入金额" v-model="ql.cjjg" suffix="元" :rules="canEdit(ql)?formRules.moneyRules:[]"></bit-input>
                    </template>

                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showJZDYCCZR()">
                    <bit-select :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)" :noDefault="+data.ywxh!=17984" auto-grow label="是否禁止抵押财产转让" v-model="ql.sfjzdycczr" :items="[{dickey:'是',dicvalue:'是'},{dickey:'否',dicvalue:'否'}]" itemValue="dickey" itemText="dickey" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input v-if="versionType.indexOf('铜陵')>=0"  :disabled="!tl_gr?!hthEdit(ql,'dyhth'):!tl_gr" :required="canEdit(ql)" :rules="canEdit(ql)?formRules.NOEmpty:[]" auto-grow label="抵押合同号" v-model="data.hd.dyhth"></bit-input>
                    <bit-input v-else  :disabled="!tl_gr?!hthEdit(ql):!tl_gr"   auto-grow label="抵押合同号" v-model="data.hd.dyhth"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input v-if="versionType.indexOf('铜陵')>=0" :disabled="!tl_gr?!hthEdit(ql,'dyhth'):!tl_gr" :required="canEdit(ql)" :rules="canEdit(ql)?formRules.NOEmpty:[]" auto-grow label="借款合同号" v-model="data.hd.jkhth"></bit-input>
                    <bit-input v-else :disabled="!tl_gr?!hthEdit(ql):!tl_gr"   auto-grow label="借款合同号" v-model="data.hd.jkhth"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!tl_gr?(!canEdit(ql)&&+ql.sfyx!=1):!tl_gr" :required="canEdit(ql)&&wqqkRequiredFn()" auto-grow label="担保范围" :rules="(canEdit(ql)&&wqqkRequiredFn())?formRules.maxLength(500):formRules.nullableAndMaxLength(500)" v-model="ql.wqqk"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1&&versionType.indexOf( '铜陵' ) == -1">
                    <bit-input disabled auto-grow date label="坐落" v-model="ql.zl"></bit-input>
                  </v-col>
                  <template v-if="ywdy.hddy.sjywmc == '期房买卖抵(抵押)'&&versionType.indexOf('延安')!=-1">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!canEdit()"  label="附记" v-model="data.yd_ql.dyq[0].sm" ></bit-input>
                          </v-col>
                        </template>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
      </template>

      <!-- 用益权 -->
      <template v-if="ywdy.hddy.hdczqllb=='用益权'">
        <template v-if="data.jd_ql.yyq.length == 0">
          <div class="modules-content"></div>
        </template>
        <template v-if="data.jd_ql.yyq.length > 0">
          <div class="modules-content" v-for="(ql, index) in data.jd_ql.yyq" :key="'index_jd_ql_yyq' + index">
            <v-card outlined>
              <div class="del-btn-div" v-if="canEdit()">
                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn(ql)">
                  <v-icon size="36">mdi-minus-circle</v-icon>
                </v-btn>
              </div>
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="权证号" v-model="data.yd_ql.yyq[0].djywzmzshm"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="全称" v-model="ql.zjhm" @change="qlrChange($event, 'yyq', ql)" :items="yyqrOpts" itemValue="zjhm" itemText="grqch" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date disabled :required="canEdit(ql)" auto-grow date label="合同生效日期" placeholder="请选择日期" v-model="data.yd_ql.yyq[0].htsxrq" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date disabled :required="canEdit(ql)" auto-grow date label="出租起始日期" placeholder="请选择日期" v-model="data.yd_ql.yyq[0].qlqsrq" :today="false" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date disabled :required="canEdit(ql)" auto-grow date label="出租结束日期" placeholder="请选择日期" v-model="data.yd_ql.yyq[0].qljsrq" :today="false" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <template v-if="isStaff==='是'&&$bitconfig.showWY()">
                      <bit-input-2 disabled uppercase auto-grow label="出租价格" v-model="ql.cjjg" suffix="万元" :rules="formRules.moneyRules"></bit-input-2>
                    </template>
                    <template v-else>
                      <bit-input disabled uppercase auto-grow label="出租价格" v-model="ql.cjjg" suffix="元" :rules="formRules.moneyRules"></bit-input>
                    </template>

                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
                    <bit-input disabled auto-grow date label="坐落" v-model="ql.zl"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
      </template>

      <!-- 限制权 -->
      <template v-if="ywdy.hddy.hdczqllb=='限制权'">
        <template v-if="data.jd_ql.xzq.length == 0">
          <div class="modules-content"></div>
        </template>
        <template v-if="versionType.indexOf('北海')>=0&&ywdy.hddy.sjywmc == '期房限制备案新建'">
          <div class="modules-content" v-for="(ql, index) in data.jd_gr" :key="'index_jd_ql_xzq' + index">
            <!-- 限制权利信息只显示一个 将填写的权利信息 复制到所有信息上面去 -->
            <v-card outlined v-if="ql.qllb == '限制权'&&index==0">
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="限制文号" v-model="ql.xzqql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.xzqql.qlqsrq" ></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.qljsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.xzqql.qljsrq"  ></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" :rules="(canEdit(ql))?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
        <template v-else-if="versionType.indexOf('北海')>=0&&ywdy.hddy.sjywmc == '现房限制新建'">
          <div class="modules-content" v-for="(ql, index) in data.jd_gr" :key="'index_jd_ql_xzq' + index">
          <v-card outlined v-if="ql.qllb == '限制权'&&index==0">
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="限制文号" v-model="ql.xzqql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.xzqql.qlqsrq" ></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.qljsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.xzqql.qljsrq"  ></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  
                      <bit-date  :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq"></bit-date>
                    </v-col>
                </v-row>
              </v-card-text>
          </v-card>
        </div>
        </template>
        <template v-else-if="versionType.indexOf('北海')<0&&ywdy.hddy.sjywmc == '现房限制新建'">
          <div class="modules-content" v-for="(ql, index) in data.jd_gr" :key="'index_jd_ql_xzq' + index">
            <!-- 限制权利信息只显示一个 将填写的权利信息 复制到所有信息上面去 -->
            <v-card outlined v-if="ql.qllb == '限制权'&&index==0">
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input v-if="versionType.indexOf('盐城')>=0" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  auto-grow label="限制文号" v-model="ql.xzqql.jyywzmzshm" ></bit-input>
                      <bit-input v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="限制文号" v-model="ql.xzqql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.xzqql.qlqsrq" ></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.qljsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.xzqql.qljsrq"  ></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" :rules="(canEdit(ql))?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
        <template v-else-if="data.jd_ql.xzq.length > 0">
          <div class="modules-content" v-for="(ql, index) in $bit.objArrayUniqueFn(data.jd_ql.xzq,['grqch','zjhm'])" :key="'index_jd_ql_xzq' + index">
            <v-card outlined v-if="ql.grlb!=='解除限制方'&&ql.js!=='解除限制方'">
              <!-- <div class="del-btn-div" v-if="canEdit()">
								<v-btn title="移除" class="del-btn" depressed text color="error" @click="delQlFn(ql)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
							</div> -->
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="全称" v-model="ql.zjhm" @change="qlrChange($event, 'xzq', ql)" :items="xzqrOpts" itemValue="zjhm" itemText="grqch" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-select>
                  </v-col>
									<template v-if="versionType.indexOf('宝鸡')!=-1">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										  <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="限制文案号" v-model="ql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										  <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" :today="false" auto-grow date label="权利起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
										</v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										  <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)&&data.hd.ywxlxh=='18345'" :today="false" auto-grow date label="权利结束日期" placeholder="请选择日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="(canEdit(ql)&&data.hd.ywxlxh=='18345')?formRules.NOEmpty:[]"></bit-date>
										</v-col>
									</template>
                  <template v-else-if="versionType.indexOf('邢台')!=-1||versionType.indexOf('济源')!=-1">
                    <template v-if="data.hd.ywxlxh=='18352'||data.hd.ywxlxh=='18366'">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="限制文案号" v-model="ql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                      </v-col>
                    </template>
                    <template v-if="data.hd.ywxlxh=='18345'||data.hd.ywxlxh=='18359'">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="查封裁定文号" v-model="ql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="协助执行文号" v-model="ql.djywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                      </v-col>
                    </template>

                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" :today="false" auto-grow date label="权利起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" :max="ql.qljsrq" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)&&data.hd.ywxlxh=='18345'" :today="false" auto-grow date label="权利结束日期" placeholder="请选择日期" v-model="ql.qljsrq" :min="ql.qlqsrq" :rules="(canEdit(ql)&&data.hd.ywxlxh=='18345')?formRules.NOEmpty:[]"></bit-date>
                    </v-col>

                  </template>
                  <template v-else-if="versionType.indexOf('北海')!=-1">
                    
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input v-if="ywdy.hddy.sjywmc !='期房限制备案变更'" :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="限制文号" v-model="ql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                      <bit-input v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" auto-grow label="延期限制文号" v-model="ql.jyywzmzshm" :rules="canEdit(ql)?formRules.NOEmpty:[]"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input v-if="ywdy.hddy.sjywmc =='期房限制备案变更'" disabled :required="canEdit(ql)" auto-grow label="限制文号" v-model="data.hd.scxzwh" ></bit-input>
                     
                    </v-col>
                    <v-col v-if="ywdy.hddy.sjywmc != '期房限制备案注销'&&ywdy.hddy.sjywmc !='现房限制注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" :today="false" auto-grow date label="限制起始日期" placeholder="请选择日期" v-model="ql.qlqsrq" :rules="formRules.NOEmpty"></bit-date>
                    </v-col>
                    <v-col v-if="ywdy.hddy.sjywmc != '期房限制备案注销'&&ywdy.hddy.sjywmc !='现房限制注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.qljsrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql)&&+ql.sfyx!=1" :required="canEdit(ql)" :today="false" auto-grow date label="限制终止日期" placeholder="请选择日期" v-model="ql.qljsrq"  :rules="formRules.NOEmpty"></bit-date>
                    </v-col>
                    <v-col v-if="ywdy.hddy.sjywmc != '期房限制备案注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date v-if="ywdy.hddy.sjywmc =='现房限制注销'" :disabled="!canEdit(ql,'xzxjfwrq')&&+ql.sfyx!=1"  :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" ></bit-date>
                      <bit-date v-else-if="data.hd.ywxlxh=='802062'||data.hd.ywxlxh=='802068'" :disabled="!canEdit(ql)&&+ql.sfyx!=1"  :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" ></bit-date>
                      <bit-date v-else :disabled="!canEdit(ql,'xzxjfwrq')&&+ql.sfyx!=1" :required="canEdit(ql,'xzxjfwrq')" :today="false" auto-grow date label="发文日期" placeholder="请选择日期" v-model="data.hd.xzxjfwrq" :rules="(canEdit(ql,'xzxjfwrq'))?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                 
                    <v-col v-if="ywdy.hddy.sjywmc == '期房限制备案注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!canEdit(ql,'zxjflwzh')&&+ql.sfyx!=1"  :today="canEdit(ql)" date :required="canEdit(ql,'zxjflwzh')" auto-grow label="发文日期" v-model="data.hd.xzxjfwrq" :rules="canEdit(ql,'zxjflwzh')?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                    <v-col v-if="ywdy.hddy.sjywmc == '期房限制备案注销'||ywdy.hddy.sjywmc =='现房限制注销'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit(ql,'zxjflwzh')&&+ql.sfyx!=1" :required="canEdit(ql,'zxjflwzh')" auto-grow label="限制注销文号" v-model="data.hd.zxjflwzh" :rules="canEdit(ql,'zxjflwzh')?formRules.NOEmpty:[]"></bit-input>
                    </v-col>
                     <v-col v-if="ywdy.hddy.sjywmc == '期房限制备案变更'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date disabled  :today="false" date :required="canEdit(ql,'zxjflwzh')"  auto-grow label="首次限制时间" v-model="data.hd.scxzxjfwrq" :rules="canEdit(ql,'zxjflwzh')?formRules.NOEmpty:[]"></bit-date>
                    </v-col>
                    
                  </template>
                  <template v-else>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-date :disabled="!canEdit(ql)&&+ql.sfyx!=1" :today="canEdit(ql)" auto-grow date label="权利起始日期" placeholder="请选择日期" v-model="ql.qlqsrq"></bit-date>
                    </v-col>
                  </template>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
										<bit-input
											disabled 
											auto-grow 
											date 
											label="坐落" 
											v-model="ql.zl"
										></bit-input>
									</v-col> -->
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
      </template>

    </v-form>
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  name: 'jd_ql2',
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
  components: {},
  data() {
    return {
      formRules,
      versionType: window.baseConfig.versionType,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      syqrOpts: [],
      dyqrOpts: [],
      yyqrOpts: [],
      xzqrOpts: [],
      zjrModel: false,
      editZdArr: [],
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
      //铜陵-个人成为抵押权人 可以修改抵押权
      tl_gr:false
    };
  },
  created() {
    if(this.versionType.indexOf('铜陵')!=-1&&this.grInfo.dqdwlb=='有房家庭'){
      let dyqList=[]
      this.data.jd_ql.dyq.forEach(v=>{
        dyqList.push(v.zjhm)
      })
      if(dyqList.indexOf(this.grInfo.zjhm)!=-1){
        this.tl_gr=true
      }
    }
  },
  watch: {
    data: {
      deep: true,
      handler(nVal, oVal) {
        this.data = nVal;
        this.zjrModel = nVal.hd.zjrModel;
      }
    },
    'data.jd_gr': {
      deep: true,
      handler(nVal, oVal) {
        if (this.ywdy.hddy.llywmc.indexOf('注销') == -1) {
          if (this.ywdy.hddy.hdczqllb == '所有权') {
            this.data.jd_ql.syq.forEach(val => {
              val.cjjg = this.data.yd_ql.syq[0].cjjg;
            })
            this.syqrOptsFn();
            this.data.jd_ql.syq.forEach(ql => {
              let yx = false;
              this.data.jd_gr.forEach(gr => {
                if (gr.qllb == '所有权' && gr.grlb == '受让方' && gr.zjhm == ql.zjhm && gr.grqch == ql.grqch) {
                  yx = true;
                }
              });
              if (!yx) {
                ql.sfyx = '0';
                if (this.data.jd_ql.syq.length == 1) {
                  this.addQlFn()
                }
                this.data.jd_ql.syq.splice(this.data.jd_ql.syq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.syq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
              }
            });
          }
          if (this.ywdy.hddy.hdczqllb == '抵押权') {
            this.dyqrOptsFn();
            console.log(88855577, this.dyqrOpts)
            this.data.jd_ql.dyq = [];
            let todayStr = this.$bit.returnTodayFn().dateStr;
            this.dyqrOpts.forEach(val => {
              if (val.grqch.indexOf('公积金管理中心') != -1 || (val.dwlb && val.dwlb.indexOf('公积金') != -1)) {
                this.$bit.addJDQLFn(this.data, this.ywdy.hddy, val, { dklb: '公积金贷款', qlqsrq: todayStr, qljsrq: todayStr });
              } else {
                this.$bit.addJDQLFn(this.data, this.ywdy.hddy, val, { dklb: '商业贷款', qlqsrq: todayStr, qljsrq: todayStr });
              }
            })
            this.$forceUpdate()
            // this.data.jd_ql.dyq.forEach(ql=>{
            // 	let yx = false;
            // 	this.data.jd_gr.forEach(gr=>{
            // 		if(gr.qllb=='抵押权'&&gr.grlb=='抵押权人'&&gr.zjhm==ql.zjhm||(gr.grqch.indexOf('公积金')!=-1&&ql.grqch.indexOf('公积金')!=-1)){
            // 			yx = true;
            // 		}
            // 	});
            // 	if(!yx){
            // 		ql.sfyx = '0';
            // 		if(this.data.jd_ql.dyq.length==1){
            // 			this.addQlFn()
            // 		}
            // 		this.data.jd_ql.dyq.splice(this.data.jd_ql.dyq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.dyq.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
            // 	}
            // });
          }
          if (this.ywdy.hddy.hdczqllb == '用益权') {
            this.data.jd_ql.yyq.forEach(val => {
              val.cjjg = this.data.yd_ql.yyq[0].cjjg;
            })
            this.yyqrOptsFn();
            this.data.jd_ql.yyq.forEach(ql => {
              let yx = false;
              this.data.jd_gr.forEach(gr => {
                if (gr.qllb == '用益权' && gr.grlb == '承租方' && gr.zjhm == ql.zjhm) {
                  yx = true;
                }
              });
              if (!yx) {
                ql.sfyx = '0';
                if (this.data.jd_ql.yyq.length == 1) {
                  this.addQlFn()
                }
                this.data.jd_ql.yyq.splice(this.data.jd_ql.yyq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.yyq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
              }
            });
          }
          if (this.ywdy.hddy.hdczqllb == '限制权') {
            this.xzqrOptsFn();
            if(this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc == '期房限制备案新建'){
              this.data.jd_gr.forEach(item=>{
                if(item.xzqql==undefined||item.xzqql==null){
                  if( this.data.jd_ql.xzq.length==0){
                    item.xzqql = {}
                  }else{
                    item.xzqql = {
                      jyywzmzshm : this.data.jd_ql.xzq[0].jyywzmzshm,
                      qlqsrq :this.data.jd_ql.xzq[0].qlqsrq,
                      qljsrq :this.data.jd_ql.xzq[0].qljsrq
                    }
                  }
                }
              })
              return false
            }
            if(this.ywdy.hddy.sjywmc == '现房限制新建'){
              this.data.jd_gr.forEach(item=>{
                if(item.xzqql==undefined||item.xzqql==null){
                  if( this.data.jd_ql.xzq.length==0){
                    item.xzqql = {}
                  }else{
                    item.xzqql = {
                      jyywzmzshm : this.data.jd_ql.xzq[0].jyywzmzshm,
                      qlqsrq :this.data.jd_ql.xzq[0].qlqsrq,
                      qljsrq :this.data.jd_ql.xzq[0].qljsrq
                    }
                  }
                }
              })
              return false
            }
            this.data.jd_ql.xzq.forEach(ql => {
              let yx = false;
              this.data.jd_gr.forEach(gr => {
                if ((gr.grlb == '解除限制方' || gr.grlb == '限制方' || gr.js == '解除限制方' || gr.js == '限制方') && gr.zjhm == ql.zjhm) {
                  yx = true;
                }
              });
              if (!yx) {
                ql.sfyx = '0';
                if (this.data.jd_ql.xzq.length == 1) {
                  this.addQlFn()
                }
                this.data.jd_ql.xzq.splice(this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
              }
            });
          }
        }
      }
    },
    'data.yd_ql.syq': {
      deep: true,
      handler(nVal, oVal) {
        if (this.data.jd_ql.syq && this.data.jd_ql.syq.length > 0) {
          this.data.jd_ql.syq.forEach(val => {
            val.cjjg = nVal[0].cjjg;
          })
        }
      }
    }
  },
  mounted() {
    this.syqrOptsFn();
    this.dyqrOptsFn();
    this.yyqrOptsFn();
    this.xzqrOptsFn();
    if (this.ywdy.hddy.hdczqllb == '用益权') {
        this.data.jd_ql.yyq.forEach(val => {
          val.cjjg = this.data.yd_ql.yyq[0].cjjg;
        })
        this.yyqrOptsFn();
        this.data.jd_ql.yyq.forEach(ql => {
          let yx = false;
          this.data.jd_gr.forEach(gr => {
            if (gr.qllb == '用益权' && gr.grlb == '承租方' && gr.zjhm == ql.zjhm) {
              yx = true;
            }
          });
          if (!yx) {
            ql.sfyx = '0';
            if (this.data.jd_ql.yyq.length == 1) {
              this.addQlFn()
            }
            this.data.jd_ql.yyq.splice(this.data.jd_ql.yyq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.yyq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          }
        });
      }
  },
  methods: {
    reset() {
      this.$refs.form_jd_ql2.reset();
    },
    validate() {
      return this.$refs.form_jd_ql2.validate();
    },
    forceUpdate() {
      this.$forceUpdate();
    },
    //返回syqrOpts
    syqrOptsFn() {
      if (this.ywdy.hddy.hdczqllb == '所有权') {
        this.syqrOpts = [];
        this.syqrOpts = this.data.jd_gr.filter(item => {
          if (item.qllb == '所有权' && item.grlb == '受让方' && item.zjhm) {
            return item;
          }
        });
      }
    },
    //返回dyqrOpts
    dyqrOptsFn() {
      if (this.ywdy.hddy.hdczqllb == '抵押权') {
        this.dyqrOpts = this.data.jd_gr.filter(item => {
          if (item.qllb == '抵押权' && item.grlb == '抵押权人' && item.zjhm) {
            return item;
          }
        });
      }
    },
    //返回yyqrOpts
    yyqrOptsFn() {
      if (this.ywdy.hddy.hdczqllb == '用益权') {
        this.yyqrOpts = this.data.jd_gr.filter(item => {
          if (item.qllb == '用益权' && item.grlb == '承租方' && item.zjhm) {
            return item;
          }
        });
      }
    },
    //返回xzqrOpts
    xzqrOptsFn() {
      if (this.ywdy.hddy.hdczqllb == '限制权') {
        this.xzqrOpts = this.data.jd_gr.filter(item => {
          if (item.qllb == '限制权' && item.grlb == '限制方' && item.zjhm) {
            return item;
          }
        });
      }
    },
    //权利人更改
    qlrChange(e, type, ql) {
      if (type == 'syq') {
        this.syqrOpts.forEach(val => {
          if (val.zjhm == e) {
            ql.grqch = val.grqch;
            ql.zjhm = val.zjhm;
            ql.zjlb = val.zjlb;
            ql.lxdh = val.lxdh;
            ql.grxh = val.grxh ? val.grxh : '';
          }
        });
      } else if (type == 'dyq') {
        this.dyqrOpts.forEach(val => {
          if (val.zjhm == e) {
            ql.grqch = val.grqch;
            ql.zjhm = val.zjhm;
            ql.zjlb = val.zjlb;
            ql.lxdh = val.lxdh;
            ql.grxh = val.grxh ? val.grxh : '';
          }
        });
      } else if (type == 'yyq') {
        this.yyqrOpts.forEach(val => {
          if (val.zjhm == e) {
            ql.grqch = val.grqch;
            ql.zjhm = val.zjhm;
            ql.zjlb = val.zjlb;
            ql.lxdh = val.lxdh;
            ql.grxh = val.grxh ? val.grxh : '';
          }
        });
      } else if (type == 'xzq') {
        this.xzqrOpts.forEach(val => {
          if (val.zjhm == e) {
            ql.grqch = val.grqch;
            ql.zjhm = val.zjhm;
            ql.zjlb = val.zjlb;
            ql.lxdh = val.lxdh;
            ql.grxh = val.grxh ? val.grxh : '';
          }
        });
      }
    },
    //添加权利
    addQlFn() {
      this.data = this.$bit.addJDQLFn(this.data, this.ywdy.hddy, {});
    },
    //删除权利
    async delQlFn(ql) {
      await this.$loading.show();
      let qlLen = 0;
      if (this.ywdy.hddy.hdczqllb == '所有权') {
        if (this.data.jd_ql.syq.length > 1) {
          ql.sfyx = '0';
          this.data.jd_ql.syq.splice(this.data.jd_ql.syq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.syq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          await this.$loading.hide();
          await this.$message.warning('至少有一条权利!');
        }
      } else if (this.ywdy.hddy.hdczqllb == '抵押权') {
        if (this.data.jd_ql.dyq.length > 1) {
          ql.sfyx = '0';
          this.data.jd_ql.dyq.splice(this.data.jd_ql.dyq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.dyq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          await this.$loading.hide();
          await this.$message.warning('至少有一条权利!');
        }
      } else if (this.ywdy.hddy.hdczqllb == '用益权') {
        if (this.data.jd_ql.yyq.length > 1) {
          ql.sfyx = '0';
          this.data.jd_ql.yyq.splice(this.data.jd_ql.yyq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.yyq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          await this.$loading.hide();
          await this.$message.warning('至少有一条权利!');
        }
      } else if (this.ywdy.hddy.hdczqllb == '限制权') {
        if (this.data.jd_ql.xzq.length > 1) {
          ql.sfyx = '0';
          this.data.jd_ql.xzq.splice(this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0'), this.data.jd_ql.xzq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
          await this.$loading.hide();
        } else {
          await this.$loading.hide();
          await this.$message.warning('至少有一条权利!');
        }
      }
    },
    //没有将登修改人的

    canEdit(ql, zd) {
      if (this.ywdy.hddy.sjywmc.indexOf('补证换证') != -1) {
        return false
      }
      //添加北海是否能编辑判断 产生资金监管子账号后不可编辑数据
      if (this.versionType.indexOf('北海') >= 0 && this.data && this.data.zjjg && this.data.zjjg.jgzhmc && this.data.hd.sjywmc == '存量房转移（买卖）') {
        return false
      }
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      }
      if (this.forceNoChange) {
        return false
      }
      if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          if (this.ywdy.hddy.hdczqllb == '抵押权') {
            return true;
          } else if (this.ywdy.hddy.hdczqllb == '限制权' && zd == 'qljsrq') {
            return true;
          } else if(this.ywdy.hddy.hdczqllb == '限制权' && (zd == 'xzxjfwrq'||zd=='zxjflwzh')){
            return true;
          }
           else {
            return false;
          }
        } else {
          return false;
        }

      } else if (this.ywdy.hddy.sjywmc.indexOf('更内容') != -1) {
        if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.confirm.jd_hasty != '是' && this.confirm.yd_hasty != '是') {
          if (zd && this.editZdArr.indexOf(zd) != -1) {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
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
          } else if (ql && this.ywdy.hddy.hdczqllb == '抵押权' && this.confirm.isJD == '是') {
            return (this.$bit.canEditJDFn(this.data, this.confirm) && this.isLoginQlFn(ql));
          } else {
            return false;
          }
        } else {
          if (ql) {
            if (this.ywdy.hddy.hdczqllb == '抵押权' || this.zjrModel) {
              return this.$bit.canEditJDFn(this.data, this.confirm);
            } else {
              return (this.$bit.canEditJDFn(this.data, this.confirm) && this.isLoginQlFn(ql));
            }
          } else {
            return this.$bit.canEditJDFn(this.data, this.confirm);
          }
        }
      }

    },
    //20210424 对于只有备案、没有预告、没有预抵的情况:请把共有情况放开，可以由经纪人录入
    //抵押合同 借款合同 注销时可修改
    hthEdit(ql,zd) {
      if(this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.confirm.isJD=='是'){
        if(this.versionType.indexOf('铜陵')>=0 && zd == 'dyhth'){
          return true
        }
      }
      if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
        if (this.ywdy.hddy.hdczqllb == '抵押权') {
          return this.$bit.canEditJDFn(this.data, this.confirm);
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    gyqkCanEdit(ql) {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.ywdy.hddy.sjywmc == '期房开发企业更内容' && this.ywdy.hddy.hdwzh == '首活动') {
        return true;
      } else if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1 || this.ywdy.hddy.hdbgdnr.indexOf('更内容') != -1) {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动') {
        if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
          if (this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是' && this.data.hd.sfjyba == '是' && this.data.hd.sfygdj != '是' && this.ywdy.hddy.sjywmc == '现房买卖' && this.confirm.jd_hasty != '是') {
            return true;
          } else {
            return false;
          }
        } else {
          if (this.confirm.isValidatecode && this.isLoginQlFn(ql)) {
            return true;
          } else {
            return false;
          }
        }
      } else {
        return false;
      }
    },
    //当前登录人是否是jd权利人
    isLoginQlFn(ql) {
      let returnBoolean = false;
      if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
        if (ql.grqch == this.grInfo.grqch && ql.zjhm == this.grInfo.zjhm) {
          returnBoolean = true;
        }
      } else {
        if (ql.grqch == this.grInfo.dwinfo.dwqch) {
          returnBoolean = true;
        }
      }
      return returnBoolean;
    },
    //物权情况必填
    //盐城 李木20220127-001 存量房买卖抵、期房买卖抵	、存量房抵押
    wqqkRequiredFn() {
      if (this.versionType.indexOf('盐城') != -1) {
        if (this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵') != -1 || this.ywdy.hddy.sjywmc.indexOf('期房买卖抵') != -1 || this.ywdy.hddy.sjywmc.indexOf('存量房抵押') != -1) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    changegyqk(index){
      let djdydm = []
      this.data.jd_ql.syq.forEach(item=>{
        if(djdydm.indexOf(item.djdydm)<0){
          djdydm.push(item.djdydm)
        }
      })
      if(djdydm.length<=1&&this.versionType.indexOf('北海')>=0&&(this.ywdy.hddy.sjywmc == '期房买卖'||this.ywdy.hddy.sjywmc == '现房买卖')){
        if(this.data.jd_ql.syq[0].gyqk == '单独所有'&&this.data.jd_ql.syq.length>1){
          this.$nextTick(()=>{
            this.data.jd_ql.syq[index].gyqk = null
            this.$message.error('房屋为单独所有,无法添加买方!')
            this.$forceUpdate()
            return false
          })
        }
        let gyqk = []
        this.data.jd_ql.syq.forEach(item=>{
          if(gyqk.indexOf(item.gyqk)<0&&item.gyqk!=undefined&&item.gyqk!=null){
            gyqk.push(item.gyqk)
          }
        })
        if(gyqk.length>1){
          this.$nextTick(()=>{
            this.data.jd_ql.syq[index].gyqk = null
            this.$message.error('买方共有情况需保持一致!')
            this.$forceUpdate()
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
