<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input class="search-input" placeholder="项目名称"  v-model='query.xmmc'   auto-grow  ></bit-input>
                    <bit-date class="search-input" label="到账时间" auto-grow v-model="query.jysj" :today="false"></bit-date>
                    <v-btn  @click="searchDataFn" class="mb-1 ml-2 mt-1" color="primary">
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
                <v-btn v-if="ywxh!=820767&&versionType.indexOf('济源')<0" @click='apply(item)'  class="ml-1 l0"  color="primary" >
                    发起冲正
                </v-btn>
                <v-btn v-if="versionType.indexOf('北海')<0&&versionType.indexOf('济源')<0" @click='showdialog(item)'  class="ml-1 l0"  color="primary" >
                    发起调账
                </v-btn>
                
                <v-btn v-if="ywxh == 820770" @click='showdialog(item)'  class="ml-1 l0"  color="primary" >
                    发起调账
                </v-btn>

                <v-btn v-if="versionType.indexOf('北海')>=0||versionType.indexOf('济源')>=0" @click='applytz(item)'  class="ml-1 l0"  color="primary" >
                    发起调账
                </v-btn>

                <v-btn v-if="versionType.indexOf('北海')>=0||versionType.indexOf('济源')>=0" @click='applybhcz(item)'  class="ml-1 l0"  color="primary" >
                    发起退款
                </v-btn>
                <!-- <v-btn v-if="ywxh==820767"   class="ml-1 l0"  color="primary" >
                    发起调账
                </v-btn> -->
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
		<v-dialog v-model="jianguan" max-width="99%">
            <v-form ref="form_zjjg" lazy-validation>
			<v-card >
				<v-card-title class="headline">
					请先填写调账信息
				</v-card-title>
				<v-card-text >
					<v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select
                                label="资金类别" 
                                v-model="zzlb"
                                :items="zzlbinfo"
                                itemText="text"
                                itemValue="value"
                                :noDefault='true'
                               
                                :rules="formRules.NOEmpty"
                            ></bit-select>
                        </v-col>
                        <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input
                                auto-grow 
                                uppercase
                                label="合同号" 
                                v-model="hth"
                                :rules="formRules.NOEmpty"
                            ></bit-input>
                        </v-col>
                    </v-row>
				</v-card-text>
				<v-card-actions>
					<!-- v-if="ywxh!=21418&&ywxh!=80039" -->
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'  color="#f54743" rounded
					@click="jianguan=false;hth=''">
						取消
					</v-btn>
                    <v-btn  class='tijiaoanniu'  color="#f54743" rounded
					@click="applyTZ">
						确定
					</v-btn>
				</v-card-actions>
			</v-card>
            </v-form >
		</v-dialog>
	</div>
</template>

<script>
//北海发起调账也在这里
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
              
                { text: '监管银行', align: 'center', value: 'jgyh' },
                { text: '监管账户 ', align: 'center', value: 'zzh' },
                { text: '银行流水号', align: 'center', value: 'yhjylsh' },
                { text: '交易时间', align: 'center', value: 'jysj' },
                { text: '本次到账金额', align: 'center', value: 'bcdzje' },
                { text: '项目名称', align: 'center', value: 'xmmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            
        
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            lsShow:false,
            showLIstMore:false,
            data:{},
            hth:'',
            jianguan:false,
            zzlbinfo:[{text:'自有款',value:0},{text:'公积金',value:1},{text:'商业贷款',value:2}],
            zzlb:null,
            ywxh:'',
            query:{}
            }
		},
  
		async created() {
		    this.searchFndata()
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${60}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
            this.ywxh = this.$route.query.ywxh
        },
		
		methods: {
            searchFndata(){
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
                this.searchFn()
            },
       
            //滚动时列表查询
            pullLoadingFn(){
			
            },
            //初始化
			async searchFn(){
                this.listData = []
                this.$http.post('/spfzjjg/loadZzhBmkls',{...this.query}).then(res=>{
                    this.listData =res
                    console.log(this.listData)
                   
                  
                })
			},
            apply(item){
                this.$confirm(`是否发起冲正?`,
                    [
                        { text: '取消'},
                        { text: '确定' ,onPress:()=>{
                        this.$loading.show()
                        this.$http.post('/spfzjjg/doZzhTksq',{yhjylsh:item.yhjylsh}).then(res=>{
                            this.$message.success('冲正完成')
                        })
                        }}
                    
                    ]
                )
                
           },
           showdialog(item){
            this.jianguan = true
            this.info = item
           },
           applyTZ(){
            if(!this.$refs.form_zjjg.validate()){
                this.$message.error('请先填写调账信息')
                return false
            }
                this.$http.post('/spfzjjg/saveSpfTzjg',{yhjylsh: this.info.yhjylsh,zrfhtbah:this.hth,zzlb:this.zzlb}).then(res=>{
                    this.$message.success('调整完成')
                })
           },
        
           applytz(item){
                let data = {
                    ywxh:820780,
                    hd:{
                        cjrdwmc:this.grInfo.dwinfo.dwqch,
                        cjrdwxh:this.grInfo.dwinfo.dwxh,
                        cjrmc:this.grInfo.grqch,
                        cjrxh:this.grInfo.grxh,
                        ywxlxh:820775
                    },
                    jylsh:item.yhjylsh,
                    tzxx:[],

                }
                this.$http.post('/spfzjjg/saveYszjjgBmkTzSq',{...data}).then(res=>{
                    this.$bit.router.push('/detail_zjjgcz', { ywbh: res, ywxh: 820780 });
                })
            },
            applybhcz(item){
                let data = {
                    ywxh:820810,
                    hd:{
                        cjrdwmc:this.grInfo.dwinfo.dwqch,
                        cjrdwxh:this.grInfo.dwinfo.dwxh,
                        cjrmc:this.grInfo.grqch,
                        cjrxh:this.grInfo.grxh,
                        ywxlxh: 820805
                    },
                    jylsh:item.yhjylsh,

                }
                this.$http.post('/spfzjjg/saveYszjjgBmkTzSq',{...data}).then(res=>{
                    this.$bit.router.push('/detail_zjjgcz', { ywbh: res, ywxh: 820810 });
                })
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
</style>
