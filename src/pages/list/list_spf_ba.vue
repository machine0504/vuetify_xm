<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search-div'  ref='search'>
                <div class="r">
                    <bit-input class="search-input bdcdyh" v-model="search.grqch" label="个人全称" placeholder="请输入个人全称" ></bit-input>
                    <bit-input class="search-input bdcdyh" v-model="search.zjhm" label="证件号码" placeholder="请输入证件号码" ></bit-input>
                    <bit-input class="search-input bdcdyh" v-model="search.zl" label="坐落" placeholder="请输入证件号码" ></bit-input>
                    <bit-input class="search-input bdcdyh" v-model="search.ywbh" label="业务编号" placeholder="请输入证件号码" ></bit-input>
                    <v-btn class="mb-1 ml-2 mt-1" @click="searchFn" color="primary">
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
            <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
            </template>
            <template v-slot:item.btns="{item}">
                <div style="text-align:right">
                <v-btn @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    备案确认
                </v-btn>
                </div>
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
        name:'list_spf_cz',
		components: {
		    
		},
		data(){
            return {
                
			versionType:window.baseConfig.versionType,
            formRules,
			ywbh: "",
			zt: 0,
			listData: [],
	        resultRefH:0,
			headers:[
				{ text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '单位全称', align: 'center', value: 'crfqc' },
                { text: '坐落 ', align: 'center', value: 'zl' },
              
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            
        
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            grqch:null,
            zjhm:null,
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            lsShow:false,
            showLIstMore:false,
            hth:'',
            jianguan:false,
            zzlbinfo:[{text:'自有款',value:0},{text:'公积金',value:1},{text:'商业贷款',value:2}],
            zzlb:null,
            search:{},
            ywxh:null,
            ywdy:null,
            }
		},
  
		async created() {
            if(this.$route.query.ywxh){
			    this.ywxh = this.$route.query.ywxh;
                this.$api.getYwdy({ ywmcxh:this.ywxh  }).then(res=>{
                    this.ywdy = res;
                    if (this.ywdy.ywxl.length == 0) {
                        this.ywdy.ywxl.push(this.ywdy.hddy);
                    }
                })
            }
		    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                this.search.grqch = this.grInfo.grqch
                this.search.zjhm = this.grInfo.zjhm
                this.searchFn()
            }
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${60}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
          
       
            //滚动时列表查询
            pullLoadingFn(){
			
            },
            //初始化
			async searchFn(){
                this.grqch = this.search.grqch
                this.zjhm = this.search.zjhm
                this.listData = []
                this.$http.post('/businesswqba/getwqbalist',{grqch:this.grqch ,zjhm:this.zjhm,ywxh:this.ywxh}).then(res=>{
                    this.listData =res
                    console.log(this.listData)
                   
                  
                })
			},
            apply(item){
                let grqch = this.grqch
                this.$confirm(`是否发起商品房交易备案确认业务?`,
                    [
                        { text: '取消'},
                        { text: '确定' ,onPress:()=>{
                        this.$loading.show()
                        this.$http.post('/businesswqba/getwqba',{grqch:this.grqch,zjhm:this.zjhm,ywxh:this.ywxh,ywbh:item.ywbh}).then(res=>{
                           let data = res
                           data.ywxh = this.ywxh
                           data.hd.ywxlxh =  this.ywdy.ywxl[0].ywdyxh
                           this.$api.saveData( data ).then(res=>{
                               this.$router.push('detail_qf?')
                               this.$router.push({path:"/detail_qf",query:{ywbh:res,ywxh:this.ywxh}})
                           })
                        })
                        }}
                    
                    ]
                )
                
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
    padding-bottom:60px ;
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
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;

    .r {
      width: 100%;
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
    .r {
      text-align: right;
    }
  }
}
</style>
