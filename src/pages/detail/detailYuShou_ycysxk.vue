<template>
  <div class="page-apply-yuShou" v-if="ifShow">
    <!-- 上一步、下一步 -->
    <div class="step-tools">
      <span class="tool" title="上一步" v-if="Step != 0" @click="stepBack">
        <v-icon>mdi-arrow-left</v-icon>
      </span>
      <span class="tool_none" title="上一步" v-else></span>
      <span class="tool" title="下一步" v-if="(Step != 15)&&(this.ywbh == '') || (Step != 15)&&(!htwh&&(this.ywbh != '')) || (Step != 16)&&(htwh&&(this.ywbh != ''))" @click="stepNext">
        <v-icon>mdi-arrow-right</v-icon>
      </span>
      <span class="tool_none" title="上一步" v-else></span>
    </div>
    <div class="step">
      <div>
        <v-tabs v-if="versionType.indexOf('北海')<0" v-model="Step" center-active left>
          <v-tabs-slider color="#F6844A"></v-tabs-slider>
          <v-tab :value="0">1.业务</v-tab>
          <v-tab :value="1">2.开发企业</v-tab>
          <v-tab :value="2">3.预售方案</v-tab>
          <v-tab :value="3">4.预售资金监管</v-tab>
		  <v-tab :value="4">5.价格备案情况</v-tab>
          <v-tab :value="5" v-if="this.ywbh != ''">6.附件上传</v-tab>
        </v-tabs>
      </div>
    </div>

    <div>
      <div class="pa-2" v-if="Step == 0">
        <v-form ref="form" lazy-validation>
          <!-- 活动 -->
          <template v-if="ywdy">
            <div class="modules-div">
              <v-card flat>
                <div class="modules-content" style="margin-top: 20px;">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                        </v-col>
                        <v-col v-if="ywData.jd_ql.syq[0].jyywzmzshm !='' " class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="预售许可证号" v-model="ywData.jd_ql.syq[0].jyywzmzshm"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </v-card>
            </div>
          </template>
        </v-form>
      </div>

      <div class="pa-2" v-if="Step == 1">
        <v-form ref="form" lazy-validation>
          <div class="modules-div">
            <v-card flat>
              <div class="modules-content">
                <div class="bit-title">
                  <bit-title title="企业信息"></bit-title>
                </div>
                <div style="margin-top: 20px;" v-for="(gr, index) in jdrDataz" :key="'index1_' + index">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业全称" v-model="gr.dwqch" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业统一信用代码" auto-grow v-model="gr.zjhm" disabled></bit-input>
                        </v-col>
                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="企业资质等级" v-model="gr.zzzjhm" :items="[{dickey:'暂定二级',dicvalue:'暂定二级'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col> -->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业资质证书号码" auto-grow v-model="gr.zzzjhm" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业资质等级" auto-grow v-model="gr.zzzjqc" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date label="资质有效开始日期" auto-grow v-model="gr.zzsx1rq" clearable :today="false" disabled></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-date label="资质有效结束日期" auto-grow v-model="gr.zzsx2rq" clearable :today="false" disabled></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业电话号码" auto-grow v-model="gr.lxdh" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业地址" auto-grow v-model="gr.dz" disabled></bit-input>
                        </v-col>

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业法人代表全称" v-model="fr.grqch" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业法人代表身份证号码" v-model="fr.zjhm" auto-grow disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业法人代表电话号码" v-model="fr.lxdh" auto-grow disabled></bit-input>
                        </v-col>

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业委托代理人全称" v-model="dlr.grqch" disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业委托代理人身份证号码" v-model="dlr.zjhm" auto-grow disabled></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="企业委托代理人电话号码" v-model="dlr.lxdh" auto-grow disabled></bit-input>
                        </v-col>

                        <v-col v-if="versionType.indexOf('北海')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="项目负责人全称" v-model="xmfzr.grqch" disabled></bit-input>
                        </v-col>
                        <v-col v-if="versionType.indexOf('北海')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="项目负责人身份证号码" v-model="xmfzr.zjhm" auto-grow disabled></bit-input>
                        </v-col>
                        <v-col v-if="versionType.indexOf('北海')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="项目负责人电话号码" v-model="xmfzr.lxdh" auto-grow disabled></bit-input>
                        </v-col>

                      </v-row>
                    </v-card-text>
                  </v-card>
                  <!-- </v-card> -->
                </div>
                <!-- </template> -->
              </div>
            </v-card>
          </div>
        </v-form>
      </div>


      <!-- 商品房（幢） -->
      <div class="pa-2" v-if="Step == 2">
        <v-form ref="form" lazy-validation>

          <div class="modules-div">
            <v-card flat>
              <div class="modules-content">
                <div v-if="versionType.indexOf('北海')<0">
                  <div class="bit-title">
                    <bit-title title="业务"></bit-title>
                  </div>
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务编号" v-model="ywbh" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
				<div class="bit-title">
				  <bit-title title="预售方案文件"></bit-title>
				</div>
				<v-card outlined>
				  <v-card-text class="pa-2 pb-3 pt-1">
				    <v-row class="pa-0 ma-0">
				      <div class="modules-content" style="margin-bottom: 0px;">
				      	<v-btn class="px-0 pr-3"  depressed text dark color="#FF9652" @click="goContractFn(1)"><span style="line-height: 20px;">{{ysfa}}</span></v-btn>
				        <v-btn class="px-0 pr-3"  depressed text dark color="#FF9652" @click="goContractFn(2)"><span style="line-height: 20px;">{{yfyjb}}</span></v-btn>
				      </div>
				    </v-row>
				  </v-card-text>
				</v-card>
                <div class="bit-title">
                  <bit-title title="项目"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">

                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                        <bit-input label="项目坐落" disabled required v-model="jsxmData.xmzl" clearable auto-grow></bit-input>
                      </v-col>

                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="项目名称" disabled required v-model="jsxmData.xmmc" clearable auto-grow></bit-input>
                      </v-col>

                    </v-row>
                  </v-card-text>
                </v-card>

                <div class="bit-title">
                  <bit-title title="项目-幢计划"></bit-title>
                </div>
                <div style="margin-top: 10px;" v-for="(zmx, index) in zhlist" :key="'indexBcmx_' + index">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <v-row class="pa-0 ma-0" >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢号" disabled v-model="zmx.lh" auto-grow clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input label="幢坐落" disabled v-model="zmx.zl" auto-grow clearable></bit-input>
                        </v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('盐城')!=-1">
						  <bit-input label="幢编码" disabled v-model="zmx.zhbm" auto-grow clearable></bit-input>
						</v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
				<div class="pa-2">
				  <ysxklpb :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :zhlist="zhlist"></ysxklpb>
				</div>
                <div v-if="versionType.indexOf('北海')<0" class="modules-content">
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <span style="color: forestgreen;">
                      <p>*本公司承诺：</p>
                      <p>1.住房为成品交付的，交付样板房装修标准及设备清单在售楼处和交付样板房处同步公示，同时在商品房买卖合同中约定和交付标准一致，如发生纠纷，由我公司按合同约定承担法律责任。</p>
                      <p>2.列入“交房即发证”范围的商品屋，在交房前，该商品房符合办理不动产转移登记条件，即我公司已履行完毕该商品房不动产转移登记应当由我公司履行的义务，买受人可在接收房屋的同时办理申请不动产登记。如我公司在具备不动产登记条件前交付房屋的，买受人可以拒绝接受。</p>
                      <p>我公司已认真阅读并理解，并且严格按上述承诺办事，如有违反承诺，自愿承担相应的法律、经济责任。</p>
                    </span>
                  </v-card-text>
                </div>
              </div>
            </v-card>
          </div>
        </v-form>
      </div>

      <!-- 13.资金监管情况 -->
      <div class="pa-2" v-show="Step == 3">
        <zjjg ref="zjjg" :ywbh="ywbh" :ywdy="ywdy" :ywZT="ywZT" :data="ywData" :dwinfoData="dwinfoData" :jgxybh="jsxmData.jgxybh"></zjjg>
	  </div>
    

	  <!-- 8.价格 -->
      <div class="pa-2" v-if="Step == 4">
        <v-form ref="form" lazy-validation>
          <template v-if="zhlist && zhlist.length > 0">
            <div class="modules-div" v-for="(item,i) in zhlist" :key="i">
              <v-card flat>
                <div class="bit-title">
                  <bit-title title="价格备案"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text  class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢号" disabled v-model="item.lh" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="幢坐落" disabled v-model="item.zl" auto-grow clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="是否实行价格备案" :disabled="!canEdit" v-model="item.sfsxjgba" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="价格备案文件号" :disabled="!canEdit" v-model="item.jgbawh" @change="jgbawhChangeFn($event,i,item.jgbawh)" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="价格备案批准部门" :disabled="!canEdit" v-model="item.jgpzbm" clearable auto-grow></bit-input>
                      </v-col>
                      <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="价格备案特别说明" :disabled="!canEdit" v-model="item.tbsm" clearable></bit-input></v-col> -->
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的住宅毛坯均价" :disabled="!canEdit" v-model="item.pzzzmpjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的住宅装修均价" :disabled="!canEdit" v-model="item.pzzzzxjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的商业均价" :disabled="!canEdit" v-model="item.pzsyjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的办公均价" :disabled="!canEdit" v-model="item.pzbgjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的自行车车库（储藏室）均价" :disabled="!canEdit" suffix="元/㎡" v-model="item.zxckccsjj" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的汽车车位均价" :disabled="!canEdit" v-model="item.pzcwjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="批准的其他均价" :disabled="!canEdit" v-model="item.pzqtjj" suffix="元/㎡" clearable></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-card>
              <v-card flat>
                <!-- <div class="bit-title"><bit-title title="不动产"></bit-title></div> -->
                <div class="modules-content" style="margin-top: 20px;">
                  <v-row class="pa-0 ma-0">
                    <v-expansion-panels popout>
                      <v-expansion-panel style="max-width: calc(100% - 5px);margin-top: 10px;">
                        <v-expansion-panel-header style="margin-left: -24px;">
                          <template v-slot:default="{ open }">
                            <v-row no-gutters>
                              <div class="bit-title">
                                <bit-title title="楼盘表(一房一价)"></bit-title>
                              </div>
                              <v-col v-if="open" dense float class="float-right"></v-col>
                            </v-row>
                          </template>
                        </v-expansion-panel-header>
                        <v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
                          <!-- 颜色表 -->
                          <div>
                            <div class="color-div" ref="colorDiv" v-if="canAppearImportBtn(1)">
                              <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload'>
                                    <v-btn style="height:0px;color:#888;" @click.stop="exportExcel(item.zxh)"><span>
                                        导出拟售单价表</span></v-btn>
                                  </div>
                                </v-row>
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload'>
                                    <label for='shuju'></label>
                                    <input type="file" id="shuju" @change="uploadFile1($event,listData)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />拟售单价表单上传
                                  </div>
                                </v-row>
                              </v-row>
                            </div>
                            <div class="color-div" ref="colorDiv" v-if="canAppearImportBtn(2)">
                              <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload' style="background: aliceblue;">
                                    <v-btn style="height:0px;color:#888;margin-left: -5px;" @click.stop="exportExcel_zdxj(item.zxh)"><span style="margin-bottom: 3px;">
                                        导出最低限价表</span></v-btn>
                                  </div>
                                </v-row>
                                <v-row align="center" justify="center" cols="4">
                                  <div class='a-upload' style="background: aliceblue;">
                                    <label for='shuju'></label>
                                    <input type="file" id="shuju" @change="uploadFile_zjxj($event,listData)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />最低限价表单上传
                                  </div>
                                </v-row>
                              </v-row>
                            </div>
                          </div>
                          <v-card outlined style="margin-top: 10px;">
                            <v-card-text class="pa-1 pb-3 pt-1">
                              <v-row class="pa-0 ma-0">
                                <lpb :multipleChoice="false" :zl="item.zl" :data="$bit.housesGroupFn(item.hlist)" :hddy="ywdy.hddy" ref="lpb" :allzdProp="allzdProp" :showZDArrProp="showZDArrProp"></lpb>
                              </v-row>
                            </v-card-text>
                          </v-card>
                        </v-expansion-panel-content>
                      </v-expansion-panel>
                    </v-expansion-panels>
                  </v-row>
                </div>
              </v-card>
            </div>
          </template>
        </v-form>
      </div>
	  
      <!-- 17.pdf预览 -->
      <div class="pa-2" v-if="Step == 5&&this.ywbh != '' ">
        <v-form ref="form" lazy-validation>
          <!-- 上传资料 拉取-->
          <div class="modules-div">
            <template v-if="zjlbData && zjlbData.length>0">
              <up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
            </template>
          </div>
        </v-form>
      </div>

      <template v-if="ButtonIsHide">
        <!-- 按钮 -->
        <div class="classbts" v-if="(zjlbLoadSt == 'success')&&!htwh">
          <div class="btn-div">
            <v-row justify="center">
              <v-col class="px-0" cols="10" sm="7" md="6" lg="4">
                <bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
                <div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
                  <v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>
		<v-dialog v-model="dialog_xiazai" max-width="290">
		  <v-card>
		    <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
		
		    <v-card-text>
		      <!-- {{allurl}} -->
		      <v-textarea solo name="input-7-4" label="Solo textarea" :value="allurl" id="form_tone"></v-textarea>
		      <!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
		    </v-card-text>
		
		    <v-card-actions>
		      <v-spacer></v-spacer>
		
		      <v-btn color="green darken-1" text @click="copy">
		        复制
		      </v-btn>
		
		      <v-btn color="green darken-1" text @click="dialog_xiazai = false">
		        取消
		      </v-btn>
		    </v-card-actions>
		  </v-card>
		</v-dialog>
      </template>
    </div>

  </div>
</template>
<script>
import Vue from 'vue'
import { formRules, NOEmpty, mjRulesCanNull } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import lpb from '@/components/modules/lpb.vue';
import zjjg from '@/components/yushou/zjjg.vue';
import ysxklpb from '@/components/yushou/ysxklpb.vue'
import scanSubmit from '../qzsign/scanSubmit'
import upLoad from '@/components/uploads/zjdata';
import axios from 'axios';
export default {
  watch: {
    Step: function () {
      console.log(this.Step)
    },
  },
  components: { lpb, upLoad, zjjg, ysxklpb },
  data() {
    return {
      nameExit,
      dialogm1: '',
      checkbox: false,
      dialogFWXX: false,
      itemsFWXX: {
        ywxl: "",
      },
      //楼盘表传值
      allzdProp: [{}],
      showZDArrProp: [],
      allurl: '',
      fileFirstName: '',
      dialog_xiazai: false,
      versionType: window.baseConfig.versionType,
      zh1Ix: null,
      bcysmj: 0,
      bcysts: 0,
	  ysfa:"预售方案",
	  yfyjb:"一房一价表",
      canEdit_zx: false,
      lh: "",
      htyl: null,
      dialog: false,
      zdxj_dialog: false,
      valid_piliang: true,
      Step: 0,
      grlbOpts: [],
      zxhItems: [],
      zl: null,
      zxh: '',
      ifShow: false,
      selectYwxl: null,
      qllxData: [],
      qlxzData: [],
      zhlist: [],
      qllxValue: "",
      qlxzValue: "",
      jdqlData: {
        "gyqk": "单独所有",
        "qlqsrq": null,
        "qljsrq": null,
        "qllx": "",
      },
      jdgrNum: 0,
      gyqkArr: ["单独所有"],
      jdrData: [],
      jdrDataz: [],
      //自销，代销判断
      jsxmData: {},
	  postIrl:{},
      gytdData: [{}],
      ysjbqkData: [{}],
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      dwinfoData: {},
      formRules,
      ywData: {},
      //校验规则
      validateRules: {
        NOEmpty,
        mjRulesCanNull,
      },
      showData: null,
      ywdy: null,
      ywxh: '',
      ywbh: '',
      ywZT: '',
      zjlbLoadSt: '',
      zjlbData: [],
      gyqkOpts: [{ text: '单独所有', value: '单独所有' }],
      htwh: null,
      isgetList: true,
      canEdit: false,
      canEdit_dw: false,
      ButtonIsHide: false,
      //楼盘表
      carouselModel: 0,
      danyuanIndex: [],
      danYuanHao: 0,
      listLpbData: [
        {
          c: [
            {
              "qsc": 0,
              "h": [
              ],
            },
          ],
          dy: "0"
        }
      ],
      allChoose: [],
      hasChoose: true,
      queryData: {},
      listData: {},
      choosedArr: [
        {
          hlist: []
        }
      ],
      choosedArrIndex: 0,
      grList: [],
      fr: {
        grlb: "法定代表人",
        lx: {}
      },
      dlr: {
        grlb: "法定代理人",
        lx: {}
      },
      xmfzr: {
        grlb: "项目负责人",
      },

      jdbData: [],
      pqData: [],
      isfuzhi: true
    };
  },
  async activated() {
    await this.init();
    if (JSON.parse(window.localStorage.getItem('tempSelectList'))) {
      this.qllxData = JSON.parse(window.localStorage.getItem('tempSelectList')).qllx;
      this.qlxzData = JSON.parse(window.localStorage.getItem('tempSelectList')).qlxz;
    }
  },
  async beforeRouteLeave(to, from, next) {
    this.bcysmj = 0;
    this.bcysts = 0;
    this.nsdj = null;
    this.zdxj = null;
    this.zxsp = null;
    this.zxdj = null;
    this.mpjj = null;
    if (to.path.indexOf('/ctt/ht') != -1 || to.path.indexOf('/pdf-view') != -1) {
      await this.$bit.session.setItem('apply', 'NoRefresh');
    } else {
      await this.$bit.session.removeItem('apply');
      if (this.$refs.form) {
        this.$refs.form.resetValidation();
      }
    }
    next();
  },
  methods: {
    //获取单位详细信息
    async getDwInfo(callback) {
      await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
        this.dwinfoData = res ? res : {};
      });
      if (callback) {
        callback();
      }
    },

	//预览合同
	async goContractFn(ht) {
		let pdfUrl="";
		if(ht==1 || ht==2){//预售方案或者拟售单价表
		    let yw_bh= this.ywData.ssywbh==null?this.ywbh:this.ywData.ssywbh;
			await this.$http.post('v1/business/queryPdfForWorkflow', { ywbh: yw_bh }).then(async res => {
				let processHtData = res;
				if(processHtData.length>0){
					for(let i = 0; processHtData.length > i; i++) {
						for (let j = 0; processHtData[i].wj.length > j; j++) {
							if(ht==1){
								if(processHtData[i].wj[j].mc=='预售方案'){
									pdfUrl=processHtData[i].wj[j].lj;
								}
							}else{
								if(processHtData[i].wj[j].mc.indexOf('房屋拟售')!=-1){
									pdfUrl=processHtData[i].wj[j].lj;
								}
							}
						}
					}
				}
			});
		}
		const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(window.baseConfig.baseUrl + pdfUrl)
		this.$router.push(allUrl) 
	},
    stepBack() {
      // window.scrollTo(0, 0);
      this.$getTop()
      this.Step--;
    },
    async stepNext() {
      if (this.canEdit == true) {
        if (this.$refs.form.validate()) {
          this.$getTop()
          this.Step++;
        } else {
          await this.$scrollToError();
        }
      } else {
        this.$getTop()
        this.Step++;
      }

    },

    //是否可编辑
    canEditFn() {
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
        return true;
      } else {
        return false;
      }
    },
	
	//是否显示导入导出按钮
	canAppearImportBtn(value) {
	    //拟售单价
	    if (this.ywdy.hddy.hdwzh != '首活动' && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管' ) {
	      return true;
	    } else {
	      return false;
	    }
	},

    //初始化参数
    async in_Param() {
      this.lh = null;
      this.zl = null;

    },
    //初始化
    async init() {
      this.Step = 0;
      this.htwh = null;
      this.ywbh = '';
      this.ywZT = '';
      this.jdrData = [];
      this.zjlbData = [];
      this.jdqlData = {
        "gyqkArr": ["单独所有"],
        "gyqk": "单独所有",
        "qlqsrq": null,
        "qljsrq": null,
      };
      this.in_Param();



      this.ywxh = this.$route.query.ywxh;
      this.ywbh = this.$route.query.ywbh;

      if (this.$route.query.zt) {
        if (this.$route.query.zt == 0) {
          this.ywZT = '进行中';
        } else {
          this.ywZT = '已办结';
        }
      } else {
        this.ywZT = '进行中';
      }

      this.htwh = null;
      await this.$loading.show();
      await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.ywdy);
        }
        this.selectYwxl = this.ywdy.ywdy.ywdyxh;

		if (this.ywdy.hddy.hdwzh == '首活动' && this.ywdy.hddy.xtmc == '一体化') {
		  this.canEdit = true;
		  this.ButtonIsHide = true;
		} else {
		  this.canEdit = false;
		}
		
      }).catch(async err => {
        await this.$loading.hide();
      });
      await this.getDwInfo();
      await this.query_detail(this.ywbh);
      await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
        this.zjlbData = res.total;
        this.zjlbLoadSt = 'success';
        await this.$loading.hide();
      }).catch(async err => {
        await this.$loading.hide();
      });
      this.queryhtpageFn();
    },

    async query_detail(ywbh) {
      await this.$api.queryDetailData({ ywbh: ywbh }).then(async res1 => {
        console.log("queryDetailData");
        console.log(res1);
        this.ywxh = res1.ywxh;
        this.ywbh = res1.ywbh;
        this.jsxmData = res1.jd_f;
        this.jdrDataz = []
        let s = res1.jd_gr[0]
        console.log(s)
 
        this.jdrDataz.push(res1.jd_gr[0])
        console.log(this.jdrDataz)
        for (let i = 0; s.grxx.length > i; i++) {
          if (s.grxx[i].grlb.indexOf('法定代表人') > -1) {
            this.fr = s.grxx[i]
          } else if (s.grxx[i].grlb.indexOf('项目负责人') > -1) {
            this.xmfzr = s.grxx[i]
          } else if (s.grxx[i].grlb.indexOf('法定代理人') > -1) {
            this.dlr = s.grxx[i]
          }
        }
        this.ywData = res1;
        this.jdqlData = res1.jd_ql.syq;
        this.jdrData = res1.jd_gr;
        console.log("将登人信息", this.jdrData);
        console.log("将登权力信息=======", this.jdqlData);

        let adwxx = {};
        this.jdgrNum = 0;
        for (let i = 0; this.jdrData.length > i; i++) {
          if (this.jdrData[i].qllb == "所有权") {
            this.jdgrNum++;
            adwxx.dwqch = this.jdrData[i].dwqch;
            adwxx.zjlb = this.jdrData[i].zjlb;
            adwxx.zjhm = this.jdrData[i].zjhm;
          }
        }

        this.zhlist = res1.jd_f.zhlist;
        console.log('kk', this.zhlist)
        let hxx = {};
        hxx.hdjdydm = res1.jd_f.zhlist[0].hlist[0].hdjdydm;
        if (!hxx.hdjdydm) {
          hxx.hdjdydm = res1.jd_f.zhlist[0].hlist[0].fbm;
        }
        console.log("查询方法登记单元代码=========", hxx.hdjdydm);
        var a;
        for (let i = 0; this.zhlist.length > i; i++) {
          if (this.zhlist[i].jgbawh == null || this.zhlist[i].jgbawh == "") {
            this.zhlist[i].sfsxjgba = '否';
          } else {
            this.zhlist[i].sfsxjgba = '是';
          }
          this.zxhItems = this.zhlist;
          this.getZjjgxxByZh1Info(adwxx.dwqch, this.zhlist[i].zxh, this.zhlist[i].zl, this.zhlist[i].zhdjdydm);
          this.zhlist[i].lpbShow = false;
          for (let l = 0; this.zhlist[i].hlist.length > l; l++) {
            this.bcysts++;
            this.bcysmj += this.zhlist[i].hlist[l].jzmj;
            this.zhlist[i].hlist[l].sfyx = '1';
          }
        }
        console.log('this.zhlist', this.zhlist)
        this.listData = res1;
        console.log("查询封装数据", this.listData);
        this.$loading.hide();
        this.ifShow = true;
        this.jsxmData = res1.jd_f;
        this.$loading.hide();
        this.ifShow = true;
      }).catch(async err => {
        console.log("err");
        await this.$loading.hide();
      });
    },

    //查询资金监管信息
    async getZjjgxxByZh1Info(dwqch, zxh, zl, zhdjdydm) {
      let sendPost = {
        "dwqch": dwqch,
        "zxh": zxh,
        "zl": zl,
        "zhdjdydm": zhdjdydm
      }
      await this.$http.post("getZjjgxxByZh1Info", sendPost).then(async res => {
        console.log("读取资金监管参数=====res", res);
        if (res) {
          this.jsxmData.zjjgyhqch = res.zjjgyhqch;
          this.jsxmData.jgzjzh = res.jgzjzh;
          this.jsxmData.jgxybh = res.jgxybh;
        }
        this.$loading.hide();
      }).catch(async err => {
        console.log("err");
        await this.$loading.hide();
      });
    },

    //根据ywbh获取合同
    async queryhtpageFn(callback) {
      let dqwqlb = '';
      if (this.ywdy.hddy.hdczqllb == '所有权抵押权') {
        dqwqlb = '所有权';
      } else {
        dqwqlb = this.ywdy.hddy.hdczqllb;
      }
      await this.$api.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb }).then(async res => {
        if (res.htwh) {
          this.htwh = res.htwh ? res.htwh : null;
        }
        if (res.htyl) {
          console.log('ht111', res.htyl)
          this.htyl = res.htyl ? res.htyl : null;
        }
        callback();
      }).catch(async err => {
        await this.$loading.hide();
      })
    },
    //获取资料上传列表
    async getZjlbFn() {
      await this.$loading.show();
      await this.$api.getZjList({ ywbh: this.ywbh }).then(async res => {
        console.log(78999, res)
        this.zjlbData = res.total;
        this.zjlbLoadSt = 'success';
        await this.$loading.hide();
      })
        .catch(async err => { });
    },

	async uploadFile1(e, listData) {
      let file = Array.from(e.target.files);
      file.forEach((v) => {
        if (v.type.split("/")[1].indexOf('sheet') != -1 || v.type.split("/")[1].indexOf('excel') != -1) {
          let reader = new FileReader();
          reader.readAsDataURL(v);
          const that = this;
          reader.onload = async function () {
            that.valueUrl = this.result;
            let uploadUrl = "/saveHuNsdjByBatchImport";
            if (window.baseConfig.versionType.indexOf('北海') != -1) {
              uploadUrl = "/saveBHHuNsdjByBatchImport";
            }
            await that.$http
              .post(uploadUrl, {
                ywbh: that.ywbh,
                fileName: v.name,
                fileData: that.valueUrl.split(",")[1]
              }).then((res) => {
                console.log("res", res);
                console.log("this.listData", listData);
                let zlist = listData.jd_f.zhlist
                console.log('zlist', zlist);
                if (res.hList) {
                  for (let i = 0; zlist.length > i; i++) {
                    for (let j = 0; zlist[i].hlist.length > j; j++) {
                      for (let f = 0; res.hList.length > f; f++) {
                        if (window.baseConfig.versionType.indexOf('北海') != -1) {
                          if (zlist[i].hlist[j].fbm == res.hList[f].fbm) {
                            console.log("===4=====", 4);
                            zlist[i].hlist[j].nsdj = res.hList[f].nsdj;
                            zlist[i].hlist[j].zxsp = res.hList[f].zxsp;
                            zlist[i].hlist[j].zxdj = res.hList[f].zxdj;
                            zlist[i].hlist[j].mpjj = res.hList[f].mpbfnsdj;
                          }
                        } else {
                          if (zlist[i].hlist[j].hdjdydm == res.hList[f].hdjdydm) {
                            console.log("===5=====", 5);
                            zlist[i].hlist[j].nsdj = res.hList[f].nsdj;
                            zlist[i].hlist[j].zxsp = res.hList[f].zxsp;
                            zlist[i].hlist[j].zxdj = res.hList[f].zxdj;
                            zlist[i].hlist[j].mpjj = res.hList[f].mpbfnsdj;
                          }
                        }
                      }
                    }
                  }
                  that.$message.success('导入成功!');
				  e.target.value = "";
                }
              });
          };
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
    //上传最低限价表单
    async uploadFile_zjxj(e, listData) {
      let file = Array.from(e.target.files);
      file.forEach((v) => {
        if (v.type.split("/")[1].indexOf('sheet') != -1 || v.type.split("/")[1].indexOf('excel') != -1) {
          let reader = new FileReader();
          reader.readAsDataURL(v);
          const that = this;
          reader.onload = async function () {
            that.valueUrl = this.result;
            await that.$http
              .post("/saveHuZdxjByBatchImport", {
                ywbh: that.ywbh,
                fileName: v.name,
                fileData: that.valueUrl.split(",")[1]
              }).then((res) => {
                console.log("res", res);
                console.log("this.listData", listData);
                let zlist = listData.jd_f.zhlist
                if (res.hList) {
                  for (let i = 0; zlist.length > i; i++) {
                    for (let j = 0; zlist[i].hlist.length > j; j++) {
                      for (let f = 0; res.hList.length > f; f++) {
                        if (zlist[i].hlist[j].hdjdydm == res.hList[f].hdjdydm) {
                          console.log("===4=====", 4);
                          zlist[i].hlist[j].zdxj = res.hList[f].zdxj;
                        }
                      }
                    }
                  }
                  that.$message.success('最低限价导入成功,可点击房号查看!');
                }
              });
          };
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
	copy() {
	  var copycode = document.getElementById("form_tone");
	  copycode.select(); // 选择对象
	  document.execCommand("Copy"); // 执行浏览器复制命令
	  this.$message.success("链接复制成功!");
	},
    exportExcel(zxh) {
      console.log('zxh', zxh)
      this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1203_ywbh:${this.ywbh}_zxh:${zxh}`
      console.log('allurl', this.allurl)
      this.systemJudge();
    },
    //最低限价表单下载地址
    exportExcel_zdxj(zxh) {
      console.log('zxh', zxh)
      this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1260_ywbh:${this.ywbh}_zxh:${zxh}`
      this.systemJudge();
    },
    //提交
    async submitFn() {
      await document.activeElement.blur();
      console.log("提交数据111111111111");
      this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res4 => {
        await this.$loading.hide();
        await this.$message.success('提交成功!');
        this.$bit.router.replace('/index');
      }).catch(err => { this.$loading.hide(); });
    },
	systemJudge() {
	  function checkMobile() {
	    var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
	      "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
	      "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
	      "Opera Mini", "Opera Mobi",
	      "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
	      "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
	      "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
	    var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
	    var user_agent = navigator.userAgent.toString();
	    for (let i = 0; i < pda_user_agent_list.length; i++) {
	      if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
	        return true;
	      }
	    }
	    var appName = navigator.appName.toString();
	    for (let i = 0; i < pda_app_name_list.length; i++) {
	      if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
	        return true;
	      }
	    }
	    return false;
	  }
	  if (checkMobile()) {
	    //移动端------
	    let u = navigator.userAgent;
	    let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
	    let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
	    if (isAndroid) {
	      //这个是安卓操作系统
	      window.location.href = this.allurl;
	    }
	    if (isIOS) {
	      //这个是ios操作系统
	      this.dialog_xiazai = true;//使用复制链接的方法
	    }
	  } else {
	    //pc端------------
	    window.open(this.allurl);
	  }
	},
  }
};
</script>
<style lang="scss">
.page-apply-yuShou {
  .classbts {
    position: fixed;
    margin-left: auto;
    margin-right: auto;
    width: 100%;
    bottom: 0px;
  }
  overflow-y: scroll;
  margin-top: 30px;
  padding-bottom: 100px;
  background-color: white;
  font-size: 14px;
  .modules-content.pt-3 {
    margin-bottom: 20px;
  }
  .modules-content {
    width: 100%;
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
    margin-bottom: -12px;
  }
  .del-btn {
    position: relative;
    right: 9px;
    top: 2px;
    z-index: 1;
    min-width: initial !important;
    padding: 0 !important;
  }
  .step-tools {
    position: fixed;
    right: 10px;
    bottom: 150px;
    z-index: 4;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .tool {
      display: flex;
      justify-content: center;
      align-items: center;
      background-image: linear-gradient(to left, #ffc35e, #ffa15b, #fb8633);
      color: #fff;
      width: 50px;
      height: 50px;
      border-radius: 50px;
      overflow: hidden;
      opacity: 0.8;
      position: relative;
      cursor: pointer;
      margin-top: 1px;
    }
    .tool_none {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50px;
      height: 50px;
      border-radius: 50px;
      overflow: hidden;
      opacity: 0.8;
      position: relative;
      cursor: pointer;
      margin-top: 1px;
    }
    .tool:hover {
      background-image: linear-gradient(to left, #fb8633, #fb8633, #fb8633);
    }
    .tool > i {
      color: #fff;
      font-size: 22px;
    }
  }
  .info-box {
    width: 100%;
    .info-box-item {
      height: 172px;
      width: 100%;
      padding-left: 20px;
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
        margin: 0 40px;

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
            left: 50%;
            height: 30px;
            text-align: center;
            font-size: 16px;
            line-height: 30px;
            width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            transform: translate(-50%, 0);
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
  }
 .a-upload {
   width: 150px;
   padding: 4px 10px;
   height: 30px;
   line-height: 20px;
   position: relative;
   cursor: pointer;
   color: #888;
   background: rgb(241, 242, 243);
   border: 1px solid #ddd;
   border-radius: 4px;
   overflow: hidden;
   display: inline-block;
   text-align: center;
   *display: inline;
   *zoom: 1;
 }
 
 .a-upload input {
   position: absolute;
   font-size: 100px;
   right: 0;
   top: 0;
   opacity: 0;
   filter: alpha(opacity=0);
   cursor: pointer;
 }
 
 .a-upload:hover {
   color: #444;
   background: #eee;
   border-color: #ccc;
   text-decoration: none;
 }

  .step {
    position: fixed;
    right: 0px;
    top: 60px;
    z-index: 4;
    width: 100%;
    // height: 60px;
    background-color: #ffffff;
    // padding-top: 9px;
    // padding-left: 8px;
    .title1 {
      color: #545454;
      float: left;
      margin-right: 20px;
      margin-top: 5px;
    }
    .step_1 {
      float: left;
      width: 80px;
      margin-left: -40px;
    }
    .value {
      margin-left: auto;
      margin-right: auto;
      width: 30px;
      height: 30px;
      border-radius: 30px;
      border: solid 1px #bebebe;
      text-align: center;
      padding-top: 3px;
      color: #bebebe;
    }
    .valuePre {
      margin-left: auto;
      margin-right: auto;
      width: 30px;
      height: 30px;
      border-radius: 30px;
      text-align: center;
      padding-top: 1px;
      background-color: #ffa95b;
      font-size: 18px;
      color: #ffffff;
    }
    .title_1 {
      color: #ffa95b;
      text-align: center;
      margin-top: 4px;
    }
    .v-slide-group__prev {
      display: none !important;
    }
    .v-tab--active {
      background-color: #fff2e8 !important;
      color: #f6844a !important;
    }
  }
}

</style>
