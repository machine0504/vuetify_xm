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
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <add-ress key="" :edit="false" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}" @areaChange="areaChangeFn"></add-ress>
                        <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="预售项目建档通知书项目编号" :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.xmbh' clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地规划许可证号码"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.jsydghxkzh'  clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地规划项目名称"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.jsydghxmmc' clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="项目推广名"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmtgm" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="用地规划项目坐落"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmzl" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="公安机关项目坐落"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmzl1" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地出让合同编号"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.tdhtgphtbh" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="出让合同约定开工日期"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.crhtydkgrq" clearable auto-grow :today='false'></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="出让合同约定竣工日期"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.crhtydjgrq" clearable auto-grow :today='false'></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="项目总期数"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmzqs" :items="qishu" item-text="text" item-value="value"  clearable></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地出让金"  @input="watchMoneyInput"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.xmtdcrj" clearable auto-grow :rules="formRules.moneyRules" suffix="元"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="计容总建筑面积" @input="watchMoneyInput"  v-model="data.jd_f.jzmj"  :disabled="!canEdit||ywlbmc!='项目更正'"  clearable auto-grow suffix="㎡"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="楼面地价"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.lmdj" clearable auto-grow :rules="formRules.moneyRules" suffix="元/㎡"></bit-input>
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
                            <bit-input label="片区"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.fpq" clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="子片区"   :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.zpq" clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="商圈"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="cqsq" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.sq"></bit-input>
                        </v-col>

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="江景"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="cqjj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.jj"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="轨道交通"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="cqgdjt" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.gdjt"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="公园"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model="data.jd_f.gy" clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="CBD"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="cqcbd" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.cbd"></bit-input>
                        </v-col>
                        
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="是否为绿色生态小区" v-model="data.jd_f.xmsflsstxq" :noDefault='true'  :disabled="!canEdit||ywlbmc!='项目更正'"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="海绵城市规划条件"  :disabled="!canEdit||ywlbmc!='项目更正'" v-model='data.jd_f.hmcsghtj' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="智慧小区等级"  :disabled="!canEdit||ywlbmc!='项目更正'" :items="zhxqdj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.zhxqdj" clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="装配式建筑比例"  :disabled="!canEdit||ywlbmc!='项目更正'" suffix="%" v-model="data.jd_f.zpsjzbl" clearable></bit-input>
                        </v-col>
                        
                        </v-row>
                    </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab v-if="ywlbmc!='项目更正'" href="#tab_zongdi"  key="tab_zongdi" title="宗地">
					<span>宗地</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zongdi" key="tab_zongdi">
                    <div class="bit-title">
                        <bit-title title="项目-宗地信息"></bit-title>
                    </div>
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="国有土地使用证号码"  :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.tdsyzh" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="宗地不动产单元号码" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="zongdidm" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="宗地不动产登记坐落" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.zl" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="街道办" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model='data.jd_f.jdb' clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="路街巷" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.ljx" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="社区" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model='data.jd_f.sq1' clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="东至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.dz" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="西至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.xz" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="南至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.nz" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="北至" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.bz" clearable auto-grow></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地使用权取得方式" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.qdfs" clearable :items="qudefangshi" itemText="text" itemValue="value"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="宗地面积" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.zdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input label="土地用途" :disabled="!canEdit||ywlbmc!='宗地更正'" :items="cqtdyt" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.tdyt" clearable></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="土地使用权起始日期" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date label="土地使用权结束日期" :disabled="!canEdit||ywlbmc!='宗地更正'" v-model="data.jd_f.zzrq" clearable auto-grow :today='false'></bit-date>
                        </v-col>
                        </v-row>
                    </v-card-text>
                    </v-card>
          
                </v-tab-item>

                 <v-tab href="#tab_zhuang" v-if="ywlbmc!='项目更正'&&ywlbmc!='宗地更正'"  key="tab_zhuang" title="幢">
					<span>幢</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_zhuang" key="tab_zhuang">
                    <div class="bit-title"><bit-title title="项目-幢计划"></bit-title></div>
                    <v-card outlined v-for='(zmx,index) in data.jd_f.zhlist' :key="index+'zhuang'">
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划幢号" :disabled="!canEdit"  v-model="zmx.lh" auto-grow clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢规划坐落" :disabled="!canEdit" v-model="zmx.zl" auto-grow clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号" :disabled="!canEdit"  v-model="zmx.ghxkzh" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程规划项目名称" :rules="validateRules.NOEmpty" :disabled='!canEdit'  v-model="zmx.xmmc" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑工程施工许可证号" :disabled="!canEdit"  v-model="zmx.sgxkzh"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="设计单位名称" :disabled="!canEdit" v-model="zmx.sjdw"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监理单位名称" :disabled="!canEdit" v-model="zmx.jldw"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工单位名称" :disabled="!canEdit" v-model="zmx.sgdw	"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配率" :disabled="!canEdit" suffix ="%" v-model="zmx.zpsjzbl	"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否装修交付" :disabled="!canEdit" v-model='zmx.sfcpzfjf' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构" :disabled="!canEdit" v-model="zmx.jzwjbjg" :items="$selectList.jzjg" item-text="dickey" item-value="dicvalue" clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑物高度" v-model='zmx.jzwgd' :disabled="!canEdit" suffix ="米" disabledv-model="zmx.jzwgd"  clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数" :disabled="!canEdit" v-model="zmx.dscs"  clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数" :disabled="!canEdit" v-model="zmx.dxcs" clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅物业类型" :disabled="!canEdit" v-model="zmx.wylx" :items="$selectList.cqwylx" item-text="dickey" item-value="dicvalue" clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划用途"   :items="$selectList.cqfwghyt" item-text="dickey" item-value="dicvalue" :disabled="!canEdit" v-model='zmx.jzwjbyt'  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总建筑面积"  :disabled="!canEdit"  suffix="㎡" maxlength="10" v-model="zmx.jzmj"  clearable auto-grow></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅面积"  :disabled="!canEdit" v-model="zmx.zzmj"  suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业面积" :disabled="!canEdit" v-model="zmx.symj"  suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公面积" :disabled="!canEdit" v-model="zmx.bgmj" suffix="㎡"  maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位面积" :disabled="!canEdit" v-model="zmx.cwmj" suffix="㎡"  maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他面积" :disabled="!canEdit" v-model="zmx.qtmj" suffix="㎡"  maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划物业服务用房位置	" :disabled="!canEdit" v-model="zmx.wyyfzl"  maxlength="10"  clearable></bit-input></v-col> 
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划物业服务用房面积	" :disabled="!canEdit" v-model="zmx.wyyfmj" suffix="㎡"    maxlength="10"  clearable></bit-input></v-col>  
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select label="是否数字化建造试点" :disabled="!canEdit"  v-model='zmx.sfszhjzsd'  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   clearable></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select label="智慧工地星级" :disabled="!canEdit"  v-model='zmx.zhgdxj'  :items="$selectList.zhgdxj" item-text="dickey" item-value="dicvalue"   clearable></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="所属项目期数" :items="suoshuqishu" item-text="dickey" item-value="dicvalue" :disabled="!canEdit" v-model="zmx.ssxmqs"   clearable></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟开工日期" v-model='zmx.kgrq'  :disabled="!canEdit" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" :disabled="!canEdit" v-model='zmx.kprq' :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :disabled="!canEdit" v-model="zmx.jgrq" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期" :disabled="!canEdit" v-model='zmx.jfsj' :today="false"></bit-date></v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
        
                </v-tab-item>

                <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
					<span>附件</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                   
                  
        
                </v-tab-item>
            </v-tabs>

        </div>
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';
import addRess from '@/components/address/index.vue';
export default {
    components: { addRess,btn },
    name:'detail_gengzheng',
    mounted(){
        this.getYwdy()
        this.getdata()
    },
    data(){
        return {
            ifShow:true,
            ywdy:null,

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

            canEdit:false,
            data:{},

            btnType:{},

            ywlbmc:'',
        }
    },
    methods:{
        getdata(){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                this.data = res
                this.ywlbmc = res.hd.sjywmc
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

         btnTypeFn(){
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {str: `提交管理部门`,
                        color: '#FF9652',
                        fn: async () =>{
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
        }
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