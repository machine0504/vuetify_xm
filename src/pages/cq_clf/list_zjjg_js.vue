
<template>
	<div ref='content' class='yewu-box'>
        <div v-if="false" class="search-area" ref="searchRef">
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
      
        <div ref='scroll'  class='table-div' >
            <v-card   class="mb-6 orange lighten-5" v-for="(item,index) in listData" :key="index">
                <v-card-text class="py-0">
                    <v-row>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="本次解缴金额" v-model="item.jjje" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="可解缴利息" v-model="item.kjjlx" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="结息截止时间" v-model="item.jxjzsj" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="非税票号" v-model="item.fsph" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管银行名称" v-model="item.jgyh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="收款账户名称" v-model="item.skzhmc" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="收款账号" v-model="item.skzh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="收款银行名称" v-model="item.skyhmc" disabled></bit-input>
						</v-col>
                    </v-row>  
                       
                </v-card-text>
            </v-card>
        </div>

        <div class='button-area'>
            <v-btn   @click='apply'   class="ml-1 l0"  color="primary" >
                解缴新建
            </v-btn>
        </div>
	</div>
</template>

<script>

	export default {
        name:'list_zjjg_js',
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
            this.$refs.scroll.style.height = `${height - 60}px`
        },
	
		methods: {
            listInfo(){
                this.$http.get('/v2/business/query/all').then(res=>{
                    this.listData = res
                })
            },
            apply(){
                this.$router.push({path:"/clf_zjjg_lx"})
            },
      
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
    padding-right: 10px;padding-top: 20px;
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
