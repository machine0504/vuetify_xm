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
				:style="{width:wid+'px',height:hei-500+'px','word-break':'break-all'}"
				:max-height="hei - 500"
				:scroll-width="wid -40"
				:border-around="true"
				:border-x="true"
				:border-y="true"
				:fixed-header="false"
				:row-style-option="rowStyleOption"
				:columns="contentHeaders" 
				:table-data="tableData"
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
		console.log(this.data)
		this.initFn();
	},
	data() {
		return {
			show:false,
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			rowStyleOption:{
			  hoverHighlight: false,
			},
			headerHeaders:[
				{ field: "lc", key: "lcheader", title: "楼层", align: "center",fixed: "left",width:100,class:"ss"},
				{ field: "dy", key: "dyheader", title: "单元", align: "center" },
			],
			contentHeaders:[
				{ field: "qsc", key: "lccontent", title: "楼层", align: "center",fixed: "left",width:100},
			],
			tableData:[],
		};
	},
	methods: {
		//初始化
		initFn(){
			let lsobj = {};
			for (let c of this.data.dy[0].c) {
				
			}
			for(let i = 0;i<this.data.dy[0].cHMaxNo;i++){
				this.contentHeaders.push(
					{
						field: "fh"+i, 
						key: "fh"+i, 
						title: "fh"+i, 
						align: "center",
						width:150
					}
				)
				lsobj["fh"+i] = "fh"+i;
			}
			this.tableData.push(lsobj);
			
			console.log(this.data.cHMaxNo,this.contentHeaders,this.tableData)
			this.show = true;
			
		}
	}	
};
</script>
<style lang="scss" scoped>
.bit-lpb2-container{
	position: relative;
}
</style>
