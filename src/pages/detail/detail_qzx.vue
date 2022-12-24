<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad" :style="{width:versionType.indexOf('汉中')!=-1?'calc(100% - 256px)':'100%',left:versionType.indexOf('汉中')!=-1?'256px':'0'}">
		<v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :prev-icon="undefined" :next-icon="undefined" ref="bitTabsRef">
			<!-- 业务 -->
			<template >
				<v-tab href="#tab_hd_0">
					<span>业务</span>
					<span class="bit-hidden">{{ initTabFn(`tab_hd_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_hd_0`" :key="`tab_hd_0`">
					<div class="modules-div">
						<v-form ref="form_hd_1" lazy-validation>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="llywmc" itemValue="ywdyxh"></bit-select>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh" :hint="ywbh?'':'保存后回显业务编号'"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
						</v-form>
					</div>
				</v-tab-item>
			</template>
			<!-- 楼栋 -->
			<template >
				<v-tab href="#tab_zh_0">
					<span>楼栋</span>
					<span class="bit-hidden">{{ initTabFn(`tab_zh_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_zh_0`" :key="`tab_zh_0`">
					<div style="display: flex;justify-content: space-between;align-items: flex-start;">
						<div class="l" style="flex: 1;margin-right: 5px;">
							<bit-title title="期楼栋"></bit-title>
							<div class="modules-div">
								<div class="modules-content">
									<v-card outlined>
										<v-card-text class="pa-1 pb-3 pt-1">
											<v-row class="pa-0 ma-0">
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
													<bit-input disabled auto-grow label="楼号" v-model="ywData.zh.qzh.lh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
													<bit-input disabled auto-grow label="坐落" v-model="ywData.zh.qzh.zl"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
													<bit-input disabled auto-grow label="楼号" v-model="ywData.zh.qzh.lh"></bit-input>
												</v-col>
												<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
													<bit-input disabled auto-grow label="坐落" v-model="ywData.zh.qzh.zl"></bit-input>
												</v-col>
											</v-row>
										</v-card-text>
									</v-card>
								</div>
							</div>
						</div>
						<div class="r" style="flex: 1;margin-left: 5px;">
							<bit-title title="现楼栋"></bit-title>
							<div class="modules-div">
								<v-form ref="form_zh_0" lazy-validation>
									<div class="modules-content">
										<v-card outlined>
											<v-card-text class="pa-1 pb-3 pt-1">
												<v-row class="pa-0 ma-0">
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
														<bit-input auto-grow label="楼号" v-model="ywData.zh.xzh.lh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
														<bit-input auto-grow label="坐落" v-model="ywData.zh.xzh.zl"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
														<bit-input auto-grow label="楼号" v-model="ywData.zh.xzh.lh"></bit-input>
													</v-col>
													<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
														<bit-input auto-grow label="坐落" v-model="ywData.zh.xzh.zl"></bit-input>
													</v-col>
												</v-row>
											</v-card-text>
										</v-card>
									</div>
								</v-form>
							</div>
						</div>
					</div>
				</v-tab-item>
			</template>
			<!-- 房屋 -->
			<template >
				<v-tab href="#tab_f_0">
					<span>房屋</span>
					<span class="bit-hidden">{{ initTabFn(`tab_f_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_f_0`" :key="`tab_f_0`">
					<div class="f_div">
						<div class="f_tool_div">1</div>
						<div class="f_list_div">2</div>
					</div>
				</v-tab-item>
			</template>
			<!-- 附件 -->
			<template >
				<v-tab href="#tab_fj_0">
					<span>附件</span>
					<span class="bit-hidden">{{ initTabFn(`tab_fj_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_fj_0`" :key="`tab_fj_0`">
						<up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动'"></up-load>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType" style="background-color: #fff;"></btn>
		
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';

export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { btn,upLoad },
	name:'detail_qzx',
	data() {
		return {
			formRules,
			tab:'tab_hd_0',
			tabArr: [],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			ywbh: '',
			ywxh: '',
			ywdy: null,
			ywData:{},
			btnType:{},
			zjlbData: [],
			listLoad:false,
			isFQR:'',
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		if(this.$route.query.ywxh&&this.$route.query.ywbh){
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;	
			await this.init();
		}else{
			await this.$loading.hide();
			await this.$confirm('参数错误,缺少ywxh或ywbh!', [
				{
					text: '知道了'
				}
			]);
		}
		
	},
	async beforeRouteLeave(to, from, next) {
		this.hiddenLoadFn(false);
		next();
	},
	methods: {
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			await this.getYwdyFn(async () => {
				await this.getDetailDataFn(async ()=>{
					await this.getZjlbFn(async () => {
						this.btnTypeFn();
					})
				})
			});
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//获取业务详情
		async getDetailDataFn(callback){
			this.isFQR = '是';
			this.ywData = {
    "ywxh": "8093",
		ywbh:'123456789',
    "hd": {
        "ywxlxh": 8093,
				ywbh:'123456789'
    },
    "zh": {
        "qzh": {
            "zhbm": "",
            "jzjg3": "",
            "jzjg1": "",
            "jzjg2": "",
            "jgrq": "",
            "dscs": "",
            "zhdjdydm": "中兴西大街100号保利云上3号楼",
            "dwqch": "",
            "lxh": "",
            "jzwjbjg": "",
            "dwzjhm": "",
            "ghyt1": "",
            "ghyt2": "",
            "zcs": "",
            "dxcs": "",
            "xqyh": "100号保利云上",
            "zl": "中兴西大街100号保利云上3号楼",
            "jzhwzht": 2,
            "xmmc": "100号保利云上",
            "zts": "",
            "jzwjbyt": "",
            "xq": "100号保利云上",
            "ljx": "中兴西大街",
            "sfxs": true,
            "lh": "3号楼",
            "uuid": "bujwdzy1f30f23f"
        },
        "xzh": {
            "zhbm": "",
            "jzjg3": "",
            "jzjg1": "",
            "jzjg2": "",
            "jgrq": "",
            "dscs": "",
            "zhdjdydm": "中兴西大街100号保利云上3号楼",
            "dwqch": "",
            "lxh": "",
            "jzwjbjg": "",
            "dwzjhm": "",
            "ghyt1": "",
            "ghyt2": "",
            "zcs": "",
            "dxcs": "",
            "xqyh": "100号保利云上",
            "zl": "中兴西大街100号保利云上3号楼",
            "jzhwzht": 2,
            "xmmc": "100号保利云上",
            "zts": "",
            "jzwjbyt": "",
            "xq": "100号保利云上",
            "ljx": "中兴西大街",
            "sfxs": true,
            "lh": "3号楼",
            "uuid": "bujwdzy1f30f23f"
        },
        "f": [
            {
                "qf": {
                    "hh": "",
                    "qsc": -1,
                    "fh": "-102",
                    "ywbjsj": "2022-01-26 11:40:18",
                    "choose": "true",
                    "syq": "true",
                    "ghyt": "地下室",
                    "mylc": "-1",
                    "hx": "一居室",
                    "yyq": "true",
                    "dy": "无单元",
                    "tnjzmj": 90,
                    "ftjzmj": 10,
                    "jzmj": 100,
                    "fwxz": "市场化商品房",
                    "ywxl": "",
                    "ywlb": "测绘成果备案新建",
                    "fwlx": "仓储用房",
                    "xzq": "true",
                    "zhzhc": -1,
                    "fbm": "9876540000024097",
                    "zl": "中兴西大街100号保利云上3号楼-1层无单元-102",
                    "chx": "东",
                    "hxjg": "平层",
                    "hdjdydm": "9876543211000000000F00010002",
                    "dyq": "true",
                    "jzjg": "钢筋混凝土结构"
                },
                "xf": [
                    {
                        "hh": "",
                        "qsc": -1,
                        "fh": "-102",
                        "ywbjsj": "2022-01-26 11:40:18",
                        "choose": "true",
                        "syq": "true",
                        "ghyt": "地下室",
                        "mylc": "-1",
                        "hx": "一居室",
                        "yyq": "true",
                        "dy": "无单元",
                        "tnjzmj": 90,
                        "ftjzmj": 10,
                        "jzmj": 100,
                        "fwxz": "市场化商品房",
                        "ywxl": "",
                        "ywlb": "测绘成果备案新建",
                        "fwlx": "仓储用房",
                        "xzq": "true",
                        "zhzhc": -1,
                        "fbm": "9876540000024097",
                        "zl": "中兴西大街100号保利云上3号楼-1层无单元-102",
                        "chx": "东",
                        "hxjg": "平层",
                        "hdjdydm": "9876543211000000000F00010002",
                        "dyq": "true",
                        "jzjg": "钢筋混凝土结构"
                    }
                ]
            },
            {
                "qf": {
                    "hh": "",
                    "qsc": -1,
                    "fh": "-101",
                    "ywbjsj": "2022-01-26 11:40:18",
                    "choose": "true",
                    "syq": "true",
                    "ghyt": "地下室",
                    "mylc": "-1",
                    "hx": "一居室",
                    "yyq": "true",
                    "dy": "无单元",
                    "tnjzmj": 90,
                    "ftjzmj": 10,
                    "jzmj": 100,
                    "fwxz": "市场化商品房",
                    "ywxl": "",
                    "ywlb": "测绘成果备案新建",
                    "fwlx": "仓储用房",
                    "xzq": "true",
                    "zhzhc": -1,
                    "fbm": "9876540000024096",
                    "zl": "中兴西大街100号保利云上3号楼-1层无单元-101",
                    "chx": "东",
                    "hxjg": "平层",
                    "hdjdydm": "9876543211000000000F00010001",
                    "dyq": "true",
                    "jzjg": "钢筋混凝土结构"
                },
                "xf": [
                    {
                        "hh": "",
                        "qsc": -1,
                        "fh": "-101",
                        "ywbjsj": "2022-01-26 11:40:18",
                        "choose": "true",
                        "syq": "true",
                        "ghyt": "地下室",
                        "mylc": "-1",
                        "hx": "一居室",
                        "yyq": "true",
                        "dy": "无单元",
                        "tnjzmj": 90,
                        "ftjzmj": 10,
                        "jzmj": 100,
                        "fwxz": "市场化商品房",
                        "ywxl": "",
                        "ywlb": "测绘成果备案新建",
                        "fwlx": "仓储用房",
                        "xzq": "true",
                        "zhzhc": -1,
                        "fbm": "9876540000024096",
                        "zl": "中兴西大街100号保利云上3号楼-1层无单元-101",
                        "chx": "东",
                        "hxjg": "平层",
                        "hdjdydm": "9876543211000000000F00010001",
                        "dyq": "true",
                        "jzjg": "钢筋混凝土结构"
                    }
                ]
            },
            {
                "qf": {
                    "hh": "",
                    "qsc": 1,
                    "fh": "102",
                    "ywbjsj": "2022-01-26 11:40:18",
                    "choose": "true",
                    "syq": "true",
                    "ghyt": "住宅",
                    "mylc": "1",
                    "hx": "一居室",
                    "yyq": "true",
                    "dy": "无单元",
                    "tnjzmj": 90,
                    "ftjzmj": 10,
                    "jzmj": 100,
                    "fwxz": "市场化商品房",
                    "ywxl": "",
                    "ywlb": "测绘成果备案新建",
                    "fwlx": "住宅",
                    "xzq": "true",
                    "zhzhc": 1,
                    "fbm": "9876540000024099",
                    "zl": "中兴西大街100号保利云上3号楼1层无单元102室",
                    "chx": "东",
                    "hxjg": "平层",
                    "hdjdydm": "9876543211000000000F00010004",
                    "dyq": "true",
                    "jzjg": "钢筋混凝土结构"
                },
                "xf": [
                    {
                        "hh": "",
                        "qsc": 1,
                        "fh": "102",
                        "ywbjsj": "2022-01-26 11:40:18",
                        "choose": "true",
                        "syq": "true",
                        "ghyt": "住宅",
                        "mylc": "1",
                        "hx": "一居室",
                        "yyq": "true",
                        "dy": "无单元",
                        "tnjzmj": 90,
                        "ftjzmj": 10,
                        "jzmj": 100,
                        "fwxz": "市场化商品房",
                        "ywxl": "",
                        "ywlb": "测绘成果备案新建",
                        "fwlx": "住宅",
                        "xzq": "true",
                        "zhzhc": 1,
                        "fbm": "9876540000024099",
                        "zl": "中兴西大街100号保利云上3号楼1层无单元102室",
                        "chx": "东",
                        "hxjg": "平层",
                        "hdjdydm": "9876543211000000000F00010004",
                        "dyq": "true",
                        "jzjg": "钢筋混凝土结构"
                    }
                ]
            },
            {
                "qf": {
                    "hh": "",
                    "qsc": 1,
                    "fh": "101",
                    "ywbjsj": "2022-01-26 11:40:18",
                    "choose": "true",
                    "syq": "true",
                    "ghyt": "住宅",
                    "mylc": "1",
                    "hx": "一居室",
                    "yyq": "true",
                    "dy": "无单元",
                    "tnjzmj": 90,
                    "ftjzmj": 10,
                    "jzmj": 100,
                    "fwxz": "市场化商品房",
                    "ywxl": "",
                    "ywlb": "测绘成果备案新建",
                    "fwlx": "住宅",
                    "xzq": "true",
                    "zhzhc": 1,
                    "fbm": "9876540000024098",
                    "zl": "中兴西大街100号保利云上3号楼1层无单元101室",
                    "chx": "东",
                    "hxjg": "平层",
                    "hdjdydm": "9876543211000000000F00010003",
                    "dyq": "true",
                    "jzjg": "钢筋混凝土结构"
                },
                "xf": [
                    {
                        "hh": "",
                        "qsc": 1,
                        "fh": "101",
                        "ywbjsj": "2022-01-26 11:40:18",
                        "choose": "true",
                        "syq": "true",
                        "ghyt": "住宅",
                        "mylc": "1",
                        "hx": "一居室",
                        "yyq": "true",
                        "dy": "无单元",
                        "tnjzmj": 90,
                        "ftjzmj": 10,
                        "jzmj": 100,
                        "fwxz": "市场化商品房",
                        "ywxl": "",
                        "ywlb": "测绘成果备案新建",
                        "fwlx": "住宅",
                        "xzq": "true",
                        "zhzhc": 1,
                        "fbm": "9876540000024098",
                        "zl": "中兴西大街100号保利云上3号楼1层无单元101室",
                        "chx": "东",
                        "hxjg": "平层",
                        "hdjdydm": "9876543211000000000F00010003",
                        "dyq": "true",
                        "jzjg": "钢筋混凝土结构"
                    }
                ]
            },
            {
                "qf": {
                    "hh": "",
                    "qsc": 2,
                    "fh": "202",
                    "ywbjsj": "2022-01-26 11:40:18",
                    "choose": "true",
                    "syq": "true",
                    "ghyt": "住宅",
                    "mylc": "2",
                    "hx": "一居室",
                    "yyq": "true",
                    "dy": "无单元",
                    "tnjzmj": 90,
                    "ftjzmj": 10,
                    "jzmj": 100,
                    "fwxz": "市场化商品房",
                    "ywxl": "",
                    "ywlb": "测绘成果备案新建",
                    "fwlx": "住宅",
                    "xzq": "true",
                    "zhzhc": 2,
                    "fbm": "9876540000024101",
                    "zl": "中兴西大街100号保利云上3号楼2层无单元202室",
                    "chx": "东",
                    "hxjg": "平层",
                    "hdjdydm": "9876543211000000000F00010006",
                    "dyq": "true",
                    "jzjg": "钢筋混凝土结构"
                },
                "xf": [
                    {
                        "hh": "",
                        "qsc": 2,
                        "fh": "202",
                        "ywbjsj": "2022-01-26 11:40:18",
                        "choose": "true",
                        "syq": "true",
                        "ghyt": "住宅",
                        "mylc": "2",
                        "hx": "一居室",
                        "yyq": "true",
                        "dy": "无单元",
                        "tnjzmj": 90,
                        "ftjzmj": 10,
                        "jzmj": 100,
                        "fwxz": "市场化商品房",
                        "ywxl": "",
                        "ywlb": "测绘成果备案新建",
                        "fwlx": "住宅",
                        "xzq": "true",
                        "zhzhc": 2,
                        "fbm": "9876540000024101",
                        "zl": "中兴西大街100号保利云上3号楼2层无单元202室",
                        "chx": "东",
                        "hxjg": "平层",
                        "hdjdydm": "9876543211000000000F00010006",
                        "dyq": "true",
                        "jzjg": "钢筋混凝土结构"
                    }
                ]
            },
            {
                "qf": {
                    "hh": "",
                    "qsc": 2,
                    "fh": "201",
                    "ywbjsj": "2022-01-26 11:40:18",
                    "choose": "true",
                    "syq": "true",
                    "ghyt": "住宅",
                    "mylc": "2",
                    "hx": "一居室",
                    "yyq": "true",
                    "dy": "无单元",
                    "tnjzmj": 90,
                    "ftjzmj": 10,
                    "jzmj": 100,
                    "fwxz": "市场化商品房",
                    "ywxl": "",
                    "ywlb": "测绘成果备案新建",
                    "fwlx": "住宅",
                    "xzq": "true",
                    "zhzhc": 2,
                    "fbm": "9876540000024100",
                    "zl": "中兴西大街100号保利云上3号楼2层无单元201室",
                    "chx": "东",
                    "hxjg": "平层",
                    "hdjdydm": "9876543211000000000F00010005",
                    "dyq": "true",
                    "jzjg": "钢筋混凝土结构"
                },
                "xf": [
                    {
                        "hh": "",
                        "qsc": 2,
                        "fh": "201",
                        "ywbjsj": "2022-01-26 11:40:18",
                        "choose": "true",
                        "syq": "true",
                        "ghyt": "住宅",
                        "mylc": "2",
                        "hx": "一居室",
                        "yyq": "true",
                        "dy": "无单元",
                        "tnjzmj": 90,
                        "ftjzmj": 10,
                        "jzmj": 100,
                        "fwxz": "市场化商品房",
                        "ywxl": "",
                        "ywlb": "测绘成果备案新建",
                        "fwlx": "住宅",
                        "xzq": "true",
                        "zhzhc": 2,
                        "fbm": "9876540000024100",
                        "zl": "中兴西大街100号保利云上3号楼2层无单元201室",
                        "chx": "东",
                        "hxjg": "平层",
                        "hdjdydm": "9876543211000000000F00010005",
                        "dyq": "true",
                        "jzjg": "钢筋混凝土结构"
                    }
                ]
            }
        ]
    }
};
			console.log(this.ywData)
			if (callback) {
					callback();
				}	
			//await this.$http.post('/zhgl/getZhglDetail',{ ywbh: this.ywbh },{ bitload: false }).then(async res=>{
			// 	this.ywData = res;
			// 	if(this.ywData.hd&&this.ywData.hd.cjrdwmc==this.grInfo.dwinfo.dwqch&&(this.ywData.hd.cjrxh==this.grInfo.grxh||(this.ywData.hd.cjrmc==this.grInfo.grqch&&this.ywData.hd.cjrzjhm==this.grInfo.zjhm))){
			// 		this.isFQR = '是';
			// 	}
			// 	if (callback) {
			// 		callback();
			// 	}	
			// })
		},
		//按钮判断
		async btnTypeFn(){
			if(this.ywdy.hddy.hdwzh==='首活动'&&this.isFQR=='是'){
				this.btnType = {
				  tip: `请确认以上信息,如实无误!`,
				  btns: [
				    {
				      str: `保存`,
				      color: '#FF9652',
				      fn: async () => {
								if(this.formValidateFn()){
									//保存
									await this.$loading.show();
									await this.saveFn(this.ywData,async(res)=>{
										if(!this.ywbh){
												this.ywbh = res.ywbh;
												await this.$loading.hide();
												await this.$message.success('业务生成成功!');
												await this.$bit.router.replace('/zhglDetail',{ywbh:this.ywbh,ywxh:this.ywxh});
											}else{
												await this.$loading.hide();
												await this.$message.success('保存成功!');
											}
									})
								}
				      }
				    },
						{
						  str: `提交管理部门审核`,
						  color: '#FF9652',
						  fn: async () => {
								if(this.formValidateFn()){
									//保存
									await this.$loading.show();
									await this.saveFn(this.ywData,async(res)=>{
										if(!this.ywbh){
											this.ywbh = res.ywbh;
										}
										//提交流程
										await this.$api.submitData({hdxh: this.ywxh,ywbh: this.ywbh,yijian: '同意'}).then(async res => {
											await this.$loading.hide();
											await this.$confirm('提交成功!', [
												{
													text: '知道了',
													onPress: async () => {
														await this.$bit.router.replace('/list_history');
													}
												}
											]);
										});
									})
								}
						  }
						}
				  ]
				};
			}
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.loadOnceFn();
			},0);
			this.hiddenLoadFn(false)
			await this.$loading.hide();
		},
		//保存saveData
		async saveFn(modulesData,callback){
			await this.$http.post('/zhgl/saveZhglInfo',modulesData,{ bitload: false }).then(async res=>{
				if(callback){
					callback(res);
				}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//是否可编辑
		canEditFn(zd) {
			if(this.ywdy.hddy.hdwzh=='首活动'&&this.isFQR=='是'){
				return true;
			}else{
				return false;
			}
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
				this.zjlbData = res.total;
				if (callback) {
					callback();
				} else {
					await this.$loading.hide();
				}
			}).catch(async err => {
				await this.$loading.hide();
			});
		},
		
		//验证
		formValidateFn(validate){
			if(validate == void 0){validate = false}
			if(validate){
				return validate;
			}else{
				let returnValidate = true;
				let falseTab = null;
				if(this.tabArr.length>0){
					this.tabArr.forEach(val=>{
						if(this.$refs[val]&&this.$refs[val].validate){
							if(!this.$refs[val].validate()){
								falseTab = falseTab?falseTab:val;
								returnValidate = false;
							}
						}
						if(this.$refs[val]&&this.$refs[val][0]&&this.$refs[val][0].validate){
							if(!this.$refs[val][0].validate()){
								falseTab = falseTab?falseTab:val;
								returnValidate = false;
							}
						}
					})
				}
				if(falseTab&&!returnValidate&&!validate){
					this.tab = falseTab;
				}
				console.log('表单验证：',returnValidate)
				return returnValidate;
			}
		},
		//初始化先加载一次
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				await this.$loading.show();
				let count = 1;
				this.hiddenLoadFn(true);
				this.hiddenLoadFn(true);
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				}, 150);
			} else {
				this.hiddenLoadFn(false);
			}
		},
	}
};
</script>
<style lang="scss" scoped>
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.list-div{
	width: 100%;
	height: 100%;
	position: relative;
	box-sizing: border-box;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	.list-div-l{
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline:thin solid rgba(0, 0, 0, 0.12);
		padding: 5px 10px;
		overflow: hidden;
		.list-table-div{
			width: 100%;
			height: 100%;
			overflow: hidden;
			position: relative;
		}
	}
	.list-div-r{
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline:thin solid rgba(0, 0, 0, 0.12);
		padding: 5px 10px;
		overflow: hidden;
		.list-table-div{
			width: 100%;
			height: 100%;
			overflow: hidden;
			position: relative;
		}
	}
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.tool-btn-div{
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -4px;
	padding:2px 9px 0 ;
}
.del-btn {
	position: relative;
	min-width: initial !important;
	padding: 0 !important;
	margin-left: 5px;
}
.tool-btn{
	min-width: 50px;
	height: 34px !important;
	margin-left: 5px;
}
</style>
