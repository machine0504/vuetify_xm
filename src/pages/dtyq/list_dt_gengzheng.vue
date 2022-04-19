<template>
	<div class='yewu-box'>
	
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
					          <bit-input   class="search-input"  label="请输入关键字"  auto-grow  ></bit-input>
                               <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                                搜索
                            </v-btn>
					</div>
					
				</div>
			</div>
			
		    <div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				hide-default-footer
				fixed-header
				disable-pagination
                :height="resultRefH-1"
                v-tablePullLoading:[listLoad]="pullLoadingFn"
				disable-filtering
				disable-sort
				>
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
                    
					<v-btn @click="shenqing(item)"    class="ml-1 l0"  color="primary" >
					    申请变更数据
					</v-btn>
				</template>
				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
            </v-data-table>
		    </div>
	
	
		
	</div>
</template>

<script>
	
	

    
	export default {
        name:'list_dt_gengzheng',
		components: {
		
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
			searchData:"",
	        resultRefH:0,
			headers:[
              
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

           
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            }
		},
		created() {
            this.headersFn()
		    this.searchFn()
		},
        mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${110}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		computed: {

		},
		methods: {
            headersFn(){
                this.headers=[]
                if(this.$route.query.ywxh=='80210'){
                    this.headers=[
                        { text: '价格会商业务编号 ', align: 'center', value: 'ywbh' },
                        { text: '开发企业名称', align: 'center', value: 'unit' },
                        { text: '项目名称', align: 'center', value: 'project' },
                        { text: '宗地不动产登记单元代码', align: 'center', value: 'zddjdydm' },
                        { text: '幢号', align: 'center', value: 'lh' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else if(this.$route.query.ywxh=='80170'){
                    this.headers=[
                        { text: '预售方案业务编号 ', align: 'center', value: 'ywbh' },
                        { text: '开发企业名称', align: 'center', value: 'unit' },
                        { text: '项目名称', align: 'center', value: 'project' },
                        { text: '宗地不动产登记单元代码', align: 'center', value: 'zddjdydm' },
                        { text: '幢号', align: 'center', value: 'lh' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else{
                    this.headers=[
                        { text: '进度勘察业务编号 ', align: 'center', value: 'ywbh' },
                        { text: '开发企业名称', align: 'center', value: 'unit' },
                        { text: '项目名称', align: 'center', value: 'project' },
                        { text: '宗地不动产登记单元代码', align: 'center', value: 'zddjdydm' },
                        { text: '幢号', align: 'center', value: 'lh' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }
            },
            //搜索时点击的方法
            searchDataFn(){
				
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
            },
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                
            },
			
            //初始化
			async searchFn(){
                let obj = {}
                obj.name = this.grInfo.grqch
                obj.id = this.grInfo.zjhm
                obj.unitName = this.grInfo.dwinfo.dwqch
                if(this.$route.query.ywxh=='80210'){
                    obj.businessName = '价格会商'
                }else if(this.$route.query.ywxh=='80170'){
                    obj.businessName = '预售方案'
                }else{
                    obj.businessName = '进度勘察'
                }
                
                
                this.$http.post('/query/change/byType',{...obj}).then(res=>{
                        this.listData = res
                })
			},
            
        

            async shenqing(item){
				this.$loading.show()
                let shuju =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
                data.ssywbh = item.ywbh
                data.businessinfo = {
                    ssywbh :item.ywbh
                }
                data.hd.sjly = shuju.hd.sjly
				data.ywxh = this.$route.query.ywxh;
                if(this.$route.query.ywxh=='80210'){
                    data.hd.ywxlxh =  '80200';
                }else if(this.$route.query.ywxh=='80170'){
                    data.hd.ywxlxh =  '80160';
                }else{
                   
                }
                data.jd_f = shuju.jd_f
                data.jd_gr = shuju.jd_gr
                data.jd_ql = shuju.jd_ql
                this.$api.saveData(data).then(res=>{
                    if(this.$route.query.ywxh=='80210'){
                        this.$bit.router.push('/detail_dtyq_ywbh',{ ywbh: res, ywxh: this.$route.query.ywxh });
                    }else if(this.$route.query.ywxh=='80170'){
                        this.$bit.router.push('/detailXiaoShou',{ ywbh:  res, ywxh: this.$route.query.ywxh });
                    }else{
                    
                    }
                    
                })
				
            },
           
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    padding: 10px 10px;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
}
.table-div::-webkit-scrollbar {
  display: none;
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}
</style>
