<template>
	<div class="page-correction" ref="pageCorrection" v-if="!isLoad">
		<v-tabs v-model="tab" class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active
			:centered="false" :vertical="$bit.deviceType == 'PC' ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined"
			v-if="!qianZiScan">
			
            <!-- 1. 业务信息 -->
			<template>
				<v-tab href="#tab_hd" key="tab_hd" title="业务">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd`) }}</span>
				</v-tab>
				<v-tab-item value="tab_hd" key="tab_hd">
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
                                                <bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input required :disabled="!canEdit" auto-grow
													label="更正原因" v-model="ywData.hd.gzyy"
													:rules="formRules.NOEmpty"></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
												<bit-input :disabled="!canEdit" auto-grow
													label="备注" v-model="ywData.hd.bz"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>

			<!-- 2. 老不动产 (只读) -->
			<template>
				<v-tab href="#tab_old_house" key="tab_old_house" title="老不动产">
					<span>老不动产</span>
					<span class="bit-hidden">{{ initTabFn(`tab_old_house`) }}</span>
				</v-tab>
				<v-tab-item value="tab_old_house" key="tab_old_house">
					<div class="modules-div">
                        <div class="modules-content">
                            <v-card outlined>
                                <v-card-text class="pa-1 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="坐落" v-model="oldYwData.jd_f.zl"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="不动产单元号" v-model="oldYwData.jd_f.bdcdyh"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="建筑面积" v-model="oldYwData.jd_f.jzmj" suffix="㎡"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="规划用途" v-model="oldYwData.jd_f.ghyt"></bit-input>
                                        </v-col>
                                    </v-row>
                                </v-card-text>
                            </v-card>
                        </div>
					</div>
				</v-tab-item>
			</template>

            <!-- 3. 老权利人 (只读) -->
			<template>
				<v-tab href="#tab_old_person" key="tab_old_person" title="老权利人">
					<span>老权利人</span>
					<span class="bit-hidden">{{ initTabFn(`tab_old_person`) }}</span>
				</v-tab>
				<v-tab-item value="tab_old_person" key="tab_old_person">
					<div class="modules-div">
                        <template v-for="(gr, index) in oldYwData.jd_gr">
                             <div class="modules-content" :key="'old_gr_'+index">
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled label="权利人名称" v-model="gr.grqch"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled label="证件号码" v-model="gr.zjhm"></bit-input>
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
					<span class="bit-hidden">{{ initTabFn(`tab_old_own`) }}</span>
				</v-tab>
				<v-tab-item value="tab_old_own" key="tab_old_own">
					<div class="modules-div">
                         <div class="modules-content">
                            <v-card outlined>
                                <v-card-text class="pa-1 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="权利类型" v-model="oldYwData.jd_f.qllx"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="权利性质" v-model="oldYwData.jd_f.qlxz"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled label="共有情况" v-model="oldYwData.jd_f.gyqk"></bit-input>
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
					<span class="bit-hidden">{{ initTabFn(`tab_new_house`) }}</span>
				</v-tab>
				<v-tab-item value="tab_new_house" key="tab_new_house">
					<div class="modules-div">
                        <v-form ref="form_new_house" lazy-validation>
                            <div class="modules-content">
                                <div class="bit-title"><bit-title title="更正后房屋信息"></bit-title></div>
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <!-- 坐落通常不允许随意更正，除非是地址变更业务，此处保持只读或按需开放 -->
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
                                                <bit-input disabled label="坐落" v-model="ywData.jd_f.zl"></bit-input>
                                            </v-col>
                                            <!-- 需求：建筑结构、规划用途、房屋类型、户型结构、建筑面积、套内建筑面积、所在层 可修改 -->
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select :disabled="!canEdit" label="建筑结构" :items="dic.jzjg" v-model="ywData.jd_f.jzjg"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select :disabled="!canEdit" label="规划用途" :items="dic.ghyt" v-model="ywData.jd_f.ghyt"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select :disabled="!canEdit" label="房屋类型" :items="dic.fwlx" v-model="ywData.jd_f.fwlx"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" label="户型结构" v-model="ywData.jd_f.hxjg"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" type="number" label="建筑面积" v-model="ywData.jd_f.jzmj" suffix="㎡"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" type="number" label="套内建筑面积" v-model="ywData.jd_f.tnjzmj" suffix="㎡"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" label="所在层" v-model="ywData.jd_f.szc"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" label="总层数" v-model="ywData.jd_f.zcs"></bit-input>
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
					<span class="bit-hidden">{{ initTabFn(`tab_new_person`) }}</span>
				</v-tab>
				<v-tab-item value="tab_new_person" key="tab_new_person">
					<div class="modules-div">
                        <v-form ref="form_new_person" lazy-validation>
                            <template v-for="(gr, index) in ywData.jd_gr">
                                <div class="modules-content" :key="'new_gr_'+index">
                                    <div class="bit-title"><bit-title :title="`权利人 ${index+1}`"></bit-title></div>
                                    <v-card outlined>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <!-- 需求：姓名、身份证号、手机号 可修改 -->
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required :rules="formRules.NOEmpty"
                                                        label="姓名/名称" v-model="gr.grqch"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                     <bit-select :disabled="!canEdit" label="证件种类" :items="dic.zjlb" v-model="gr.zjlb"></bit-select>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required :rules="formRules.IDCard"
                                                        label="证件号码" v-model="gr.zjhm"></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input :disabled="!canEdit" required :rules="formRules.Phone"
                                                        label="手机号" v-model="gr.lxdh"></bit-input>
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

            <!-- 7. 新所有权 (可人工修改) -->
			<template>
				<v-tab href="#tab_new_own" key="tab_new_own" title="新所有权">
					<span>新所有权</span>
					<span class="bit-hidden">{{ initTabFn(`tab_new_own`) }}</span>
				</v-tab>
				<v-tab-item value="tab_new_own" key="tab_new_own">
					<div class="modules-div">
                        <v-form ref="form_new_own" lazy-validation>
                            <div class="modules-content">
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled label="权利类型" v-model="ywData.jd_f.qllx"></bit-input>
                                            </v-col>
                                            <!-- 需求：权利性质可人工修正 -->
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-select :disabled="!canEdit" required :rules="formRules.NOEmpty"
                                                    label="权利性质" :items="dic.qlxz" v-model="ywData.jd_f.qlxz"></bit-select>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :disabled="!canEdit" label="共有情况" v-model="ywData.jd_f.gyqk"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-date :disabled="!canEdit" date label="权利开始时间" v-model="ywData.jd_f.qsri"></bit-date>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-date :disabled="!canEdit" date label="权利结束时间" v-model="ywData.jd_f.zzrq"></bit-date>
                                            </v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </v-form>
					</div>
				</v-tab-item>
			</template>

            <!-- 8. 询问笔录 -->
			<template>
				<v-tab href="#tab_xwbl" key="tab_xwbl" title="询问笔录">
					<span>询问笔录</span>
					<span class="bit-hidden">{{ initTabFn(`tab_xwbl`) }}</span>
				</v-tab>
				<v-tab-item value="tab_xwbl" key="tab_xwbl">
					<div class="modules-div">
                        <v-form ref="form_xwbl" lazy-validation>
                            <div class="modules-content">
                                <div class="bit-title"><bit-title title="询问笔录"></bit-title></div>
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12">
                                                <div class="text-subtitle-1 mb-2">1. 申请更正登记的原因是什么？</div>
                                                <bit-input :disabled="!canEdit" textarea auto-grow rows="3" v-model="ywData.xwbl.q1"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12">
                                                <div class="text-subtitle-1 mb-2">2. 是否提供了证明发生错误的材料？</div>
                                                <v-radio-group v-model="ywData.xwbl.q2" row :disabled="!canEdit">
                                                    <v-radio label="是" value="是"></v-radio>
                                                    <v-radio label="否" value="否"></v-radio>
                                                </v-radio-group>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12">
                                                <div class="text-subtitle-1 mb-2">3. 是否清楚更正登记的法律后果？</div>
                                                 <v-radio-group v-model="ywData.xwbl.q3" row :disabled="!canEdit">
                                                    <v-radio label="是" value="是"></v-radio>
                                                    <v-radio label="否" value="否"></v-radio>
                                                </v-radio-group>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12">
                                                <bit-input :disabled="!canEdit" label="其他补充情况" textarea rows="2" v-model="ywData.xwbl.bz"></bit-input>
                                            </v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </v-form>
					</div>
				</v-tab-item>
			</template>

			<!-- 9. 资料上传 -->
			<template>
				<v-tab href="#tab_fj" key="tab_fj" title="资料上传">
					<span>资料上传</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj`) }}</span>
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
		<btn ref="btn" :btnType="btnType"></btn>
		<scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType"
			:signType="signType" :confirm="confirmData"></scan>
	</div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import scan from '@/components/modules/scan.vue';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';

export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
	components: { btn, upLoad, scan },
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
			btnType: {},
			ywxh: '',
			ywbh: '',
			// 业务数据
			ywData: {
				hd: {
                    gzyy: '',
                    bz: ''
                },
				jd_gr: [],
				jd_f: {},
                zjr: [], // 代理人
                xwbl: { // 询问笔录初始化
                    q1: '因信息录入错误/原始证件信息变更，特申请更正。',
                    q2: '是',
                    q3: '是',
                    bz: ''
                }
			},
            // 老数据快照（只读）
            oldYwData: {
                jd_gr: [],
				jd_f: {}
            },
			zjlbData: [], // 附件列表
            confirmData: {},
            grType: {},
			signType: null,
            // 字典模拟
            dic: {
                jzjg: ['钢筋混凝土结构', '砖混结构', '钢结构', '其他'],
                ghyt: ['住宅', '商业', '办公', '车库'],
                fwlx: ['商品房', '房改房', '经济适用房'],
                zjlb: ['居民身份证', '营业执照', '护照'],
                qlxz: ['国有建设用地使用权/房屋所有权', '划拨', '出让']
            }
		};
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

		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;
			await this.init();
		} else {
			await this.$confirm('参数错误!', [{ text: '知道了' }]);
		}
	},
	methods: {
		close(data) {
			this.qianZiScan = data;
			this.init();
		},
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			this.btnType = {};

            // 1. 获取业务定义
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
                // 2. 获取详情数据
                await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async resData => {
                    this.ywData = resData;
                    
                    // 初始化询问笔录对象如果后端没返回
                    if(!this.ywData.xwbl) {
                        this.$set(this.ywData, 'xwbl', {
                            q1: '因信息录入错误/原始证件信息变更，特申请更正。',
                            q2: '是',
                            q3: '是',
                            bz: ''
                        });
                    }

                    // 创建老数据快照 (深拷贝)
                    this.oldYwData = JSON.parse(JSON.stringify(resData));

                    // 3. 处理开发企业逻辑：自动添加代理人
                    if (this.isDeveloper && (!this.ywData.zjr || this.ywData.zjr.length === 0)) {
                        this.addDeveloperAgent();
                    }

                    // 4. 获取附件列表
                    await this.getZjlbFn();
                    
                    // 5. 设置按钮
                    this.btnTypeFn();
                });
            });
		},
        
        // 开发企业账号下，申请人直接是代理人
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

		btnTypeFn() {
			if (this.canEdit) {
				this.btnType = {
					tip: '请核对新旧信息是否一致，确认无误后提交！',
					btns: [
						{
							str: `保存`,
							color: '#FF9652',
							fn: async () => {
								this.saveDataFn(async () => {
                                    this.$confirm('保存成功', [{ text: '知道了' }]);
								});
							}
						},
						{
							str: `提交`,
							color: '#1976d2',
							fn: async () => {
								if (this.formValidateFn()) {
                                    // 检查是否上传了必须材料 (简单校验)
                                    // if(this.zjlbData.length === 0) { ... }

									this.$loading.show();
                                    await this.saveDataFn();
                                    
                                    // 中心/员工账号直接提交
									if (this.isStaff) {
                                        await this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(() => {
                                            this.$loading.hide();
                                            this.$confirm('提交成功!', [{ text: '知道了', onPress: () => this.$bit.router.replace('/list_history') }]);
                                        });
									} else {
                                        // 个人/企业需要人脸/签字
                                        this.$loading.hide();
                                        this.qianZiScan = true;
                                        this.signType = 1; 
									}
								} else {
                                    this.$confirm('请完善红色必填项信息', [{ text: '知道了' }]);
                                }
							}
						}
					]
				};
			}
			this.isLoad = false;
			this.$loading.hide();
            
            // 调整布局高度
            this.$nextTick(() => {
                if(this.$refs.btn && this.$refs.btn.$el) {
                    let btnHeight = this.$refs.btn.$el.offsetHeight;
				    this.$refs.pageCorrection.style.height = `calc(100% - ${btnHeight + 60}px)`;
                }
            });
		},

		async saveDataFn(callback) {
			await this.$loading.show();
			let saveDataObj = JSON.parse(JSON.stringify(this.ywData));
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
		}
	}
};
</script>

<style lang="scss" scoped>
.page-correction {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    overflow-y: auto;
}
.modules-div {
    padding: 5px;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
}
</style>