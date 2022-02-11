<template>
    <div>
        
        <div class="page-zjjg" :class="{'page-zjjg-two':ywdy.hddy.hdwzh!='首活动'}" ref="pageZjjg" v-if="!ifShow">
             <v-tabs
                v-model="tab"
                class="bit-tabs"
                :class="{ vertical: $bit.deviceType == 'PC' }"
                dark
                center-active
                :centered="false"
                :vertical="$bit.deviceType == 'PC' ? true : false"
                :grow="$bit.deviceType == 'PC' ? false : true"
                :prev-icon="undefined"
                :next-icon="undefined"
		    >
                <v-tab href="#tab_yewu"  key="tab_yewu" title="业务">
					<span>业务</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_yewu" key="tab_yewu">
                    <div class="modules-content" style="margin-top: 20px;">
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                </v-tab-item>

                <v-tab href="#tab_xiangmu"  key="tab_xiangmu" title="项目">
					<span>项目</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_xiangmu" key="tab_xiangmu">
                    <div class="bit-title">
                        <bit-title title="项目-基本信息"></bit-title>
                    </div>
                    <v-form ref="form_xiangmu" lazy-validation >
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <add-ress key="" :edit="false" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}" @areaChange="areaChangeFn"></add-ress>
                        <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="预售项目建档通知书项目编号" :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.xmbh' :rules="formRules.NOEmpty"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地规划许可证号码"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.jsydghxkzh' :rules="formRules.NOEmpty"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地规划项目名称"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.jsydghxmmc'  :rules="formRules.NOEmpty" auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="项目推广名"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmtgm" :rules="formRules.NOEmpty"  auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地规划项目坐落"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmzl" :rules="formRules.NOEmpty"  auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="公安机关项目坐落"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmzl1" :rules="formRules.NOEmpty"  auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地出让合同编号"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.tdhtgphtbh" :rules="formRules.NOEmpty"  auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="出让合同约定开工日期"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.crhtydkgrq" :rules="formRules.NOEmpty"  auto-grow :today='false'></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="出让合同约定竣工日期"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.crhtydjgrq" :rules="formRules.NOEmpty"  auto-grow :today='false'></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="项目总期数"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmzqs" :items="suoshuqishu" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty" ></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地出让金"  @input="watchMoneyInput"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmtdcrj"   auto-grow :rules="formRules.moneyRules" suffix="元"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="计容总建筑面积" @input="watchMoneyInput"  v-model="data.jd_f.jzmj"  :disabled="!canEdit||ywlbmc!='项目更正'"  :rules="formRules.NOEmpty"  auto-grow suffix="㎡"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="楼面地价"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.lmdj"   auto-grow :rules="formRules.moneyRules" suffix="元/㎡"></bit-input>
                        </v-col>
                        
                        </v-row>
                    </v-card-text>
                    </v-card>
                    <div  class="bit-title">
                        <bit-title title="项目特征"></bit-title>
                    </div>
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"> 
                            <bit-select label="片区"  @change="selectchange"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="pianqu" itemText="key" itemValue="key" v-model="data.jd_f.fpq" :rules="formRules.NOEmpty" ></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="子片区"   :disabled="!canEdit||ywlbmc!='项目更正'" :items="zipianqu" itemText="key" itemValue="key" v-model="data.jd_f.zpq" :rules="formRules.NOEmpty" ></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="商圈"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="$selectList.cqsq" :rules="formRules.NOEmpty" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.sq"></bit-input>
                        </v-col>

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="江景"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="$selectList.cqjj" :rules="formRules.NOEmpty" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.jj"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="轨道交通"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="$selectList.cqgdjt" :rules="formRules.NOEmpty" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.gdjt"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="公园"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.gy"  :rules="formRules.NOEmpty"  ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="CBD"  :disabled="!canEdit||ywlbmc!='项目更正'" :rules="formRules.NOEmpty" :items="$selectList.cqcbd" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.cbd"></bit-input>
                        </v-col>
                        
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="是否为绿色生态小区" v-model="data.jd_f.xmsflsstxq" :noDefault='true' :rules="formRules.NOEmpty"  :disabled="!canEdit||ywlbmc!='项目更正'"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   ></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="海绵城市规划条件"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.hmcsghtj' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty" ></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="智慧小区等级"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="$selectList.zhxqdj" :rules="formRules.NOEmpty" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.zhxqdj"  ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="装配式建筑比例"  :disabled="!canEdit||ywlbmc!='项目更正'" suffix="%" v-model="data.jd_f.zpsjzbl"  :rules="formRules.NOEmpty"></bit-input>
                        </v-col>
                        
                        </v-row>
                    </v-card-text>
                    </v-card>
                    </v-form>
                </v-tab-item>

                <v-tab v-if="ywlbmc!='项目更正'" href="#tab_zongdi"  key="tab_zongdi" title="宗地">
					<span>宗地</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zongdi" key="tab_zongdi">
                    <div class="bit-title">
                        <bit-title title="项目-宗地信息"></bit-title>
                    </div>
                    <v-form ref="form_zongdi" lazy-validation >
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="国有土地使用证号码" :rules="formRules.NOEmpty"  :disabled="!canEdit||(ywlbmc!='宗地更正')" v-model="data.jd_f.tdsyzh"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="宗地不动产单元号码" :rules="formRules.NOEmpty" disabled v-model="zongdidm"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="宗地不动产登记坐落" :rules="formRules.NOEmpty" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.zl"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="街道办" :rules="formRules.NOEmpty" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model='data.jd_f.jdb'   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="路街巷" :rules="formRules.NOEmpty" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.ljx"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="社区" :rules="formRules.NOEmpty" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model='data.jd_f.sq1'   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="东至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.dz"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="西至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.xz"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="南至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.nz"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="北至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.bz"   auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地使用权取得方式" :rules="formRules.NOEmpty" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.qdfs"   :items="qudefangshi" itemText="text" itemValue="value"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="宗地面积" :disabled="!canEdit||ywlbmc!='宗地更正'" :rules="formRules.NOEmpty" v-model="data.jd_f.zdmj" suffix="㎡" maxlength="10"  ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地用途" :disabled="!canEdit||ywlbmc!='宗地更正'" :rules="formRules.NOEmpty" :items="$selectList.cqtdyt" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.tdyt"  ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="土地使用权起始日期" :disabled="!canEdit||ywlbmc!='宗地更正'" :rules="formRules.NOEmpty" v-model="data.jd_f.qsrq"   auto-grow :today='false'></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="土地使用权结束日期" :disabled="!canEdit||ywlbmc!='宗地更正'" :rules="formRules.NOEmpty" v-model="data.jd_f.zzrq"   auto-grow :today='false'></bit-date>
                        </v-col>
                        </v-row>
                    </v-card-text>
                    </v-card>
                    </v-form>
                </v-tab-item>

                 <v-tab href="#tab_zhuang" v-if="ywlbmc!='项目更正'&&ywlbmc!='宗地更正'"  key="tab_zhuang" title="幢">
					<span>幢</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zhuang" key="tab_zhuang">
                    <div class="bit-title"><bit-title title="项目-幢计划"></bit-title></div>
                    <v-form ref="form_zhuang" lazy-validation >
                    <v-card outlined v-for='(zmx,index) in data.jd_f.zhlist' :key="index+'zhuang'">
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划幢号" :disabled="!canEdit" :rules="formRules.NOEmpty"  v-model="zmx.lh" auto-grow  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢规划坐落" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.zl" auto-grow  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号" :disabled="!canEdit" :rules="formRules.NOEmpty"  v-model="zmx.ghxkzh"  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程规划项目名称" :rules="formRules.NOEmpty" :disabled='!canEdit'  v-model="zmx.xmmc"  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑工程施工许可证号" :disabled="!canEdit" :rules="formRules.NOEmpty"  v-model="zmx.sgxkzh"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="设计单位名称" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.sjdw"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监理单位名称" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.jldw"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工单位名称" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.sgdw	"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配率" :disabled="!canEdit" :rules="formRules.NOEmpty" suffix ="%" v-model="zmx.zpsjzbl	"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否装修交付" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model='zmx.sfcpzfjf' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   ></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.jzwjbjg" :items="$selectList.jzjg" item-text="dickey" item-value="dicvalue"   auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑物高度" v-model='zmx.jzwgd' :rules="formRules.NOEmpty" :disabled="!canEdit" suffix ="米" disabledv-model="zmx.jzwgd"    auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.dscs"    auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.dxcs"   auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅物业类型" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.wylx" :items="$selectList.cqwylx" item-text="dickey" item-value="dicvalue"   auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划用途"   :items="$selectList.cqfwghyt" :rules="formRules.NOEmpty" item-text="dickey" item-value="dicvalue" :disabled="!canEdit" v-model='zmx.jzwjbyt'  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总建筑面积"  :disabled="!canEdit" :rules="formRules.NOEmpty"  suffix="㎡" maxlength="10" v-model="zmx.jzmj"    auto-grow></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅面积"  :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.zzmj"  suffix="㎡" maxlength="10"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业面积" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.symj"  suffix="㎡" maxlength="10"  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公面积" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.bgmj" suffix="㎡"  maxlength="10"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位面积" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.cwmj" suffix="㎡"  maxlength="10"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他面积" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.qtmj" suffix="㎡"  maxlength="10"   ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划物业服务用房位置	" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.wyyfzl"  maxlength="10"   ></bit-input></v-col> 
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划物业服务用房面积	" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="zmx.wyyfmj" suffix="㎡"    maxlength="10"   ></bit-input></v-col>  
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select label="是否数字化建造试点" :disabled="!canEdit"  v-model='zmx.sfszhjzsd' :rules="formRules.NOEmpty"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"    ></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select label="智慧工地星级" :disabled="!canEdit"  v-model='zmx.zhgdxj'  :rules="formRules.NOEmpty" :items="$selectList.zhgdxj" item-text="dickey" item-value="dicvalue"    ></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="所属项目期数" :items="suoshuqishu" :rules="formRules.NOEmpty" item-text="dickey" item-value="dicvalue" :disabled="!canEdit" v-model="zmx.ssxmqs"    ></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟开工日期" :rules="formRules.NOEmpty" v-model='zmx.kgrq'  :disabled="!canEdit" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model='zmx.kprq' :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model="zmx.jgrq" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model='zmx.jfsj' :today="false"></bit-date></v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    </v-form>
                </v-tab-item>

                <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
					<span>附件</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                   
                  <div v-if="zjlbData.length>0" class="modules-content" >
                        <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
                        <up-load  :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
                    </div>
        
                </v-tab-item>
            </v-tabs>

        </div>
        
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>

         <xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';
import addRess from '@/components/address/index.vue';
import { formRules } from "@/common/validate-rules.js";
import upLoad from '@/components/uploads/zjdata';
import xuanfukuang from '@/components/XuanFuKuang/index.vue';
export default {
    components: { addRess,btn,upLoad,xuanfukuang },
    name:'detail_gengzheng',
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.$loading.show()
        this.getYwdy()
        this.getfujian()
        this.pianqu = await this.$http.get('/v2/business/redis/getAreaInfo')
        this.pianqu = this.pianqu.data
        this.$loading.show()
        this.getdata(()=>{
            this.btnTypeFn()
        })
    },
    data(){
        return {
            ifShow:true,
            ywdy:{
                hddy:{}
            },

            tab:'',
            nameExit,

            ywbh:'',
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

            showTabItem:false,

            suoshuqishu:[
                {dicvalue:'1',dickey:'第一期'},
                {dicvalue:'2',dickey:'第二期'},
                {dicvalue:'3',dickey:'第三期'},
                {dicvalue:'4',dickey:'第四期'},
                {dicvalue:'5',dickey:'第五期'},
                {dicvalue:'6',dickey:'第六期'},
                {dicvalue:'7',dickey:'第七期'},
                {dicvalue:'8',dickey:'第八期'},
                {dicvalue:'9',dickey:'第九期'},
                {dicvalue:'10',dickey:'第十期'},
            ],
            qudefangshi: [{ text: '出让', value: '出让' }, { text: '划拨', value: '划拨' }],
            canEdit:false,
            data:{},

            btnType:{},

            ywlbmc:'',
            formRules,
            zongdidm:'',
            zjlbData:[],
            fujianshowbox:false,

            pianqu:[],
            zipianqu:[],
        }
    },
    methods:{
        getdata(callback){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                this.data = res
                this.ywlbmc = res.hd.sjywmc
                this.zongdidm = this.data.jd_f.zddjdydm.substring(0,19)
                let zipq = this.data.jd_f.pq.split('/')[0] 
                this.data.jd_f.fpq = this.data.jd_f.pq.split('/')[0] 
                this.data.jd_f.zpq = this.data.jd_f.pq.split('/')[1]
                this.pianqu.forEach(item=>{
                    if(item.key == zipq){
                        this.zipianqu = item.children
                    }
                })
                if(callback){
                    callback()
                }
            })
        },

        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
        },

        
        async getYwdy(callback) {
            await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                this.ywdy = res;
                if (this.ywdy.ywxl.length == 0) {
                    this.ywdy.ywxl.push(this.ywdy.ywdy);
                }
                if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                    this.canEdit = true;
                    this.showTabItem = true
                } else {
                    this.canEdit = false;
                }
                if (callback) {
                    callback();
                }
            });
        },
        areaChangeFn(data) {
            if(this.isChongQing){
                this.data.jd_f.sheng = 500000
                this.data.jd_f.shi = 500000
                this.data.jd_f.qx = data.qx;
              
            }else{
                this.data.jd_f.sheng = data.sheng;
                this.data.jd_f.shi = data.shi;
                this.data.jd_f.qx = data.qx;
            }
        },
        watchMoneyInput(){
            if( (!isNaN(this.data.jd_f.xmtdcrj))&&(!isNaN(this.data.jd_f.jzmj)) ){
                this.data.jd_f.lmdj = ((this.data.jd_f.xmtdcrj*10000)/(this.data.jd_f.jzmj*10000))*10000/10000
                if(this.data.jd_f.lmdj==Infinity||this.data.jd_f.lmdj==undefined||this.data.jd_f.lmdj==null){
                   this.data.jd_f.lmdj  = 0
                }else{
                   this.data.jd_f.lmdj = parseInt(this.data.jd_f.lmdj) 
                }
                    this.$forceUpdate();
            }else{
                 this.data.jd_f.lmdj  = 0
                 this.$forceUpdate();
            }
        },
        
         selectchange(){
             this.pianqu.forEach(item=>{
                if(item.key== this.data.jd_f.fpq){
                    this.zipianqu = item.children
                    this.data.jd_f.zpq = ''
                }
            })
         },
         btnTypeFn(){
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {str: `提交管理部门`,
                        color: '#FF9652',
                        fn: async () =>{
                            if(this.data.hd.sjywmc=='幢更正'){
                                if(!this.$refs.form_zhuang.validate()){
                                    this.$message.error('请将幢数据填写完成')
                                    this.tab = 'tab_zhuang'
                                    return false
                                }
                            }
                            if(this.data.hd.sjywmc=='宗地更正'){
                                if(!this.$refs.form_zongdi.validate()){
                                    this.$message.error('请将宗地数据填写完成')
                                    this.tab = 'tab_zongdi'
                                    return false
                                }
                            }
                            if(this.data.hd.sjywmc=='项目更正'){
                                if(!this.$refs.form_xiangmu.validate()){
                                    this.$message.error('请将项目数据填写完成')
                                    this.tab = 'tab_xiangmu'
                                    return false
                                }
                            }
                             //验证附件是否上传完毕
                            let fujianBoolean = await this.validatefile()
                            if(!fujianBoolean){
                                this.$message.error('附件未上传完成')
                                this.tab = 'tab_fujian'
                                return false
                            }

                            if(this.data.hd.sjywmc=='项目更正'){
                                this.data.jd_f.pq =   this.data.jd_f.fpq +'/'+  this.data.jd_f.zpq
                            }
                            this.$loading.show()
                            await this.$api.saveData(this.data)
                            this.$loading.show()
                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                await this.$loading.hide();
                                await this.$message.success("成功!");
                                this.$bit.router.replace("/index");
                            })
                        }
                        }
                    ]}
            }
            this.$loading.hide()
            this.ifShow = false

        },

        //附件验证
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
                            fujianvalidate = false
                        }
                    })
                resolve(fujianvalidate)
            })
        },
    }
}
</script>

<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
    height: calc(100% - 140px);
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
    overflow-x: hidden;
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
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  
  
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}

.bit-required-dtyq{
    color: #ff5252 !important;
    font-weight: 700;
	label{
        padding-bottom: 4px;
    }
  
}
::v-deep.v-text-field .v-label{
    color: #ff5252 !important;
}
.page-zjjg-two{
     height: calc(100% - 60px);
}
</style>