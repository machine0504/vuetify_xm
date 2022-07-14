<template>
	<div class="bit-lpb2-container" v-if="show">
		<!-- tool -->
		<div class="bit-lpb2-tool">
			<div class="bit-lpb2-tool-l">
				<span>筛选:</span>
				<span>
					<bit-checkbox disabled color="#108ee9" :items="[{ text: '全选', value: '1' }]" value="1"></bit-checkbox>
					<bit-checkbox color="#108ee9" :items="[{ text: '建筑面积', value: '1' },{ text: '规划用途', value: '2' }]"></bit-checkbox>
				</span>
			</div>
			<div class="bit-lpb2-tool-r">
				<template>
					<bit-checkbox color="#108ee9" radio :items="[{ text: '全选', value: '1' }]"></bit-checkbox>
				</template>
				<template>
					<v-switch class="bit-list-switch" :ripple="false" label="选择模式" style="margin:0 0 3px 15px;height: 40px;line-height: 40px;"></v-switch>
				</template>
			</div>
		</div>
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
	},
	data() {
		return {
			show:false,
			dyIndex:0,
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			rowStyleOption:{
			  hoverHighlight: false,
			},
			headerHeaders:[
				{ field: "lc", key: "lcheader", title: "楼层", align: "center",fixed: "left",width:this.$bit.deviceType==='Mobile'?70:100,class:"ss"},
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
									<span>九单元</span>
									<span>
									<button type="button" class="v-btn v-btn--contained v-btn--fab v-btn--round theme--light v-size--x-small" style="background-color: #77b5e9; border-color: #77b5e9;width:30px;height:30px;">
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
				{ field: "qsc", key: "lccontent", title: "楼层", align: "center",fixed: "left",width:this.$bit.deviceType==='Mobile'?70:100},
			],
			tableData:[],
			showZD:[],
		};
	},
	methods: {
		//初始化
		async initFn(){
			console.log(this.data)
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
									<span class={['fh-span',row[column.field].syq==='true'?'syq':'wql']} on-click={()=>{this.hClickFn(row, column, rowIndex)}}>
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
			this.show = true;
			console.log(this.tableData)
		},
		//全选
		selectAllFn(){
			if(this.tableData[this.dyIndex].sfyx==='1'){
				this.tableData[this.dyIndex].sfyx = '0';
			}else{
				this.tableData[this.dyIndex].sfyx = '1';
			}
			console.log(this.tableData)
		},
		//户点击
		hClickFn(row, column, rowIndex){
			//this.showZD.push({zd:'qsc',dw:'层'},)
		}
	}	
};
</script>
<style lang="scss" scoped>
.bit-lpb2-container{
	position: relative;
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
