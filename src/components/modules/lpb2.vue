<template>
	<div class="bit-lpb2-container" v-if="show">
		<!-- tool -->
		<div class="bit-lpb2-tool"></div>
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
				:scroll-width="wid -40"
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
				{ field: "lc", key: "lcheader", title: "楼层", align: "center",fixed: "left",width:100,class:"ss"},
				{ 
					field: "dy", key: "dyheader", title: "单元", align: "center",
					renderHeaderCell:({ column }, h)=>{
						return(
							<div>
								<span>L</span>
								<span>单元</span>
								<span>R</span>
							</div>
						)
					}
				},
			],
			contentHeaders:[
				{ field: "qsc", key: "lccontent", title: "楼层", align: "center",fixed: "left",width:100},
			],
			tableData:[],
		};
	},
	methods: {
		//初始化
		async initFn(){
			console.log(this.data)
			await this.$loading.show();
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
					for(let i =0;i<syNum;i++){
						cObj[`fh${c.h.length+i}`] = {fh:''};
					}
					dyObj.c.push(cObj);
				}
				
				this.tableData.push(dyObj);
			}
			for(let i =0;i<this.tableData[this.dyIndex].cHMaxNo;i++){
				this.contentHeaders.push(
					{
						field: "fh"+i, key: "fh"+i, title: "房号"+i, align: "center",width:150,
						renderBodyCell:({ row, column, rowIndex },h)=>{
							if(row[column.field].fh){
								return(
									<span class="fh-span">
										<span class="fh">{row[column.field].fh}</span>
										<span>{row[column.field].jzmj}<span class="dw">㎡</span></span>	
										<span>{row[column.field].jzmj}<span class="dw">元/㎡</span></span>	
										<span>{row[column.field].ghyt}</span>
										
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
		}
	}	
};
</script>
<style lang="scss" scoped>
.bit-lpb2-container{
	position: relative;
}
</style>
