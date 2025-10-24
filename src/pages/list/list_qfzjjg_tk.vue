<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input  class="search-input"  auto-grow  ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
        </div>
        <div  class="result-area" ref="resultRef">
        <v-data-table
            class="bit-table-2"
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
            <template v-slot:item.btns="{item}">
                <v-btn @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    申请退款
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
	
	import { formRules } from '@/common/validate-rules.js';
	export default {
        name:'list_qfzjjg_tk',
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
            formRules,
			searchData:"",
	        resultRefH:0,
			headers:[
               
            ],
          
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                pageFrom : 0,
				pageSize : 20,
            },

           
            listLoad:false,
            showLIstMore:false,
           
            }
		},
        
		async created() {
		    this.searchFndata()
      
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${80}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.headers=[
                    { text: '期房买卖合同注销业务编号', align: 'center', value: 'ywbh' },
                    { text: '开发企业全称', align: 'center', value: 'cjrdwmc' },
                    { text: '业务名称', align: 'center', value: 'sjywmc' },
                    { text: '购房人全称', align: 'center', value: 'gfr' },
                    { text: '房屋坐落', align: 'center', value: 'zl' },
                    { text: '操作', align: 'center', value: 'btns' },
                ]
                this.showLIstMore = false
                this.listData = []
                this.pageInfo = {
                    pageFrom : 0,
                    pageSize : 20,
                }
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    pageFrom : 0,
				    pageSize : 20,
                }
                this.searchFn()
            },
            //滚动时列表查询
            pullLoadingFn(){
                return false
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.pageFrom =  this.pageInfo.pageFrom + 1
                    let zt = 0
                    let url='/bms/search/pageQueryQfmmzx'
					this.$http.post(url,{...this.pageInfo,queryMap:{zt:1,llywmc:'商品期房转移：网签资管备案|收款|预告登记注销'}}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
						}
						if(this.pageInfo.pageFrom==0){
							this.listData = res.rows
						}else{
							this.listData = [...this.listData,...res.rows]
						}
					})
                }
            },
            //初始化
			async searchFn(){
                this.listData = []
                this.$http.post('/bms/search/pageQueryQfmmzx',{... this.pageInfo,queryMap:{zt:1,llywmc:'商品期房转移：网签资管备案|收款|预告登记注销'}}).then(res=>{
                    this.listData = res.rows
                })
			},
		    async apply(item){
                //已发起退款业务的 不能重复发起
                let validata =  await this.$http.get('/validate/validate/is/refund?ywbh='+item.ywbh)
                if(!validata.isPass){
                    this.$message.error('该注销业务已发起退款业务,退款业务编号为'+validata.mesg)
                    return false
                }

                //退款业务 不需要权力 将代理人 存到grxx 里面去 20220624 后台存储格式
                try{
                    this.$loading.show()
                    let dataInfo = {hd:{}}
                    let zhuxiao =  await this.$api.queryDetailData({ywbh:item.ywbh})
                    dataInfo.ywxh = '82040'
                    dataInfo.hd.ywxlxh = '82030'
                    dataInfo.ssywbh = item.ywbh
                    
                    
                    
                    dataInfo.jd_gr =  zhuxiao.jd_gr.filter(item=>{return item.qllb=='所有权'})
                    dataInfo.jd_gr.forEach(item=>{
                        item.grxx = [{...item}]
                    })
                    //这里后台存储数据格式需要加上单位名称信息 20220624
                    dataInfo.jd_gr.forEach(item=>{
                        item.grqch = item.grqch + '有房家庭'
                        item.dwqch = item.grqch
                    })

                    dataInfo.yd_f  =  zhuxiao.yd_f
                    dataInfo.jd_f  =  zhuxiao.jd_f
                
                    dataInfo.yd_gr  =  zhuxiao.yd_gr.filter(item=>{return item.qllb=='所有权'&& item.grlb=='受让方'})
                    let dailiren = zhuxiao.yd_gr.filter(item=>{return item.grlb=='出让方受托代理'})
                    let dailirenshuzu = [...dailiren]
                    dataInfo.yd_gr.forEach(item=>{
                        item.grxx = dailirenshuzu
                    })

                    dataInfo.zjjg   =   zhuxiao.zjjg
                    dataInfo.zjr = zhuxiao.zjr
                    this.$api.saveData({...dataInfo}).then(async res=>{
                        this.$loading.show()
                        this.$router.push({path:'/detail_qf_tk',query:{ywbh:res,ywxh:'82040'}})
                    }) 
                }catch(e){
                   console.log(e)
                }
                
            },
            
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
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
