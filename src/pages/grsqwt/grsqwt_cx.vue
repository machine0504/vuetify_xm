<template>
	<div class='yewu-box'>
	
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
					          <bit-input   class="search-input" v-model="ywbh"   label="请输入业务编号"  auto-grow  ></bit-input>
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
                <template v-slot:item.cjsj="{ item }">
                    <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
                </template>
                <!-- 授权人列 -->
                <template v-slot:item.cjrmc="{ item }">
                    <span v-if="$store.getters['desensitize/isShowAll']">{{ item.cjrmc }}</span>
                    <span v-else>{{ $desensitize.name(item.cjrmc) }}</span>
                </template>
                <!-- 被授权人列 -->
                <template v-slot:item.jdgrqch="{ item }">
                    <span v-if="$store.getters['desensitize/isShowAll']">{{ item.jdgrqch }}</span>
                    <span v-else>{{ $desensitize.name(item.jdgrqch) }}</span>
                </template>
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
                
                    <v-btn @click='detail(item)' v-if='zt==0' class="ml-1 l0"  color="primary" >
                        详情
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
        name:'grsqwt_cx',
		components: {
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),


			listData: [],
			searchData:"",
	        resultRefH:0,
			headers:[
                { text: '业务编号 ', align: 'center', value: 'dh' },
                { text: '授权人 ', align: 'center', value: 'cjrmc' },
                { text: '被授权人', align: 'center', value: 'jdgrqch' },
                { text: '业务生成时间 ', align: 'center', value: 'cjsj' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

            listLoad:false,

       
    
            
            }
		},
		
      
        mounted(){
            this.grInfo=JSON.parse(this.$bit.storage.getItem("_userinfo"))
            this.$refs.resultRef.style.height = `calc(100% - ${110}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
            this.getfilelist()
        },
		computed: {

		},
		methods: {
       
            detail(item){
                this.$router.push({path:'detail_grsqwt',query:{ywbh:item.dh,ywxh:item.ywmcxh}})
            },
            getfilelist(){
                this.$http.post('/query/querySqwtYwxx',{ywbh:this.ywbh}).then(res=>{
                    this.listData = res.rows
                 
                    this.$loading.hide()
                })
            },
      
         
         
            //搜索时点击的方法
            searchDataFn(){
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
                this.getfilelist()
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
                    
                    this.$http.post(`/query/querySqwtYwxx`,{ywbh:this.ywbh}).then(res=>{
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
			
            

            async shenqing(item){
                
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
.up-button-box{
    width: 100%;
    height: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
}


 .info-file{
                padding: 12px;
                min-height: 126px;
                box-sizing: border-box;
                position: relative;
                display: flex;
                flex-wrap: wrap;
                .img-show{
                    width: 102px;
                    height: 102px;
                    margin-right: 10px;
                    margin-top: 10px;
                    position: relative;
                    .show-img-item{
                        width: 100%;
                        height: 100%;
                    }
                  
                }
                .input{
            
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    background: url('../../assets/add.png');
                    background-size:100% 100% ;
                    border: 1px dashed #8a8a8a;
                    box-sizing: border-box;
                    border-radius: 10px;
                     margin-top: 10px;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                        cursor: pointer;
                    }
                }
              
            }
.delete-img{
    position: absolute;
    top:0px;
    right: 0px;
    width: 30px;
    height: 30px;
    cursor: pointer;
}
.loudong-title{
    margin-left: 20px;
    font-size: 14px;
}

.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
