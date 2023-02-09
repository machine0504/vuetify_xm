<template>
	<div ref='content' class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input   class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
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
                    <v-row v-if="zt==1">
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="经纪机构全称" v-model="item.dwqch" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权证号" v-model="item.tdsyzh" disabled></bit-input>
						</v-col>
                    </v-row>  

                    <v-row v-if="zt==0">
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管主账户" v-model="item.xdzh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管银行" v-model="item.dwqc" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="到账金额" v-model="item.xzhbqfs" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="来账卡号" v-model="item.fkfyhkh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="交易流水号" v-model="item.jylsh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="到账时间" v-model="item.jyfqsj" disabled></bit-input>
						</v-col>
                    </v-row>
                       
                </v-card-text>
                <v-card-actions class="d-flex justify-space-around">
                    <v-btn  v-if="zt==0" @click="applydz(item)" :disabled="item.hdmc=='申请'"  color="primary" >调账</v-btn>
				</v-card-actions>
            </v-card>
        </div>
        <v-bottom-navigation  v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
            <v-btn>
                <span>待调账</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>
            <v-btn>
                <span>已调账</span>
                <v-icon>mdi-clipboard-check</v-icon>
            </v-btn>
		</v-bottom-navigation>
	</div>
</template>

<script>

	export default {
        name:'clf_dz_yw',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			listData: [],
            zt:0,
            pageinfo:{},
            showLIstMore:false,
            listLoadt:false,
            listLoad:false,
            grFlag:'0',
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            }
		},
		async created() {
            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                this.grFlag = '1'
            }
            this.searchFndata()
		},
        mounted(){
            let height = this.$refs.content.offsetHeight
            this.$refs.scroll.style.height = `${height - 120}px`
        },
	
		methods: {
            searchFndata(){
                this.$loading.show()
                this.listData = 0
                if(this.zt==0){
                    this.pageinfo = {currPageNo : 1,pageSize : 20,}
                    this.wtlistinfo()
                }else{
                    this.pageinfo = {pageNum:0,size:20}
                    this.listInfo()
                }
            },
            listInfo(){
                this.$http.post('/clfzjjg/queryDtzList',{...this.pageinfo,tzFlag:'1',grFlag:this.grFlag}).then(res=>{
                    this.listData = res
                    this.$loading.hide()
                })
            },
            wtlistinfo(){
                this.$http.post('/clfzjjg/queryDtzList',{...this.pageinfo,tzFlag:'0',grFlag:this.grFlag}).then(res=>{
                    this.listData = res
                    this.$loading.hide()
                })
            },
            async applydz(item){
              this.$router.push({path:"/clf_dz_yw_xq",query:{fkfyhhm:item.fkfyhkh,jylsh:item.jylsh}})
            },
      
            //滚动时列表查询
            pullLoadingFn(){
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
