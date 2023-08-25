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
					<v-btn @click="shenqing(item)"    class="ml-1 l0" color="primary" >
					    再次申请价格会商
					<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>

                <template v-slot:item.lhs="{  item}">
					<span style="width: 0 !important;">
                       {{item.lhs.toString()}}
                    </span>
					
				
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
        name:'list_jgzhs',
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
                { text: '未通过会商业务编号 ', align: 'center', value: 'ywbh' },
                { text: '项目名称', align: 'center', value: 'promote' },
                { text: '宗地不动产登记坐落', align: 'center', value: 'location' },
                { text: '规划幢号', align: 'center', value: 'lhs' },
				{ text: '物业类型', align: 'center', value: 'type' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo:{},
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            }
		},
		created() {
		    
		},
        mounted(){
           
            this.grInfo=JSON.parse(this.$bit.storage.getItem("_userinfo"))
             this.searchFn()
            this.$refs.resultRef.style.height = `calc(100% - ${110}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		computed: {

		},
		methods: {
            //搜索时点击的方法
            searchDataFn(){
				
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
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
                    
                    this.$http.get(`/query/house/price/negotiation?name=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}`).then(res=>{
                        this.$loading.hide()
                        this.listLoad= false
                        if(res.length<20){
                            this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res]
							this.showLIstMore = true
                        }
                        if(this.pageInfo.currPageNo==1){
                            this.listData = res
                        }else{
                            this.listData = [...this.listData,...res]
                        }
                    })
                }
            },
			
            //初始化
			async searchFn(){
                this.$http.get(`/query/house/price/negotiation?name=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}`)
                    .then(res=>{
                        if(res.length<20){
							this.listData = res
							this.showLIstMore = true
                        }else{
                             this.listData = res
                        }
                })
			},

            async shenqing(item){
                let jghsobj = {}
                jghsobj.hd={}
                jghsobj.ywbh = '';
                jghsobj.ywxh = this.$route.query.ywxh;
                jghsobj.hd.ywxlxh =  '80036';
				//20220225 文鑫与胜哥确认保存在businessInfo里面的上手业务编号
				jghsobj.businessInfo = {}
				jghsobj.businessInfo.ssywbh = item.ywbh
                this.$loading.show()
                let zongdiobj = await this.$api.queryDetailData({ywbh:item.ywbh})
                this.$loading.show()
                jghsobj.hd.sjly = zongdiobj.hd.sjly
                jghsobj.jd_gr  =  zongdiobj.jd_gr
                jghsobj.jd_f  =  zongdiobj.jd_f
                jghsobj.jd_ql  =  zongdiobj.jd_ql
				
				jghsobj.jd_gr.forEach(item=>{
					if(item.dwlb == '开发企业'){
						item.grxx.filter(gr=>{return gr.grlb!='法定代理人'})
						let dlr = {
							zjhm : this.grInfo.zjhm,
							grlb : "法定代理人",
							js : '法定代理人',
							zjlb : "居民身份证",
							grqch : this.grInfo.grqch,
							lxdh : this.grInfo.lxdh
						}
						item.grxx.push(dlr)
					}
                })
                this.$api.saveData(jghsobj).then(async res => {
                    this.ywbh = res;
                    this.$loading.show();
                    this.$bit.router.push('/detail_dtyq_ywbh',{ ywbh: res, ywxh: this.$route.query.ywxh });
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
