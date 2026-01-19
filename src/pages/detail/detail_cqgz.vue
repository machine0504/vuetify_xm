
<template>
    <div class="page" v-if='!isLoad'>
        <div  :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
                v-if="!qianZiScan"
            >
               <!-- 1. 业务信息 -->
			<template>
				<v-tab href="#tab_hd" key="tab_hd" title="业务">
					<span>业务</span>
				
				</v-tab>
				<v-tab-item :eager='showTabItem' value="tab_hd" key="tab_hd">
					<div class="modules-div">
						<v-form ref="form_hd" lazy-validation>
							<div class="modules-content">
                                <div class="bit-title"><bit-title title="基本信息"></bit-title></div>
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称"
													v-model="ywdy.hddy.sjywmc"></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input required :disabled="!canEdit" auto-grow
													label="更正原因" v-model="ywData.yd_ql.syq[0].sm"
													:rules="formRules.NOEmpty"></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
												<bit-input :disabled="!canEdit" auto-grow
													label="备注" v-model="ywData.hd.bz"></bit-input>
											</v-col>
                                            <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <v-select :disabled="!DZQMQZ()" prefix="是否开启电子签名签章" required v-model="sfqzqzvalue" :rules="formRules.NOEmpty"  :items="sfqzqzxz" itemText="text" @change="selectchange" itemValue="value"></v-select>
                                            </v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>

	

            <!-- 3. 老权利人 (只读) -->
			<template>
				<v-tab href="#tab_old_person" key="tab_old_person" title="老权利人">
					<span>老权利人</span>
				
				</v-tab>
				<v-tab-item :eager='false' value="tab_old_person" key="tab_old_person">
					<div class="modules-div">
                        <template v-for="(gr, index) in ywData.jd_gr">
                             <div v-if="gr.qllb == '所有权'" class="modules-content" :key="'old_gr_'+index">
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled label="权利人名称" v-model="gr.grqch"></bit-input>
                                            </v-col>
                                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="true" auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled label="证件号码" v-model="gr.zjhm"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                                <bit-input disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="联系地址" v-model="gr.dz"></bit-input>
                                            </v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </template>
					</div>
				</v-tab-item>
			</template>

            <!-- 4. 老所有权 (只读) -->
			<template>
				<v-tab href="#tab_old_own" key="tab_old_own" title="老所有权">
					<span>老所有权</span>
				
				</v-tab>
				<v-tab-item :eager='false' value="tab_old_own" key="tab_old_own">
					<div class="modules-div">
                         <div class="modules-content" v-for="ql in ywData.yd_ql.syq" :key="ql.zjhm+'1'">
                            <v-card outlined>
                                <v-card-text class="pa-1 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-select disabled auto-grow noDefault label="共有情况" v-model="ql.gyqk" :items="$selectList.gyqk" itemValue="dicvalue" itemText="dickey"></bit-select>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="ql.gyqk == '按份共有'">
                                        <bit-input disabled auto-grow label="共有份额" v-model="ql.gyfe" suffix="%"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="已登所有权证号" v-model="ql.djywzmzshm"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="取得方式" v-model="ql.qdfs"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow date label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow date label="土地使用结束日期" v-model="ql.qljsrq"></bit-input>
                                    </v-col>
                                  
                                    </v-row>
                                </v-card-text>
                            </v-card>
                        </div>
					</div>
				</v-tab-item>
			</template>

            <!-- 5. 新不动产 (可人工修改) -->
			<template>
				<v-tab href="#tab_new_house" key="tab_new_house" title="新不动产">
					<span>新不动产</span>
			
				</v-tab>
				<v-tab-item :eager='showTabItem' value="tab_new_house" key="tab_new_house">
					<div class="modules-div">
                        <v-form ref="form_new_house" lazy-validation>
                            <div class="modules-content">
                                <div class="bit-title"><bit-title title="更正后房屋信息"></bit-title></div>
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row v-for="f in ywData.yd_f.zhlist[0].hlist" :key="f.zl" class="pa-0 ma-0">
                                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow label="坐落" v-model="f.zl"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <!-- <bit-input auto-grow label="建筑结构" v-model="f.jzjg"></bit-input> -->
                                                <bit-select :disabled="!canEdit" label="建筑结构" v-model="f.jzjg" required :rules="formRules.NOEmpty" item-text="dickey" item-value="dickey":items="$selectList.jzjg"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <!-- <bit-input auto-grow label="规划用途" v-model="f.ghyt"></bit-input> -->
                                                <bit-select :disabled="!canEdit" label="规划用途" v-model="f.ghyt" required :rules="formRules.NOEmpty"  item-text="dickey" item-value="dickey" :items="$selectList.fwghyt_ty"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <!-- <bit-input auto-grow label="房屋类型" v-model="f.fwlx"></bit-input> -->
                                                <bit-select :disabled="!canEdit" label="房屋类型" v-model="f.fwlx" required :rules="formRules.NOEmpty"  item-text="dickey" item-value="dickey" :items="$selectList.fwlx"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                               <bit-select :disabled="!canEdit" label="户型结构" v-model="f.hxjg" required :rules="formRules.NOEmpty"  item-text="dickey" item-value="dickey" :items="$selectList.hxjg"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" auto-grow label="建筑面积" required :rules="formRules.NOEmpty" suffix="㎡" v-model="f.jzmj"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" auto-grow label="套内建筑面积" required :rules="formRules.NOEmpty" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit"  auto-grow label="所在层" required :rules="formRules.NOEmpty" v-model="f.qsc"></bit-input>
                                            </v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </v-form>
					</div>
				</v-tab-item>
			</template>

             <!-- 6. 新权利人 (可人工修改) -->
			<template>
				<v-tab href="#tab_new_person" key="tab_new_person" title="新权利人">
					<span>新权利人</span>
				</v-tab>
				<v-tab-item :eager='showTabItem' value="tab_new_person" key="tab_new_person">
					<div class="modules-div">
                        <v-form ref="form_new_person" lazy-validation>
                            <bit-title title="新所有权">
                                <template slot="btn">
                                    <v-btn v-if="(grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1  || grInfo.dwinfo.dwlb.indexOf( '审批' ) != -1 )&&ywData.hd.hdmc=='申请'" title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addzjr">
                                        <v-icon size="36">mdi-plus-circle</v-icon>
                                    </v-btn>
                                </template>
                            </bit-title>
                            <template v-for="(gr, index) in ywData.jd_gr">
                                <div v-if="gr.qllb=='所有权'" class="modules-content" :key="'new_gr_'+index">
                                
                                    <v-card outlined>
                                        <div class="tool-btn-div"  v-if="(grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1  || grInfo.dwinfo.dwlb.indexOf( '审批' ) != -1 )&&ywData.zjr.length<1&&ywData.hd.hdmc=='申请'" >
                                            <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                        </div>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <!-- 需求：姓名、身份证号、手机号 可修改 -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required :rules="formRules.NOEmpty"
                                                        label="姓名/名称" v-model="gr.grqch"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select required auto-grow label="证件名称" :items="$selectList.zjzl_ty" itemValue="dickey"
                                                    itemText="dicvalue"  v-model="gr.zjlb"></bit-select>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required :rules="formRules.IDCard"
                                                        label="证件号码" v-model="gr.zjhm"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required :rules="formRules.Phone"
                                                        label="手机号" v-model="gr.lxdh"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input  disabled auto-grow label="微信号" v-model="gr.wxno"></bit-input>
                                                </v-col>
                                                
                                            </v-row>
                                        </v-card-text>
                                    </v-card>
                                </div>
                            </template>
                             <template v-if="ywData.zjr.length > 0 ">
                                <template v-for="(gr, index) in ywData.zjr">
                                <div class="modules-content" v-if="gr.zjrlb === '将登代理人' ":key="'index_jd_dlr' + index">
                                    <v-card outlined>
                                    <div class="tool-btn-div"  v-if="(grInfo.dwinfo.dwlb.indexOf( '资规' ) != -1 || grInfo.dwinfo.dwlb.indexOf( '住建' ) != -1  || grInfo.dwinfo.dwlb.indexOf( '审批' ) != -1 )&&ywData.hd.hdmc=='申请'" >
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
                                        <v-row class="pa-0 ma-0" >
                                        <template>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" required auto-grow label="代理人全称"
                                                   :rules="formRules.NOEmpty"  v-model="gr.grqch"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select :disabled="!canEdit" noDefault required auto-grow label="证件名称"
                                                v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"
                                                :rules="formRules.NOEmpty"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" required auto-grow label="证件号码" :rules="formRules.NOEmpty" v-model="gr.zjhm"></bit-input>
                                            </v-col>
                                            <template >
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required auto-grow label="电话号码" v-model="gr.lxdh" :rules="formRules.NOEmpty"></bit-input>
                                                </v-col>
                                            </template>
                                         

                                        </template>
                                        </v-row>
                                    </v-card-text>
                                    </v-card>
                                </div>
                                </template>
                            </template>
                        </v-form>
					</div>
				</v-tab-item>
			</template>

            <template>
				<v-tab href="#tab_new_own" key="tab_new_own" title="新所有权">
					<span>新所有权</span>
					
				</v-tab>
				<v-tab-item :eager='showTabItem' value="tab_new_own" key="tab_new_own">
					<div class="modules-div">
                         
                        <v-form ref="form_new_own" lazy-validation>
                            <template v-for="(gr, index) in ywData.jd_ql.syq">
                                <div v-if="gr.qllb=='所有权'" class="modules-content" :key="'new_gr_'+index">
                                   
                                    <v-card outlined>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <!-- 需求：姓名、身份证号、手机号 可修改 -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input disabled required :rules="formRules.NOEmpty"
                                                        label="姓名/名称" v-model="gr.grqch"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input disabled auto-grow label="共有情况" v-model="gr.gyqk"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.gyqk == '按份共有'">
                                                    <bit-input disabled auto-grow label="共有份额" v-model="gr.gyfe" suffix="%"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input disabled auto-grow label="将登所有权证号" v-model="gr.djywzmzshm"></bit-input>
                                                </v-col>
                                                 <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input disabled auto-grow label="权利类型" v-model="gr.qllx"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select :disabled="!canEdit"  required :rules="formRules.Phone" auto-grow noDefault label="权利性质" v-model="gr.qlxz" :items="$selectList.qlxz" itemValue="dicvalue" itemText="dickey"></bit-select>
                                                </v-col>
                                                
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input disabled auto-grow date label="土地使用起始日期" v-model="gr.qlqsrq"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input disabled auto-grow date label="土地使用结束日期" v-model="gr.qljsrq"></bit-input>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                    </v-card>
                                </div>
                            </template>
                        </v-form>
					</div>
				</v-tab-item>
			</template>

            <template v-for="(ht, index) in htwh">
                <v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
                    <span>{{ht.mc}}</span>
                </v-tab>
                <v-tab-item :eager='true' :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
                    <template v-if="ht.lj.indexOf('editContractCol') != -1">
                            <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
                        </template>
                        <template v-else-if="ht.lj.indexOf('editContract') != -1">
                            <htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
                        </template>
                        <template v-else>
                            <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                        </template>
                </v-tab-item>
            </template>
            <!-- 这里是合同预览页签 -->
            <template v-for="(ht, index) in htyl">
                <v-tab  :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
                    <span>{{ht.mc}}</span>
                </v-tab>
                <v-tab-item :eager='true' :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
                    <template v-if="ht.lj.indexOf('editContractCol') != -1">
                        <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
                    </template>
                    <template v-else-if="ht.lj.indexOf('editContract') != -1">
                        <htwh :isComponent="true" :urlStr="ht.lj"></htwh>
                    </template>
                    <template v-else>
                        <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                    </template>
                </v-tab-item>
            </template>


			<!-- 9. 资料上传 -->
			<template>
				<v-tab href="#tab_fj" key="tab_fj" title="资料上传">
					<span>资料上传</span>
				
				</v-tab>
				<v-tab-item value="tab_fj" key="tab_fj">
                    <!-- 提示所需材料：申请表、身份证、不动产权证、更正证明材料、其它 -->
                    <div class="ma-2 caption grey--text">
                        * 请上传以下材料：1.申请表 2.身份证 3.不动产权证 4.更正证明材料 5.其它
                    </div>
					<up-load :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh"
						:uploadAble="canEdit"></up-load>
				</v-tab-item>
			</template>
		</v-tabs>
      
		<!-- 按钮 -->
		<btn ref="btn" v-if="!qianZiScan" :btnType="btnType"></btn>
	
	</div>
    <div v-if="qianZiScan" class="scan-div">
        <scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
    </div>
     
    </div>

</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import scan from '@/components/modules/scan.vue';


export default {
	components: { scan,htcol,htwh,htyl,btn, upLoad },
    name: 'detail_cqgz',
	data() {
		return {
			formRules,
			isLoad: true,
			tabArr: [],
			tab: 'tab_hd',
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            isDeveloper: false, // 是否开发企业
            isStaff: false, // 是否中心账号
			qianZiScan: false,
            versionType: window.baseConfig.versionType,
            tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			btnType: {},
			ywxh: '',
			ywbh: '',
			// 业务数据
			ywData: {},
            // 老数据快照（只读）
            oldYwData: {
                jd_gr: [],
				jd_f: {}
            },
			zjlbData: [], // 附件列表
            confirmData: {},
            grType: {},
			signType: null,
            showTabItem:false,
            // 字典模拟

            htwh:[],
            htyl:[],

            sfqzqzvalue: null,
            sfqzqzxz: [{ text: '是', value: "是" }, { text: '否', value: "否" }],

            externalDevices:null,
            allOpts:[]
         
		};
	},
    
       watch: {
        'ywData.jd_gr': {
            deep: true,
            handler(nVal, oVal) {
                if (this.ywdy.hddy.hdczqllb == '所有权') {
                    this.syqrOptsFn();
                    this.ywData.jd_ql.syq.forEach(ql => {
                    let yx = false;
                    this.ywData.jd_gr.forEach(gr => {
                        if (gr.qllb == '所有权' && gr.grlb == '受让方' && gr.zjhm == ql.zjhm && gr.grqch == ql.grqch) {
                        yx = true;
                        }
                    });
                    if (!yx) {
                        ql.sfyx = '0';
                        if (this.ywData.jd_ql.syq.length == 1) {
                            this.addQlFn()
                        }
                        this.ywData.jd_ql.syq.splice(this.ywData.jd_ql.syq.findIndex(val => val.sfyx && val.sfyx === '0'), this.ywData.jd_ql.syq.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
                    }
                    });
                }
            },
        
        },
    },
	computed: {
        // 是否可编辑全局控制
        canEdit() {
             // 只有首环节且未归档可编辑
             return this.ywdy?.hddy?.hdwzh === '首活动' && this.ywData.hd?.hdwzh === '首活动';
        }
    },
	async mounted() {
     
        // 角色判断
        if (this.grInfo.dwinfo) {
            if (this.grInfo.dwinfo.dwlb.indexOf('开发') >= 0) this.isDeveloper = true;
            if (this.grInfo.dwinfo.dwlb.indexOf('住建') >= 0 || this.grInfo.dwinfo.dwlb.indexOf('资规') >= 0 || this.grInfo.dwinfo.dwlb.indexOf('中心') >= 0) {
                this.isStaff = true;
            }
        }

        if(this.$root.$children[0].$refs.externalDevices){
			this.externalDevices = this.$root.$children[0].$refs.externalDevices;
		}

		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		} else {
			await this.$confirm('参数错误!', [{ text: '知道了' }]);
		}
	},
	methods: {
	
		async init() {
			await this.$loading.show();
			
			this.isLoad = true;
			this.btnType = {};
            let config = await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` })
           
            // 1. 获取业务定义
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
                // 2. 获取详情数据
                this.getGrlbDicFn(this.ywdy)
                await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async resData => {
                    this.ywData = resData;
                    this.confirmData = this.$bit.confirmDataFn(config, this.ywData, this.ywdy.hddy);
                    console.log(this.confirmData);
                    if (this.versionType.indexOf('铜陵') >= 0||this.versionType.indexOf('济源') >= 0) {
                        this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh }).then(res => {
                            if (res && res.ywsfxyqz == '是') {
                                this.sfqzqzvalue = '是'
                            }
                            if (res && res.ywsfxyqz == '否') {
                                this.sfqzqzvalue = '否'
                            }
                            if(this.ywData.hd.tlsfqzsj == '远程签名'){
                                this.sfqzqzvalue = '远程签名'
                            }
                        })
                    }
                     this.getHtFn()
                    //记录人与权力对应关系
                    this.ywData.jd_gr.forEach(item=>{
                        item.change_zjhm = item.zjhm
                    })
                    this.ywData.jd_ql.syq.forEach(item=>{
                        item.change_zjhm = item.zjhm
                    })
                    this.ywData.jd_ql.dyq.forEach(item=>{
                        item.change_zjhm = item.zjhm
                    })
                    this.ywData.jd_ql.xzq.forEach(item=>{
                        item.change_zjhm = item.zjhm
                    })
                    this.ywData.jd_ql.yyq.forEach(item=>{
                        item.change_zjhm = item.zjhm
                    })
                
                    // // 3. 处理开发企业逻辑：自动添加代理人
                    // if (this.isDeveloper && (!this.ywData.zjr || this.ywData.zjr.length === 0)) {
                    //     this.addDeveloperAgent();
                    // }

                    // 4. 获取附件列表
                    await this.getZjlbFn();
                    
                    // 5. 设置按钮
                    this.btnTypeFn();
                });
            });
		},
        
        
        addDeveloperAgent() {
            if (!this.ywData.zjr) this.ywData.zjr = [];
            this.ywData.zjr.push({
                grqch: this.grInfo.grqch, // 当前登录人姓名
                zjhm: this.grInfo.zjhm,   // 当前登录人身份证
                lxdh: this.grInfo.lxdh,   // 当前登录人电话
                zjlb: '居民身份证',
                zjrlb: '代理人',
                grlb: '代理人'
            });
        },

		async getZjlbFn() {
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(res => {
				this.zjlbData = res.total;
			});
		},
        //根据ywbh获取合同
        async getHtFn(callback) {
            this.htwh = [];
            this.htyl = [];
            let dqwqlb = this.ywdy.hddy.hdczqllb;
            let ydjd = '';
            if(this.$bit.isYDFn(this.ywData,this.ywdy.hddy)=='是'){
                ydjd += '已登';
            }
            if(this.$bit.isJDFn(this.ywData,this.ywdy.hddy)=='是'){
                ydjd += '将登';
            }
            let sfkbj = 0
            await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
                if (res.htwh) {
                    this.htwh = res.htwh ? res.htwh : [];
                }
                if (res.htyl) {
                    this.htyl = res.htyl ? res.htyl : [];
                }
                if (callback) {
                    callback();
                }
            }).catch(async err => {
                await this.$loading.hide();
            });
        },

		btnTypeFn() {
			if (this.canEdit) {
                this.showTabItem = true
				this.btnType = {
					tip: '请核对新旧信息是否一致，确认无误后提交！',
					btns: [
						{
							str: `保存`,
							color: '#1976d2',
							fn: async () => {
								this.saveDataFn(async () => {
                                    this.init()
                                    this.$confirm('保存成功', [{ text: '知道了' }]);
								});
							}
						},
						{
							str: `提交`,
							color: '#1976d2',
							fn: async () => {
                                if (this.formValidateFn()) {
                                    if (this.$bit.deviceType == 'PC' ) {
                                        await this.$loading.show();
                                        this.saveDataFn(()=>{
                                            this.$loading.hide();
                                            this.signType = 1
                                            this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                                            this.qianZiScan = true
                                            
                                        })
                                    } else {
                                        this.saveDataFn(()=>{
                                            this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                                this.$loading.show();
                                                this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                                                    this.$loading.hide();
                                                    this.$confirm(`提交成功!`, [{
                                                    text: '知道了', onPress: async () => {
                                                        await this.$bit.router.replace('/list_history');
                                                    }
                                                    }])
                                                })
                                            })
                                        })
                                        
                                    }
                                }else {
                                    this.$confirm('请完善红色必填项信息', [{ text: '知道了' }]);
                                }
							}
						}
					]
				};
			}
            console.log('1111')
			this.isLoad = false;
			this.$loading.hide();
            
        
		},

		async saveDataFn(callback) {
			await this.$loading.show();
			let saveDataObj = JSON.parse(JSON.stringify(this.ywData));
            saveDataObj.jd_gr.forEach(item=>{
              if(item.qllb=='所有权'){
                    saveDataObj.jd_gr.forEach(ql=>{
                        if(item.change_zjhm == ql.change_zjhm){
                            ql.grqch = item.grqch
                            ql.zjhm = item.zjhm
                            ql.lxdh = item.lxdh
                        }
                    })
                }
            })
            //这里将人权数据统一
            saveDataObj.jd_ql.syq.forEach(ql=>{
                saveDataObj.jd_gr.forEach(gr=>{
                    if(ql.change_zjhm == gr.change_zjhm){
                        ql.grqch = gr.grqch
                        ql.zjhm = gr.zjhm
                    }
                })
            })
             saveDataObj.jd_ql.dyq.forEach(ql=>{
                saveDataObj.jd_gr.forEach(gr=>{
                    if(ql.change_zjhm == gr.change_zjhm){
                        ql.grqch = gr.grqch
                        ql.zjhm = gr.zjhm
                    }
                })
            })
             saveDataObj.jd_ql.xzq.forEach(ql=>{
                saveDataObj.jd_gr.forEach(gr=>{
                    if(ql.change_zjhm == gr.change_zjhm){
                        ql.grqch = gr.grqch
                        ql.zjhm = gr.zjhm
                    }
                })
            })
             saveDataObj.jd_ql.yyq.forEach(ql=>{
                saveDataObj.jd_gr.forEach(gr=>{
                    if(ql.change_zjhm == gr.change_zjhm){
                        ql.grqch = gr.grqch
                        ql.zjhm = gr.zjhm
                    }
                })
            })
            saveDataObj.jd_f = saveDataObj.yd_f
			await this.$api.saveData(saveDataObj).then(res => {
                this.$loading.hide();
				if (callback) callback();
			}).catch(() => {
                this.$loading.hide();
            });
		},

		formValidateFn() {
            let valid = true;
            // 校验新不动产
            if (this.$refs.form_new_house && !this.$refs.form_new_house.validate()) {
                this.tab = 'tab_new_house';
                valid = false;
            }
            // 校验新权利人
            if (this.$refs.form_new_person && !this.$refs.form_new_person.validate()) {
                this.tab = 'tab_new_person';
                valid = false;
            }
             // 校验新所有权
            if (this.$refs.form_new_own && !this.$refs.form_new_own.validate()) {
                this.tab = 'tab_new_own';
                valid = false;
            }
             // 校验业务基本信息
            if (this.$refs.form_hd && !this.$refs.form_hd.validate()) {
                this.tab = 'tab_hd';
                valid = false;
            }
			return valid;
		},
        //将登
        addGrFn(){
            let gr = {}
            this.modulesData.jd_gr.forEach(item=>{
                if(item.qllb=='所有权'&&(gr.ql_gyqk==''||gr.ql_gyqk==undefined||gr.ql_gyqk==null)){
                    gr.ql_gyqk = item.ql_gyqk
                }
            })
            this.modulesData.jd_gr.push({
                qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
                grlb:'受让方',
                grqch: gr.grqch?gr.grqch:'',
                zjlb: gr.zjlb?gr.zjlb:'居民身份证',
                zjhm: gr.zjhm?gr.zjhm:'',
                lxdh: gr.lxdh?gr.lxdh:'',
                hj: gr.hj?gr.hj:'',
                wxno: gr.wxno?gr.wxno:'',
                dz: gr.dz?gr.dz:'',
                mz: gr.mz?gr.mz:'',
                gj: gr.gj?gr.gj:'',
                sshy: gr.sshy?gr.sshy:'',
                fzjg: gr.fzjg?gr.fzjg:'',
                sfyx: '1',
                ql_gyqk:gr.ql_gyqk?gr.ql_gyqk:'',
            })
            
        },

        DZQMQZ() {
            if (this.ywdy.hddy.hdwzh == '首活动' && this.ywData.hd.hdwzh == '首活动' ) {
                return true
            } else {
                return false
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
                    this.ywData.hd.tlsfqzsj = ''
                    this.$api.saveData(this.ywData)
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
                    this.ywData.hd.tlsfqzsj = '远程签名'
                    this.$api.saveData(this.ywData)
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
                    this.ywData.hd.tlsfqzsj = ''
                    this.$api.saveData(this.ywData)
                    await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: this.ywbh })
                    await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
                    this.$eventBus.$emit("dzqzqz", '是')
                    this.$loading.hide()
                    }
                },
                ])


            }
        },
        closeFn(e, res) {
            // 创建自定义事件
            var event = document.createEvent("HTMLEvents");
            // 初始化testEvent事件
            event.initEvent("signatureBack", false, true);
            event.data = { imgdata: res };
            document.querySelector(".bit-signature").remove();
            // 触发自定义事件
            window.dispatchEvent(event);
        },
        close(data) {
            this.qianZiScan = data;
            this.init();
        },
         //外设签名(先实名在签名)
		signature(gr) {
            let params = {
                gr: {
                    grqch: gr.grqch,
                    zjhm: gr.zjhm,
                    zjlb: gr.zjlb,
                },
                name: "signbitKycFn", //signature 只进行签名 需进行人脸核身签名时需传入参数 signbitKycFn
                uuid: this.$bit.uuid(),
            };
            this.externalDevices.signature(params).then(async (res1) => {
                this.$loading.show();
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
                this.$bit.autoUpLoadFn(arr, this.ywbh).then(async (res) => {
                    try {
                    this.$parent.$parent.$children[
                        this.$parent.$parent.$children.length - 1
                    ].$children[0].refresh();
                    await this.$loading.hide();
                    } catch (e) {
                    await this.$loading.hide();
                    }
                });
            }).catch(err=>{
                console.log(err)
            });
            
             
		},
           //返回syqrOpts
        syqrOptsFn() {
        if (this.ywdy.hddy.hdczqllb == '所有权') {
            this.syqrOpts = [];
            this.syqrOpts = this.ywData.jd_gr.filter(item => {
            if (item.qllb == '所有权' && item.grlb == '受让方' && item.zjhm) {
                return item;
            }
            });
        }
        },
        //添加权利
        addQlFn() {
            this.ywData = this.$bit.addJDQLFn(this.ywData, this.ywdy.hddy, {});
        },
        //将登
        addGrFn(gr) {
             this.ywData.jd_gr.push({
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
        },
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
            this.ywData.zjr.push(zjrObj);
            this.$forceUpdate()
        },
        delGrFn(gr) {
            gr.sfyx = '0';
            this.ywData.zjr.splice(this.ywData.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.ywData.zjr.findIndex(val => val.sfyx && val.sfyx === '0') > -1 ? 1 : 0);
         },
	}
};
</script>

<style lang="scss" scoped>
.page{
    box-sizing: border-box;
    width: 100%;
    position: fixed;
    z-index: 4;
    top: 60px;
    left: 0;
   
    height: 100%;
}
.scan-div{
    position: absolute;
    top:50px;
    left: calc(40%);
}
.page-content{
    box-sizing: border-box;
    padding: 10px;
    height: calc(100% - 120px);
    overflow-y: scroll;
    overflow-x: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: calc(100% - 100px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
::v-deep .v-window__container{
   
}
.tool-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -4px;
  padding: 2px 9px 0;
}
</style>