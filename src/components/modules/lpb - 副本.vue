<template>
	<div class="lpb-container" :style="{ width: +wid ? +wid + 'px' : '100%' }" v-if="show">
		<div class="lpb-tool">
			<div class="tip-div">
				<span>{{ tip }}</span>
				<template v-if="type === 'read_history'">
					<!-- 颜色表 -->
					<div class="color-div">
						<div class="color-div-item" style="margin-right: 30px;">
							<span>全部({{data.allCount}})</span>
						</div>
						<div class="color-div-item">
							<span>所有权({{data.syqCount}})</span>
							<span class="color-div-item-span syq"></span>
						</div>
						<div class="color-div-item">
							<span>抵押权({{data.dyqCount}})</span>
							<span class="color-div-item-span dyq"></span>
						</div>
						<div class="color-div-item">
							<span>用益权({{data.yyqCount}})</span>
							<span class="color-div-item-span yyq"></span>
						</div>
						<div class="color-div-item">
							<span>限制权({{data.xzqCount}})</span>
							<span class="color-div-item-span xzq"></span>
						</div>
						<div class="color-div-item">
							<span>无权利({{data.wqlCount}})</span>
							<span class="color-div-item-span wql"></span>
						</div>
					</div>
				</template>
			</div>
			<div class="switch-div">
				<template v-if="type === 'select'">
					<bit-checkbox radio v-model="data.sfyx" :items="[{ text: '全选', value: '1' }]" @change="zhClickFn"></bit-checkbox>
				</template>
				<template v-if="type === 'read_history'">
					<bit-checkbox v-if="selectModel" radio v-model="data.sfyx" :items="[{ text: '全选', value: '1' }]" @change="zhClickFn"></bit-checkbox>
					<v-switch class="bit-list-switch ml-3" v-model="selectModel" label="批量模式" @change="selectModelChangeFn"></v-switch>
				</template>
			</div>
		</div>
		<div class="lpb-div" :style="{ height: hei ? +hei + 'px' : 'auto' }">
			<div class="lpb-div-top">
				<div class="l" :class="{ dyselect: data.dy[dyIndex].sfyx == '1' }" @click="dyClickFn(data.dy[dyIndex])">楼层</div>
				<div class="r">
					<v-btn fab x-small color="#77b5e9" :disabled="dyIndex === 0" @click="dyIndexFn('sub')"><v-icon color="#fff">mdi-chevron-double-left</v-icon></v-btn>
					<span>{{ data.dy[dyIndex].dy }}单元</span>
					<v-btn fab x-small color="#77b5e9" :disabled="dyIndex === data.dy.length - 1" @click="dyIndexFn('add')"><v-icon color="#fff">mdi-chevron-double-right</v-icon></v-btn>
				</div>
			</div>
			<div class="lpb-div-content" :style="{ maxHeight: $bit.deviceType == 'PC' ? '550px' : '300px' }" @touchstart="swipeFn" @touchmove="swipeFn" @touchend="swipeFn">
				<div class="lc-div" :style="{ minHeight: +hei - 57 + 'px' }">
					<div class="l">
						<template v-for="(c, index) in data.dy[dyIndex].c">
							<span :key="index" class="lc-span" :class="{ cselect: c.sfyx == '1' }" @click="cClickFn(c)">
								{{ c.qsc }}
							</span>
						</template>
					</div>
				</div>
				<div class="f-div" :style="{ minHeight: +hei - 57 + 'px' }">
					<div class="f-div-scroll" :style="{ minHeight: +hei - 57 + 'px' }" ref="fDivScrollRef">
						<template v-for="(c, index1) in data.dy[dyIndex].c">
							<!-- <div :key="index1" class="r" :style="{ width: ($bit.deviceType != 'PC')?(data.dy[dyIndex].cHMaxNo*hMaxW + 'px'):'100%' }"> -->
							<div :key="index1" class="r" :style="{ width:(data.dy[dyIndex].cHMaxNo*hMaxW>rWidth)?(data.dy[dyIndex].cHMaxNo*hMaxW+ 'px'):(rWidth+'px') }">
								<template v-for="(h, index2) in c.h">
									<template v-if="type === 'select'||type === 'read'||type === 'read_history'">
										<template v-if="type === 'select'">
											<span ref="hSpan" :key="index2" class="f-span"  :class="{ hselect: h.sfyx == '1'}" @click="hClickFn(h)">
												<span class="f">{{ h.fh }}</span>
											</span>
										</template>
										<template v-if="type === 'read'">
											<span ref="hSpan" :key="index2" class="f-span"  :class="{ hselect: h.sfyx == '1'}" @click="hClickFn(h)">
												<span class="f">{{ h.fh }}</span>
											</span>
										</template>
										<template v-if="type === 'read_history'">
											<span ref="hSpan" :key="index2" class="f-span"  :class="{ hselect: h.sfyx == '1',wql:h.wql1,syq:h.syq1 }" @click="hClickFn(h)">
												<span v-if="h.syq1&&!h.dyq1" class="dyq"></span>
												<span v-if="h.syq1&&!h.yyq1" class="yyq"></span>
												<span v-if="h.syq1&&!h.xzq1" class="xzq"></span>
												<span class="f">{{ h.fh }}</span>
											</span>
										</template>
									</template>
								</template>
							</div>
						</template>
					</div>
				</div>
			</div>
		</div>
		<div v-if="selectModel" class="lpb-btn" style="display: flex;justify-content: center;align-items: center;padding-top: 10px;">
			<v-btn class="bit-button px-2 mx-2" color="primary" x-large min-width="110"  dark  @click="dialogBzData.show = true">
				批注
			</v-btn>
		</div>
		<!-- 弹出框 标注 -->
		<v-dialog v-model="dialogBzData.show" persistent scrollable max-width="80%" content-class="bit_lpb_dialog">
			<div class="dialog_info_his_container" ref="containerRef">
				<div class="dialog_info_his_tabs">
					<v-tabs
						v-model="tab"
						class="bit-tabs"
						dark
						center-active
						:centered="false"
						:grow="false"
						:prev-icon="undefined"
						:next-icon="undefined"
					  >
						<!-- 信息 -->
						<template>
							<v-tab :href="`#tab_info`">
								<span>批量标注</span>
							</v-tab>
							<v-tab-item :eager='true' :value="`tab_info`"  style="padding: 0;">
								<v-card class="ma-3">
									<v-card-text class="py-3 px-4 pb-2">
										<div class="tooltip-div">
											<div class="item-div" style="display: flex;justify-content: space-between;align-items: flex-start;font-size: 16px;margin:4px 1px;">
												<span class="l" style="display: flex;" :style="{lineHeight:'45px'}">
													<span style="display: inline-block;white-space: nowrap;color: #333;">房屋性质</span>
													<span style="display: inline-block;margin-right: 6px;">:</span>
												</span>
												<span class="r" style="display: inline-block;" :style="{lineHeight:'45px'}">
													<span style="display: flex;justify-content: flex-end;align-items: center;min-width: 140px;">
														<bit-select noDefault width100 v-model="dialogBzData.fwxz" :items="tempSelectList.fwxz" itemText="dickey" itemValue="dicvalue"></bit-select>
													</span>
												</span>
											</div>
										</div>
									</v-card-text>
								</v-card>
							</v-tab-item>
						</template>
						
					</v-tabs>
				</div>
				<div class="dialog_info_his_btn">
					<v-btn v-if="tab==='tab_info'&&fwxzCanEdit" color="primary" style="margin: 0 10px;" @click="saveTabIfoFn">保存</v-btn>
					<v-btn color="error" style="margin: 0 10px;" @click="dialogBzData.close">关闭</v-btn>
				</div>
			</div>
		</v-dialog>
		<!-- 弹出框 -->
		<v-dialog v-model="dialogData.show" persistent max-width="500px">
			<v-card>
				<v-card-text class="py-3 px-4 pb-2">
					<div class="tooltip-div">
						<template v-for="(tip, index3) in dialogData.data">
							<div class="item-div" style="display: flex;justify-content: space-between;align-items: flex-start;font-size: 16px;margin:4px 1px;" :key="index3">
								<span class="l" style="display: flex;">
									<span style="display: inline-block;white-space: nowrap;color: #333;">{{ tip.text }}</span>
									<span style="display: inline-block;margin-right: 6px;">:</span>
								</span>
								<span class="r" style="display: inline-block;">
									<span>{{ tip.value }}</span>
									<span v-if="tip.dw" style="color: #F0AD4E;">{{ tip.dw }}</span>
								</span>
							</div>
						</template>
					</div>
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="primary" @click="dialogData.close">知道了</v-btn>
					<v-spacer></v-spacer>
				</v-card-actions>
			</v-card>
		</v-dialog>
		<!-- 户的信息和业务历史 -->
		<v-dialog v-model="dialogInfoHistory.show" persistent scrollable max-width="80%" content-class="bit_lpb_dialog">
			<div class="dialog_info_his_container" ref="containerRef">
				<div class="dialog_info_his_tabs">
					<v-tabs
						v-model="tab"
						class="bit-tabs"
						dark
						center-active
						:centered="false"
						:grow="false"
						:prev-icon="undefined"
						:next-icon="undefined"
					  >
						<!-- 信息 -->
						<template>
							<v-tab :href="`#tab_info`">
								<span>房屋信息</span>
							</v-tab>
							<v-tab-item :eager='true' :value="`tab_info`"  style="padding: 0;">
								<v-card class="ma-3">
									<v-card-text class="py-3 px-4 pb-2">
										<div class="tooltip-div">
											<template v-for="(tip, index3) in dialogInfoHistory.info">
												<div class="item-div" style="display: flex;justify-content: space-between;align-items: flex-start;font-size: 16px;margin:4px 1px;" :key="index3">
													<span class="l" style="display: flex;" :style="{lineHeight:(fwxzCanEdit&&tip.zd==='fwxz')?'45px':'28px'}">
														<span style="display: inline-block;white-space: nowrap;color: #333;">{{ tip.text }}</span>
														<span style="display: inline-block;margin-right: 6px;">:</span>
													</span>
													<span class="r" style="display: inline-block;word-break: break-all;" :style="{lineHeight:(fwxzCanEdit&&tip.zd==='fwxz')?'45px':'28px'}">
														<template v-if="(fwxzCanEdit&&tip.zd==='fwxz')">
															<!-- 标注房屋性质 -->
															<span style="display: flex;justify-content: flex-end;align-items: center;min-width: 140px;">
																<bit-select noDefault width100 v-model="tip.value" :items="tempSelectList.fwxz" itemText="dickey" itemValue="dicvalue"></bit-select>
															</span>
														</template>
														<template v-else>
															<span>{{ tip.value }}</span>
															<span v-if="tip.dw" style="color: #F0AD4E;">{{ tip.dw }}</span>
														</template>
													</span>
												</div>
											</template>
										</div>
									</v-card-text>
								</v-card>
							</v-tab-item>
						</template>
						<!-- 限制权 -->
						<template>
							<v-tab :href="`#tab_xzq`">
								<span>限制记录</span>
							</v-tab>
							<v-tab-item :eager='true' :value="`tab_xzq`" style="padding: 0;">
								<v-data-table
									ref="tableRef"
									class="bit-table"
									:headers="xzqHeaders"
									:items="dialogInfoHistory.xzqjl"
									:mobile-breakpoint="959"
									hide-default-footer
									fixed-header
									disable-pagination
									disable-filtering
									disable-sort
								>
								<!-- 业务编号 -->
								<template v-slot:item.ywbh="{ item }">
									<span>{{item.ywbh}}</span>
								</template>
								<!-- 业务类别 -->
								<template v-slot:item.ywlb="{ item }">
									<span>{{item.sjywmc}}</span>
								</template>
								<!-- 被限制人 -->
								<template v-slot:item.yd="{ item }">
									<span>{{item.ydxx[0].qlrqch}}</span>
								</template>
								<!-- 限制人 -->
								<template v-slot:item.jd="{ item }">
									<span>{{item.jdxx[0].qlrqch}}</span>
								</template>
								<!-- 经办人 -->
								<template v-slot:item.jbr="{ item }">
									<span>{{item.jbr}}</span>
								</template>
								<!-- 限制时间 -->
								<template v-slot:item.qlqsrq="{ item }">
									<span style="white-space: nowrap">{{item.jdxx[0].qlqsrq}}</span>
								</template>
								<!-- 限制原因 -->
								<template v-slot:item.xzyy="{ item }">
									<span>{{item.jdxx[0].sm}}</span>
								</template>
								<!-- 未获取到或匹配到数据 -->
								<template v-slot:no-data>
									<bit-empty tip="未获取到数据"></bit-empty>
								</template>
								<template v-slot:no-results>
									<bit-empty tip="未获取到数据"></bit-empty>
								</template>
								</v-data-table>
							</v-tab-item>
						</template>
						<!-- 抵押权 -->
						<template>
							<v-tab :href="`#tab_dyq`">
								<span>抵押记录</span>
							</v-tab>
							<v-tab-item :eager='true' :value="`tab_dyq`" style="padding: 0;">
								<v-data-table
									ref="tableRef"
									class="bit-table"
									:headers="dyqHeaders"
									:items="dialogInfoHistory.dyqjl"
									:mobile-breakpoint="959"
									hide-default-footer
									fixed-header
									disable-pagination
									disable-filtering
									disable-sort
								>
								<!-- 业务编号 -->
								<template v-slot:item.ywbh="{ item }">
									<span>{{item.ywbh}}</span>
								</template>
								<!-- 业务类别 -->
								<template v-slot:item.ywlb="{ item }">
									<span>{{item.sjywmc}}</span>
								</template>
								<!-- 抵押人 -->
								<template v-slot:item.yd="{ item }">
									<span>{{item.ydxx[0].qlrqch}}</span>
								</template>
								<!-- 抵押权人 -->
								<template v-slot:item.jd="{ item }">
									<span>{{item.jdxx[0].qlrqch}}</span>
								</template>
								<!-- 抵押金额 -->
								<template v-slot:item.xzyy="{ item }">
									<span>{{item.jdxx[0].cjjg}}</span>
								</template>
								<!-- 未获取到或匹配到数据 -->
								<template v-slot:no-data>
									<bit-empty tip="未获取到数据"></bit-empty>
								</template>
								<template v-slot:no-results>
									<bit-empty tip="未获取到数据"></bit-empty>
								</template>
								</v-data-table>
							</v-tab-item>
						</template>
						<!-- 历史记录 -->
						<template>
							<v-tab :href="`#tab_history`">
								<span>历史记录</span>
							</v-tab>
							<v-tab-item :eager='true' :value="`tab_history`" style="padding: 0;">
								<v-data-table
									ref="tableRef"
									class="bit-table"
									:headers="headers"
									:items="dialogInfoHistory.history"
									:mobile-breakpoint="959"
									hide-default-footer
									fixed-header
									disable-pagination
									disable-filtering
									disable-sort
								>
								<!-- 未获取到或匹配到数据 -->
								<template v-slot:no-data>
									<bit-empty tip="未获取到数据"></bit-empty>
								</template>
								<template v-slot:no-results>
									<bit-empty tip="未获取到数据"></bit-empty>
								</template>
								</v-data-table>
							</v-tab-item>
						</template>
						
					</v-tabs>
				</div>
				<div class="dialog_info_his_btn">
					<v-btn v-if="tab==='tab_info'&&fwxzCanEdit" color="primary" style="margin: 0 10px;" @click="saveTabIfoFn">保存</v-btn>
					<v-btn color="error" style="margin: 0 10px;" @click="dialogInfoHistory.close">关闭</v-btn>
				</div>
			</div>
		</v-dialog>
	</div>
</template>
<script>
export default {
	components: {},
	props: {
		hei: {
			type: Number || String,
			default: 0
		},
		wid: {
			type: Number || String,
			default: 0
		},
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		tip: {
			type: String,
			default: ''
		},
		type: {
			type: String,
			default: 'read'
		},
		tipzd: {
			type: Array,
			default: () => {
				return [];
			}
		}
	},
	data() {
		return {
			selectModel:false,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			dyIndex: 0,
			rWidth: 0,
			hMaxW:0,
			hMaxNo:0,
			tab:'tab_info',
			show: true,
			dialogBzData: {
				show: false,
				fwxz:'',
				data: [],
				close: () => {
					this.dialogBzData.show = false;
					this.dialogBzData.data = [];
					this.dialogBzData.fwxz = '';
				}
			},
			dialogData: {
				show: false,
				data: [],
				close: () => {
					this.dialogData.show = false;
					this.dialogData.data = [];
				}
			},
			dialogInfoHistory:{
				show: false,
				info: [],
				history: [],
				dyqjl:[],
				xzqjl:[],
				close: () => {
					this.dialogInfoHistory.show = false;
					this.dialogInfoHistory.info = [];
					this.dialogInfoHistory.history = [];
				}
			},
			xzqHeaders:[
				{ text: '业务编号', align: 'center',class: 'bit-table-header font', value: 'ywbh' },
				{ text: '业务类别', align: 'center',class: 'bit-table-header font', value: 'ywlb' },
				{ text: '被限制/被解除限制人', align: 'center',class: 'bit-table-header font', value: 'yd' },
				{ text: '限制/解除限制人', align: 'center',class: 'bit-table-header font', value: 'jd' },
				{ text: '经办人', align: 'center',class: 'bit-table-header font', value: 'jbr' },
				{ text: '限制/解除限制时间', align: 'center nowrap',class: 'bit-table-header font', value: 'qlqsrq' },
				{ text: '限制/解除限制原因', align: 'center',class: 'bit-table-header font', value: 'xzyy' },
			],
			dyqHeaders:[
				{ text: '业务编号', align: 'center',class: 'bit-table-header font', value: 'ywbh' },
				{ text: '业务类别', align: 'center',class: 'bit-table-header font', value: 'type' },
				{ text: '抵押人', align: 'center',class: 'bit-table-header font', value: 'yd' },
				{ text: '抵押权人', align: 'center',class: 'bit-table-header font', value: 'jd' },
				{ text: '抵押金额', align: 'center',class: 'bit-table-header font', value: 'cjjg' },
			],
			headers:[
				{ text: '业务编号', align: 'center',class: 'bit-table-header font', value: 'ywbh' },
				{ text: '业务类别', align: 'center',class: 'bit-table-header font', value: 'type' },
				{ text: '已登人', align: 'center',class: 'bit-table-header font', value: 'owner' },
				{ text: '将登人', align: 'center',class: 'bit-table-header font', value: 'futureOwner' },
				{ text: '房屋坐落', align: 'center',class: 'bit-table-header font', value: 'houseLocation' },
				{ text: '合同金额', align: 'center',class: 'bit-table-header font', value: 'contractAmount' },
				{ text: '自付金额', align: 'center',class: 'bit-table-header font', value: 'outOfPocketAmount' },
				{ text: '贷款金额', align: 'center',class: 'bit-table-header font', value: 'loanAmount' },
			],
			fwxzCanEdit:false,
		};
	},
	async mounted() {
		//是否可标注房屋性质
		if(this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1||this.grInfo.dwinfo.dwlb.indexOf('住建/房管')!=-1){
			this.fwxzCanEdit = true;
		}
		//初始化选中状态
		this.data.sfyx = false;
		this.data.dy.forEach(dy=>{
			dy.sfyx = '0'
			dy.c.forEach(c=>{
				c.sfyx = '0'
				c.h.forEach(h=>{
					h.sfyx = '0'
				})
			})
		})
		let timer = setTimeout(async () => {
			clearTimeout(timer);
			this.rWidth = this.$refs.fDivScrollRef.offsetWidth;
			this.$refs.hSpan.forEach(h=>{
				if(h.offsetWidth>this.hMaxW){
					this.hMaxW  = h.offsetWidth;
				}
			})
		}, 100);
	},
	methods: {
		swipeFn(e) {
			e.stopPropagation();
			//e.preventDefault();
		},
		//单元的切换
		dyIndexFn(type) {
			let resultIndex = this.dyIndex;
			if (type === 'add') {
				resultIndex++;
			} else if (type === 'sub') {
				resultIndex--;
			}
			if (resultIndex >= 0 && resultIndex < this.data.dy.length && resultIndex !== this.dyIndex) {
				this.dyIndex = resultIndex;
			}
		},
		//户点击
		async hClickFn(h) {
			if (this.type === 'select') {
				this.hSelectFn(h);
			} else if (this.type === 'read') {
				this.dialogData.data = this.tipzdArrFn(h);
				this.dialogData.show = true;
			} else if(this.type === 'read_history'){
				if(this.selectModel){
					this.hSelectFn(h);
				}else{
					await this.getHInfoAndHistoryFn(h);
				}
				
			}
		},
		//层点击
		cClickFn(c) {
			if (this.type === 'select') {
				this.cSelectFn(c);
			} else if (this.type === 'read') {
			}else if (this.type === 'read_history') {
				if(this.selectModel){
					this.cSelectFn(c);
				}
			}
		},
		//单元点击
		dyClickFn(dy) {
			if (this.type === 'select') {
				this.dySelectFn(dy);
			} else if (this.type === 'read') {
			}else if (this.type === 'read_history') {
				if(this.selectModel){
					this.dySelectFn(dy);
				}
			}
		},
		//幢点击
		zhClickFn(ev) {
			if (this.type === 'select') {
				this.zhSelectFn(ev);
			} else if (this.type === 'read') {
			}else if (this.type === 'read_history') {
				if(this.selectModel){
					this.zhSelectFn(ev);
				}
			}
		},
		//户选择
		hSelectFn(h) {
			if (h.sfyx == '1') {
				h.sfyx = '0';
			} else {
				h.sfyx = '1';
			}
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//层选择
		cSelectFn(c) {
			if (c.sfyx == '1') {
				c.sfyx = '0';
			} else {
				c.sfyx = '1';
			}
			c.h.forEach(val => {
				val.sfyx = c.sfyx;
			});
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//单元选择
		dySelectFn(dy) {
			if (dy.sfyx == '1') {
				dy.sfyx = '0';
			} else {
				dy.sfyx = '1';
			}
			dy.c.forEach(val1 => {
				val1.sfyx = dy.sfyx;
				val1.h.forEach(val2 => {
					val2.sfyx = dy.sfyx;
				});
			});
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//幢选择
		zhSelectFn(ev) {
			if (+ev == '1') {
				this.data.sfyx = '1';
			} else {
				this.data.sfyx = '0';
			}
			this.data.dy.forEach(val1 => {
				val1.c.forEach(val2 => {
					val2.sfyx = this.data.sfyx;
					val2.h.forEach(val3 => {
						val3.sfyx = this.data.sfyx;
					});
				});
			});
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//状态判断
		ztJudgeFn() {
			let allDy = true;
			this.data.dy.forEach(valDy => {
				let allC = true;
				valDy.c.forEach(valC => {
					let allH = true;
					valC.h.forEach(valH => {
						if (valH.sfyx != '1') {
							valC.sfyx = '0';
							valDy.sfyx = '0';
							this.data.sfyx = '0';
							allH = false;
						}
					});
					if (allH) {
						valC.sfyx = '1';
					} else {
						valC.sfyx = '0';
					}
					if (valC.sfyx != '1') {
						valDy.sfyx = '0';
						this.data.sfyx = '0';
						allC = false;
					}
				});
				if (allC) {
					valDy.sfyx = '1';
				} else {
					valDy.sfyx = '0';
				}
				if (valDy.sfyx != '1') {
					this.data.sfyx = '0';
					allDy = false;
				}
			});
			if (allDy) {
				this.data.sfyx = '1';
			} else {
				this.data.sfyx = '0';
			}
		},
		//提示方法
		tipzdArrFn(h) {
			let tipzdArr = [];
			this.tipzd.forEach(val => {
				let lsObj = { ...val };
				if(val.dwzd&&val.dwzd!=''){
					val.dw = h[val.dwzd];
				}
				switch (val.dw) {
					case '元':
						if(+h[val.zd]==0){
							lsObj.value = 0
						}else{
							lsObj.value = h[val.zd]?h[val.zd]+'' : '';
						}	
						break;
					default:
						lsObj.value = h[val.zd] ? h[val.zd] : '';
						break;
				}
				tipzdArr.push(lsObj);
			});
			return tipzdArr;
		},
		//获取房屋的信息和历史
		async getHInfoAndHistoryFn(h){
			await this.$loading.show();
			await this.$http.all([this.$http.post('/v2/business/getTransactionInfo',{hdjdydm:h.hdjdydm,fbm:h.fbm} ),this.$http.post('/v2/business/getFwjyls',{hdjdydm:h.hdjdydm},{bitload:false})]).then(async res => {
				await this.$loading.hide();
				this.dialogInfoHistory.history = res[0].reverse();
				this.dialogInfoHistory.xzqjl = res[1].xzq;
				this.dialogInfoHistory.dyqjl = res[1].dyq;
				this.dialogInfoHistory.info = res[1].fwxx?this.tipzdArrFn(res[1].fwxx):this.tipzdArrFn(h);
				this.dialogInfoHistory.fwxx = res[1].fwxx?res[1].fwxx:h;
				this.dialogInfoHistory.show = true;
				setTimeout(async()=>{
					this.$refs.tableRef.$el.querySelector('.v-data-table__wrapper').style.height = (this.$refs.containerRef.offsetHeight - 107) + 'px';
				},0)	
			})
		},
		//处理选择的房屋信息
		dealHDataFn(){
			let returnData = [];
			this.data.dy.forEach(dy=>{
				dy.c.forEach(c=>{
					c.h.forEach(h=>{
						let ysH = Object.assign({},h);
						let hObj = {
							...ysH
						}
						if(h.sfyx=='1'){
							returnData.push(hObj)
						}
					})
				})
			})
			return returnData;
		},
		//房屋性质标注
		async saveTabIfoFn(){
			await this.$loading.show()
			let fwxzStr,hdjdydmStr;
			if(this.selectModel){
				fwxzStr = this.dialogBzData.fwxz;
				hdjdydmStr = this.dealHDataFn().map(val=>{return val.hdjdydm}).join(',');
			}else{
				fwxzStr = (this.dialogInfoHistory.info.filter(val=>{return val.zd&&val.zd=='fwxz'}))[0].value;
				hdjdydmStr = `${this.dialogInfoHistory.fwxx.hdjdydm}`;
			}
			if(hdjdydmStr.length>0){
				await this.$http.post('/resource/house/mark',{hdjdydm:hdjdydmStr,fwxz:fwxzStr},{bitload:false}).then(async res=>{
					await this.$loading.hide();
					await this.$message.success('保存成功!');
				})
			}else{
				await this.$loading.hide();
				await this.$message.warning('请先选择房屋!');
			}
			
		},
		//selectModelChangeFn
		selectModelChangeFn(e){
			if(e===false){
				//初始化选中状态
				this.data.sfyx = false;
				this.data.dy.forEach(dy=>{
					dy.sfyx = '0'
					dy.c.forEach(c=>{
						c.sfyx = '0'
						c.h.forEach(h=>{
							h.sfyx = '0'
						})
					})
				})
			}
		}
	}
};
</script>
<style lang="scss" scoped>
.lpb-tool {
	display: flex;
	justify-content: space-between;
	align-items: center;
	.tip-div {
		padding: 0 10px;
		span {
			line-height: 40px;
			color: #f0ad4e;
			font-size: 14px;
		}
	}
	.switch-div {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		line-height: 40px;
		padding: 0 16px;
	}
}

.lpb-container {
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.lpb-div {
	width: 100%;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	border: 1px solid rgb(209, 212, 214);
	font-size: 16px;
	.lpb-div-top {
		width: 100%;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		background-color: rgb(241, 242, 243);
		.l {
			width: 120px;
			height: 55px;
			display: flex;
			justify-content: center;
			align-items: center;
			border-right: 1px solid rgb(209, 212, 214);
			border-bottom: 1px solid rgb(209, 212, 214);
			cursor: pointer;
			-webkit-user-select: none;
			-moz-user-select: none;
			-ms-user-select: none;
			user-select: none;
			-webkit-tap-highlight-color: transparent;
			-webkit-touch-callout: none;
			&.dyselect {
				background-color: #1976d2 !important;
				color: #fff;
			}
		}
		.r {
			width: calc(100% - 120px);
			height: 55px;
			display: flex;
			justify-content: space-around;
			align-items: center;
			border-bottom: 1px solid rgb(209, 212, 214);
			overflow: hidden;
		}
	}
	.lpb-div-content {
		width: 100%;
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		overflow: hidden;
		overflow-y: scroll;
		.lc-div {
			width: 120px;
			border-right: 1px solid rgb(209, 212, 214);
			.l {
				width: 120px;
				display: flex;
				flex-direction: column;
				.lc-span {
					width: 120px;
					height: 55px;
					display: flex;
					justify-content: center;
					align-items: center;
					border-bottom: 1px solid rgb(209, 212, 214);
					cursor: pointer;
					-webkit-user-select: none;
					-moz-user-select: none;
					-ms-user-select: none;
					user-select: none;
					-webkit-tap-highlight-color: transparent;
					-webkit-touch-callout: none;
					&.cselect {
						background-color: #1976d2 !important;
						color: #fff;
					}
				}
			}
		}
		.f-div {
			height: 100%;
			width: calc(100% - 120px);
			.f-div-scroll {
				overflow: visible;
				overflow-x: scroll;
				.r {
					display: flex;
					flex-wrap: nowrap;
					justify-content: flex-start;
					align-items: center;
					height: 55px;
					border-bottom: 1px solid rgb(209, 212, 214);
				}
			}
		}
	}
	.f-span {
		position: relative;
		z-index: 1;
		display: flex;
		flex-wrap: nowrap;
		justify-content: center;
		align-items: center;
		white-space: nowrap;
		letter-spacing: 0.5px;
		height: 40px;
		padding: 0 22px;
		border-radius: 8px;
		background-color: #eae9e8;
		color: #313131;
		font-size: 600;
		margin: 5px 10px;
		cursor: pointer;
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		-webkit-touch-callout: none;
		&.hselect {
			background-color: #1976d2 !important;
			color: #fff;
		}
		&.syq{
			background-color: #ABF1CA;
			position: relative;
			&::after{
				content: '';
				background-color: red;
			}
		}
		&.wql{
			background-color: #EAE9E8;
		}
		.f{
			position: relative;
			z-index: 3;
		}
		.dyq{
			position: absolute;
			top: 0;
			right: 0;
			width: 50%;
			height: 50%;
			z-index: 2;
			background-color: #FFE67B;
			border-top-right-radius: 8px;
		}
		.yyq{
			position: absolute;
			bottom: 0;
			right: 0;
			width: 50%;
			height: 50%;
			z-index: 2;
			background-color:#7BB3F7;
			border-bottom-right-radius: 8px;
		}
		.xzq{
			position: absolute;
			left: 0;
			bottom: 0;
			width: 50%;
			height: 50%;
			z-index: 2;
			background-color: #FE9680;
			border-bottom-left-radius: 8px;
		}
	}
	.tooltip-div {
		& > span {
			display: inline-block;
		}
	}
}
.dialog_info_his_container{
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	background-color: #fff;
}
.dialog_info_his_container .dialog_info_his_tabs{
	width: 100%;
	height: calc(100% - 55px);
}
.dialog_info_his_container .dialog_info_his_btn{
	width: 100%;
	height: 55px;
	display: flex;
	justify-content: center;
	align-items: center;
}
.color-div{
	display: flex;
	justify-content: flex-start;
	align-items: center;
	.color-div-item{
		display: flex;
		justify-content: flex-start;
		align-items: center;
		margin-right: 25px;
		span{
			white-space: nowrap;
		}
		.color-div-item-span{
			margin-left: 7px;
			display: inline-block;
			width: 60px;
			height: 30px;
			border-radius: 5px;
			&.syq{
				background-color: #ABF1CA;
			}
			&.dyq{
				background-color: #FFE67B;
			}
			&.yyq{
				background-color:#7BB3F7;
			}
			&.xzq{
				background-color: #FE9680;
			}
			&.wql{
				background-color: #eae9e8;
			}
		}
	}
}
</style>
