<template>
	<div class='yewu-box'>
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
					<v-btn @click="goDetaile(item)"    class="ml-1 l0" color="primary" >
					    前往
					<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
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
        name:'list_spf_bb',
		components: {
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),

			filename:'',
            suffix:'',

			listData: [],
			searchData:"",
	        resultRefH:0,
			headers:[
                { text: '报表名称', align: 'center', value: 'name' },
                { text: '操作', align: 'center nowrap', value: 'btns'}
            ],
			
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            showdio:false,

            data:null,

            showfilename:"",
            
            }
		},
		
        watch:{
            showdio:function(){
                this.data = null
                this.filename = ''
                this.showfilename = ''
                this.suffix = ''
            }
        },
        mounted(){
           
            this.listData = [{name:'普通商品房上市情况'},
                             {name:'普通商品房销售情况'},
                             {name:'普通商品房库存情况'},
                             {name:'商品房库存情况详细'},
                             {name:'商品房库存情况详细变化'}]
            this.grInfo=JSON.parse(this.$bit.storage.getItem("_userinfo"))
            this.$refs.resultRef.style.height = `calc(100% - ${10}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        
        },
        methods:{
            goDetaile(item){
                if(item.name=='普通商品房上市情况'){
                    this.$router.push({path:"/list_spf_shqk",query:{lb:'ss'}})
                }else if(item.name=='普通商品房销售情况'){
                    this.$router.push({path:"/list_spf_shqk",query:{lb:'xs'}})
                }else if(item.name=='商品房库存情况详细'){
                    this.$router.push({path:"/list_spf_shqk",query:{lb:'kcmx'}})
                }else if(item.name=='商品房库存情况详细变化'){
                    this.$router.push({path:"/list_spf_shqk",query:{lb:'kcbh'}})
                }else{
                    this.$router.push({path:"/list_spf_shqk",query:{lb:'kc'}})
                }
            }
        },
	
		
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
