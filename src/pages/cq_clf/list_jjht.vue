<template>
	<div ref='content' class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input v-model='query'  class="search-input"  auto-grow  ></bit-input>
                    <v-btn @click="searchFn" class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                    <v-btn style='margin-left:5px'  color="primary" @click="searchFndata"><v-icon size="18">mdi-refresh</v-icon>
                        <span style="line-height: 20px;">刷新</span>
				    </v-btn>
                </div>    
            </div>
        </div>
      
        <div ref='scroll'  class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
            <v-card   class="mb-6 orange lighten-5" v-for="(item,index) in listData" :key="index">
                <v-card-text class="py-0">
                    <v-row>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务创建时间" v-model="item.cjsj2" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="成交价格" v-model="item.cjjg" disabled></bit-input>
						</v-col>
                         <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="委托开始时间" v-model="item.qlqsrq" disabled></bit-input>
						</v-col>
                         <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="委托结束时间" v-model="item.qljsrqshow" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="卖方姓名" v-model="item.grqch" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="卖方联系电话" v-model="item.lxdh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="委托机构" v-model="item.wtjg" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="当前步骤" v-model="item.hdmc2" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房源是否发布" v-model="item.fyfb2" disabled></bit-input>
						</v-col>
                    </v-row>
                </v-card-text>
                <v-card-actions class="d-flex justify-space-around">
                    <v-btn  @click='detail(item)'   color="primary" >详情</v-btn>
				</v-card-actions>
            </v-card>
        </div>
	</div>
</template>

<script>

	export default {
        name:'list_clf_zjwt',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			listData: [],
            }
		},
		async created() {
          
            this.listInfo()
		},
        mounted(){
            let height = this.$refs.content.offsetHeight
            this.$refs.scroll.style.height = `${height - 120}px`
        },
	
		methods: {
            listInfo(){
                this.$http.post('/v2/business/query/contract/info/list',{pageNum:1,size:10}).then(res=>{

                })
            },
            detail(item){
                this.$router.push({path:'clf_jjht',query:{ywbh:item.ywbh}})
            }
        }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    height: 100%;
    width: 100%;
    overflow: hidden !important;
}
.table-div{
    width: 100%;
	overflow-y: scroll;
    padding-bottom:40px ;
    //height: calc(100% - 120px) !important;
    height :0px;
    padding-left: 10px;
    padding-right: 10px;
}
.table-div::-webkit-scrollbar {
  display: none;
}
.search {
    background: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
     box-shadow: 0 1px 10px 0px rgb(0 0 0 / 12%), 0 4px 5px 0 rgb(0 0 0 / 14%), 0 1px 10px 0 rgb(0 0 0 / 12%);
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
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 10px 0px rgb(0 0 0 / 12%), 0 4px 5px 0 rgb(0 0 0 / 14%), 0 1px 10px 0 rgb(0 0 0 / 12%);

}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
</style>
