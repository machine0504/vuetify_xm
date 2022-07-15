<template>
	<div class="bit-lpb2-container" v-if="show">
		<!-- tool -->
		<div class="bit-lpb2-tool">
			<div class="bit-lpb2-tool-l">
				<span>显示:</span>
				<span style="display: flex;justify-content: center;align-items: center;">
					<bit-checkbox disabled color="#108ee9" :items="[{ zdmc: '房号', zd: 'fh',color:'#00000061' }]" itemText="zdmc" itemValue="zd" value="fh"></bit-checkbox>
					<bit-checkbox color="#108ee9" :items="allzd" itemText="zdmc" itemValue="zd" @change="zdShowFn"></bit-checkbox>
				</span>
			</div>
			<div class="bit-lpb2-tool-r">
				<template v-if="isCheckMore">
					<bit-checkbox color="#108ee9" v-model="isAllSelected" radio :items="[{ text: '全选', value: '1' }]" @change="selectAllFn"></bit-checkbox>
				</template>
				<template>
					<v-switch class="bit-list-switch" :ripple="false" v-model="isCheckMore" :label="isCheckMore?'选择模式':'查看模式'" style="margin:0 0 3px 15px;height: 40px;line-height: 40px;"></v-switch>
				</template>
			</div>
		</div>
		<!-- table -->
		<div class="bit-lpb2-table">
			<!-- 表头 -->
			<ve-table 
				class="bit-lpb2-table-header"
				:style="{width:wid+'px'}"
				:border-around="true"
				:border-x="true"
				:border-y="true"
				:fixed-header="true" 
				:columns="headerHeaders" 
				:table-data="[]"
			/>
			<ve-table 
				class="bit-lpb2-table-content"
				:style="{width:wid+'px','word-break':'break-all'}"
				:max-height="+hei - 40"
				:scroll-width="wid"
				:border-around="true"
				:border-x="true"
				:border-y="true"
				:fixed-header="true"
				:row-style-option="rowStyleOption"
				:columns="contentHeaders" 
				:table-data="tableData[dyIndex].c"
				rowKeyFieldName="rowKey"
			/>
		</div>
		<!-- dialog -->
		<!-- 户的信息和业务历史 -->
		<v-dialog v-model="dialogInfoHistory.show" persistent scrollable max-width="80%" content-class="bit_info_dialog">
			<div class="bit_dialog_info_container" ref="containerRef">
				<div class="bit_dialog_info_tabs">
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
						<!-- 房屋信息 -->
						<template>
							<v-tab :href="`#tab_fwxx`">
								<span>房屋信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_fwxx`"  style="padding: 0;">
								<template>
									<v-card outlined style="border: none;" class="px-3">
										<template v-for="(fwxx,index) in dialogInfoHistory.info.fwxx">
											<v-card outlined class="mt-2 mb-3" :key="'ysxx_'+index">
												<v-card-text class="pa-1 pb-3 pt-0">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="房号" v-model="fwxx.fh"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="不动产单元号" v-model="fwxx.djdydm"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="房屋所在层" v-model="fwxx.qsc"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="房屋坐落" v-model="fwxx.fwzl"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="预测建筑面积" v-model="fwxx.ycjzmj"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="其中套内面积(预测)" v-model="fwxx.yctnjzmj"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="其中共摊面积(预测)" v-model="fwxx.ycgtjzmj"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="户型" v-model="fwxx.hx"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="房屋用途" v-model="fwxx.fwyt"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="房屋性质" v-model="fwxx.fwxz"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="房屋类型" v-model="fwxx.fwlx"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="建筑结构" v-model="fwxx.jzjg"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="实测建筑面积" v-model="fwxx.scjzmj"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="其中套内面积(实测)" v-model="fwxx.sctnjzmj"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="其中共摊面积(实测)" v-model="fwxx.scgtjzmj"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</template>
									</v-card>
								</template>
							</v-tab-item>
						</template>
						
						<!-- 价格备案信息 -->
						<template>
							<v-tab :href="`#tab_jgbaxx`">
								<span>价格备案信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_jgbaxx`"  style="padding: 0;">
								<template>
									<v-card outlined style="border: none;" class="px-3">
										<template v-for="(jgbaxx,index) in dialogInfoHistory.info.jgbaxx">
											<v-card outlined class="mt-2 mb-3" :key="'ysxx_'+index">
												<v-card-text class="pa-1 pb-3 pt-0">
													<v-row class="pa-0 ma-0">
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="毛坯备案价" v-model="jgbaxx.mpbajj"></bit-input>
														</v-col>
														<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
															<bit-input disabled auto-grow label="装修备案价" v-model="jgbaxx.zxbajg"></bit-input>
														</v-col>
													</v-row>
												</v-card-text>
											</v-card>
										</template>
									</v-card>
								</template>
							</v-tab-item>
						</template>
						
						<!-- 商品房交易信息 -->
						<template>
							<v-tab :href="`#tab_fwjyxx`">
								<span>商品房交易信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_fwjyxx`"  style="padding: 0;">
								<v-data-table
									:height="(containerRefOffsetHeight-107)+'px'"
									class="bit-table"
									:headers="fwjyxxHeaders"
									:items="dialogInfoHistory.info.fwjyxx"
									:mobile-breakpoint="959"
									hide-default-footer
									fixed-header
									disable-pagination
									disable-filtering
									disable-sort
								>
								<!-- 点击合同编号可查看 -->
								<template v-slot:item.htbh="{ item }">
									<span style="cursor: pointer;color: #1976d2;" @click="htbhClickFn(item)">{{item.htbh}}</span>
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
						
						<!-- 资金监管信息 -->
						<template>
							<v-tab :href="`#tab_zjjgxx`">
								<span>资金监管信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_zjjgxx`"  style="padding: 0;">
								<v-data-table
									:height="(containerRefOffsetHeight-107)+'px'"
									class="bit-table"
									:headers="zjjgxxHeaders"
									:items="dialogInfoHistory.info.zjjgxx"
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
						
						<!-- 登记信息 -->
						<template v-if="versionType.indexOf('邢台')!=-1">
							<v-tab :href="`#tab_djxx`">
								<span>登记信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_djxx`"  style="padding: 0;">
								<v-data-table
									:height="(containerRefOffsetHeight-107)+'px'"
									class="bit-table"
									:headers="djxxHeaders"
									:items="dialogInfoHistory.info.djxx"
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
						
						<!-- 行政限制信息 -->
						<template>
							<v-tab :href="`#tab_xzxzxx`">
								<span>限制信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_xzxzxx`"  style="padding: 0;">
								<v-data-table
									:height="(containerRefOffsetHeight-107)+'px'"
									class="bit-table"
									:headers="xzxzxxHeaders"
									:items="dialogInfoHistory.info.xzxzxx"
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
						
						<!-- 维修资金信息 -->
						<template>
							<v-tab :href="`#tab_wxzjxx`">
								<span>维修资金信息</span>
							</v-tab>
							<v-tab-item  :value="`tab_wxzjxx`"  style="padding: 0;">
								<v-data-table
									:height="(containerRefOffsetHeight-107)+'px'"
									class="bit-table"
									:headers="wxzjxxHeaders"
									:items="dialogInfoHistory.info.wxzjxx"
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
				<div class="bit_dialog_info_btn">
					<v-btn color="primary" style="margin: 0 10px;" @click="dialogInfoHistory.close()">知道了</v-btn>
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
	},
	async mounted(){
		await this.initFn();
		//20220616 北海需求 资金监管协议备案 只能整幢选择
		if(this.versionType.indexOf('北海')!=-1&&this.hddy.llywmc&&this.hddy.llywmc.indexOf('商品房资金监管协议备案')!=-1){
			this.canClick = false;
		}
	},
	data() {
		return {
			canClick:true,
			containerRefOffsetHeight:0,
			tab:'tab_info',
			show:false,
			dyIndex:0,
			isAllSelected:false,
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			isCheckMore:false,
			rowStyleOption:{
			  hoverHighlight: false,
			},
			headerHeaders:[
				{ 
					field: "lc", key: "lcheader", title: "楼层", align: "center",fixed: "left",width:this.$bit.deviceType==='Mobile'?70:100,
					renderHeaderCell:({ column }, h)=>{
						return(
							<span class={['fh-span',this.tableData[this.dyIndex].sfyx==='1'?'hselect':'']} on-click={()=>{this.dyClickFn()}}>
								<span class="lc">楼层</span>
							</span>
						)
					}
				},
				{ 
					field: "dy", key: "dyheader", title: "单元", align: "center",
					renderHeaderCell:({ column }, h)=>{
						return(
							<div class="bit-lpb2-table-header-r">
								<div class="bit-lpb2-table-header-r-header">
									<button type="button" disabled class="v-btn v-btn--disabled v-btn--contained v-btn--fab v-btn--round theme--light v-size--x-small" style="background-color: #77b5e9; border-color: #77b5e9;width:30px;height:30px;">
										<span class="v-btn__content">
											<i class="v-icon notranslate mdi mdi-chevron-double-left theme--light" style="color: rgb(255, 255, 255); caret-color: rgb(255, 255, 255);"></i>
										</span>
									</button>
									<span>{this.tableData[this.dyIndex].dy}单元</span>
									<span>
									<button type="button" disabled class="v-btn v-btn--disabled v-btn--contained v-btn--fab v-btn--round theme--light v-size--x-small" style="background-color: #77b5e9; border-color: #77b5e9;width:30px;height:30px;">
										<span class="v-btn__content">
											<i class="v-icon notranslate mdi mdi-chevron-double-right theme--light" style="color: rgb(255, 255, 255); caret-color: rgb(255, 255, 255);"></i>
										</span>
									</button>
									</span>
								</div>
							</div>	
						)
					},
				},
			],
			contentHeaders:[
				{ 
					field: "qsc", key: "lccontent", title: "楼层", align: "center",fixed: "left",width:this.$bit.deviceType==='Mobile'?70:100,
					renderBodyCell:({ row, column, rowIndex },h)=>{
						return(
							<span class={['fh-span',row.sfyx==='1'?'hselect':'']} on-click={()=>{this.cClickFn(row, column, rowIndex)}}>
								<span class="qsc">{row.qsc}</span>
							</span>
						)
					}
				},
			],
			tableData:[],
			allzd:[{ zdmc: '建筑面积', zd: 'jzmj',dw:'㎡' },{ zdmc: '规划用途', zd: 'ghyt' }],
			showZD:[],
			dialogInfoHistory:{
				show: false,
				info: {
					fwxx:[{}],
					jgbaxx:[{}],
					fwjyxx:[],
					zjjgxx:[],
					djxx:[],
					xzxzxx:[],
					wxzjxx:[],
				},
				history: [],
				dyqjl:[],
				xzqjl:[],
				close: () => {
					this.dialogInfoHistory.show = false;
					this.dialogInfoHistory.info = {};
					this.dialogInfoHistory.history = [];
				}
			},
			fwjyxxHeaders:[
				{ text: '合同编号', align: 'center',class: 'bit-table-header font', value: 'htbh' },
				{ text: '买受人', align: 'center',class: 'bit-table-header font', value: 'msr' },
				{ text: '合同当前状态', align: 'center',class: 'bit-table-header font', value: 'htzt' },
				{ text: '合同网签时间', align: 'center',class: 'bit-table-header font', value: 'qyrq' },
				{ text: '备案时间', align: 'center',class: 'bit-table-header font', value: 'barq' },
				{ text: '撤销时间', align: 'center',class: 'bit-table-header font', value: 'cxrq' },
				{ text: '变更时间', align: 'center',class: 'bit-table-header font', value: 'bgrq' },
			],
			zjjgxxHeaders:[
				{ text: '合同编号', align: 'center',class: 'bit-table-header font', value: 'htbh' },
				{ text: '账号', align: 'center',class: 'bit-table-header font', value: 'zh' },
				{ text: '入账金额(元)', align: 'center',class: 'bit-table-header font', value: 'rzje' },
				{ text: '状态', align: 'center',class: 'bit-table-header font', value: 'zt' },
			],
			djxxHeaders:[
				{ text: '登记业务名称', align: 'center',class: 'bit-table-header font', value: 'ywxl' },
				{ text: '权利人', align: 'center',class: 'bit-table-header font', value: 'qlr' },
				{ text: '登记时间', align: 'center',class: 'bit-table-header font', value: 'djsj' },
				{ text: '权属状态', align: 'center',class: 'bit-table-header font', value: 'qszt' },
				{ text: '附记', align: 'center',class: 'bit-table-header font', value: 'fj' },
			],
			xzxzxxHeaders:[
				{ text: '限制业务名称', align: 'center',class: 'bit-table-header font', value: 'ywxl' },
				{ text: '限制标的', align: 'center',class: 'bit-table-header font', value: 'fwzl' },
				{ text: '限制机关', align: 'center',class: 'bit-table-header font', value: 'cfjg' },
				{ text: '限制文号', align: 'center',class: 'bit-table-header font', value: 'cfwh' },
				{ text: '申请执行人', align: 'center',class: 'bit-table-header font', value: 'sqzxr' },
				{ text: '操作人', align: 'center',class: 'bit-table-header font', value: 'czr' },
				{ text: '操作时间', align: 'center',class: 'bit-table-header font', value: 'czsj' },
				{ text: '状态', align: 'center',class: 'bit-table-header font', value: 'zt' },
				{ text: '附记', align: 'center',class: 'bit-table-header font', value: 'fj' },
				{ text: '限制原因', align: 'center',class: 'bit-table-header font', value: 'cfyy' },
			],
			wxzjxxHeaders:[
				{ text: '合同编号', align: 'center',class: 'bit-table-header font', value: 'htbh' },
				{ text: '交存时间', align: 'center',class: 'bit-table-header font', value: 'jcsj' },
			],
		};
	},
	methods: {
		//初始化
		async initFn(){
			await this.$loading.show();
			let hMaxNo = Math.ceil((+this.wid - (this.$bit.deviceType==='Mobile'?70:100))/150);
			for (let dy of this.data.dy) {
				let dyObj = {c:[]};
				dyObj.cHMaxNo = dy.cHMaxNo;
				dyObj.dy = dy.dy;
				dyObj.sfyx = dy.sfyx;
				for (let c of dy.c) {
					let cObj = {};
					cObj.dy = c.dy;
					cObj.qsc = c.qsc;
					cObj.zhzhc = c.zhzhc;
					cObj.sfyx = c.sfyx;
					c.h.forEach((val,index)=>{
						cObj[`fh${index}`] = val;
					})
					let syNum = dy.cHMaxNo - c.h.length;
					syNum = hMaxNo>syNum?hMaxNo:syNum;
					for(let i =0;i<syNum;i++){
						cObj[`fh${c.h.length+i}`] = {fh:''};
					}
					dyObj.c.push(cObj);
				}
				
				this.tableData.push(dyObj);
			}
			let dyHMaxNo = this.tableData[this.dyIndex].cHMaxNo;
			dyHMaxNo = hMaxNo>dyHMaxNo?hMaxNo:dyHMaxNo;
			for(let i =0;i<dyHMaxNo;i++){
				this.contentHeaders.push(
					{
						field: "fh"+i, key: "fh"+i, title: "房号"+i, align: "center",width:150,
						renderBodyCell:({ row, column, rowIndex },h)=>{
							if(row[column.field].fh){
								return(
									<span class={['fh-span',row[column.field].syq==='true'?'syq':'wql',row[column.field].sfyx==='1'?'hselect':'']} on-click={()=>{this.hClickFn(row, column, rowIndex)}}>
										{row[column.field].syq==='true'&&row[column.field].dyq=='false'?<span class="dyq"></span>:''}
										{row[column.field].syq==='true'&&row[column.field].yyq=='false'?<span class="yyq"></span>:''}
										{row[column.field].syq==='true'&&row[column.field].xzq=='false'?<span class="xzq"></span>:''}
										<span class="fh">{row[column.field].fh}</span>
										{this.showZD.map(item=>{return <span>{row[column.field][item.zd]}{item.dw?<span class="dw">{item.dw}</span>:''}</span>})}
									</span>
								)
							}else{
								return(
									<span></span>
								)
							}	
						}
					}
				)
			}
			await this.$loading.hide();
			this.ztJudgeFn();
			this.show = true;
		},
		//字段显示
		zdShowFn(e){
			if(e&&e.length>0){
				let lsArr = [];
				e.forEach(val=>{
					for (let item of this.allzd) {
						if(item.zd === val){
							lsArr.push(item);
							break;
						}
					}
				})
				this.showZD = [...lsArr];
			}else{
				this.showZD = [];
			}
		},
		//全选
		selectAllFn(e){
			this.tableData.forEach(dy=>{
				dy.sfyx = this.isAllSelected==='1'?'1':'0';
				dy.c.forEach(c=>{
					c.sfyx = dy.sfyx;
					for(let key in c){
						if(key.indexOf('fh')!=-1){
							c[key].sfyx = c.sfyx;
						}
					}
				})
			})
		},
		//户点击
		async hClickFn(row, column, rowIndex){
			if(this.canClick&&this.isCheckMore&&row[column.field].canSelect===true){
				if(row[column.field].sfyx == '1'){
					row[column.field].sfyx = '0';
				}else{
					row[column.field].sfyx = '1';
				}
				this.ztJudgeFn();
			}else{
				await this.getHInfoAndHistoryFn(row[column.field]);
			}
		},
		//层点击
		cClickFn(row, column, rowIndex){
			if(this.canClick&&this.isCheckMore){
				row.sfyx = row.sfyx == '1'?'0':'1';
				for(let key in row){
					if(key.indexOf('fh')!=-1){
						row[key].sfyx = row.sfyx;
					}
				}
				this.ztJudgeFn();
			}	
		},
		//单元点击
		dyClickFn(){
			if(this.canClick&&this.isCheckMore){
				this.tableData[this.dyIndex].sfyx = this.tableData[this.dyIndex].sfyx == '1'?'0':'1';
				this.tableData[this.dyIndex].c.forEach(c=>{
					c.sfyx = this.tableData[this.dyIndex].sfyx;
					for(let key in c){
						if(key.indexOf('fh')!=-1){
							c[key].sfyx = c.sfyx;
						}
					}
				})
				this.ztJudgeFn();
			}	
		},
		//状态判断
		ztJudgeFn(){
			let isAllSelected = true;
			this.tableData.forEach(dy=>{
				let isDySelected = true;
				dy.c.forEach(c=>{
					let isCSelected = true;
					for(let key in c){
						if(key.indexOf('fh')!=-1){
							if(c[key].canSelect===true){
								if(c[key].sfyx!='1'){
									isCSelected = false;
									isDySelected = false;
									isAllSelected = false;
								}
							}
						}
					}
					if(isCSelected){
						c.sfyx = '1';
					}else{
						c.sfyx = '0';
					}
				})
				if(isDySelected){
					dy.sfyx = '1';
				}else{
					dy.sfyx = '0';
				}
			})
			if(isAllSelected){
				this.isAllSelected  = '1';
			}else{
				this.isAllSelected  = false;
			}
		},
		//获取房屋的信息和历史
		async getHInfoAndHistoryFn(h){
			await this.$loading.show();
			await this.$http.post('/businesslpb/getlpbfwxx',{fbm:h.fbm},{ bitload: false }).then(async res=>{
				this.tab = 'tab_fwxx';
				this.dialogInfoHistory.show = true;
				this.dialogInfoHistory.info.fwxx = (res.fwxx&&res.fwxx.length>0)?res.fwxx:[{}];
				this.dialogInfoHistory.info.jgbaxx = (res.jgbaxx&&res.jgbaxx.length>0)?res.jgbaxx:[{}];
				this.dialogInfoHistory.info.fwjyxx = res.fwjyxx?res.fwjyxx:[];
				this.dialogInfoHistory.info.zjjgxx = res.zjjgxx?res.zjjgxx:[];
				this.dialogInfoHistory.info.djxx = res.djxx?res.djxx:[];
				this.dialogInfoHistory.info.xzxzxx = res.xzxzxx?res.xzxzxx:[];
				this.dialogInfoHistory.info.wxzjxx = res.wxzjxx?res.wxzjxx:[];
				await this.$loading.hide();
				setTimeout(async()=>{
					this.containerRefOffsetHeight = this.$refs.containerRef.offsetHeight;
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
		//查看合同
		async htbhClickFn(item){
			if(item.htbh!='' && item.htbh!=null){
				let url = '';
				await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.htbh.replace('YS','') }).then(async res => {
					let processHtData = res;
					if(processHtData.length>0){
						for(let i = 0; processHtData.length > i; i++) {
							for (let j = 0; processHtData[i].wj.length > j; j++) {
								if(processHtData[i].wj[j].mc=='买卖合同'){
									url=processHtData[i].wj[j].lj;
								}
							}
						}
					}
				});
				this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + url)});
			}
		},
	}	
};
</script>
<style lang="scss" scoped>
.bit-lpb2-container{
	position: relative;
}
.bit-lpb2-tool-l{
	display: flex;
	justify-content: center;
	align-items: center;
}
.bit-lpb2-tool{
	display: flex;
	justify-content: space-between;
	align-items: center;
	line-height: 30px;
	padding: 0 2px;
	.bit-lpb2-tool-r{
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
</style>
