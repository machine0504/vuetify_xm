<template>
<div>
    <v-dialog v-model="isshow" max-width="800px">
        <v-card>
        <div class="bit-title">
            <bit-title :title="'请选择'+title+'开卡银行'"></bit-title>
        </div>
        <v-card-text class="pb-0">
            <v-row>
                <v-col v-if="!zt"  cols="12" sm="6" class="py-0">
                    <bit-input label="分行名称" auto-grow  v-model='search.fhmc' ></bit-input>
                </v-col>
                <v-col v-if="zt"  cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='总行名称'
                        v-model="search.zhmc"
                        :items="zhmc" 
                        dense
                        chips
                        messages="若总行名称未查询到您的开户行信息,可点击切换按钮输入分行名称查询"
                        :value ='zhmctext'
                        :readonly="search.zhmc!=''&&search.zhmc!=null&&search.zhmc!=undefined"
                        clearable
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
                <v-col v-if="versionType.indexOf('北海')<0" cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='开户行所在地:'
                        v-model="search.csmc"
                        :items="csmd"
                        dense
                        chips
                        :readonly="search.csmc!=''&&search.csmc!=null&&search.csmc!=undefined"
                        clearable
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
                <v-col v-if="versionType.indexOf('北海')>=0" cols="12" sm="6" class="py-0">
                    <bit-input label="开户行所在地" auto-grow  v-model='search.csmc' ></bit-input>
                </v-col>
                <v-col  cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='开户行网点:'
                        v-model="bankId"
                        :items="bankArr"
                        dense
                        @focus="searchFocus"
                        :readonly="bankId!=''&&bankId!=null&&bankId!=undefined"
                        clearable
                        chips
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
            </v-row>
        </v-card-text>
        <v-card-actions>
            <v-col class="pt-0 d-flex " style="justify-content: flex-end;" cols="12">
                <v-btn   style="margin-right: 5px" @click="changezt" large color="primary" >切换</v-btn>
                <v-btn   style="margin-right: 5px" large color="primary" @click="cancel">关闭</v-btn>
                <v-btn   large color="primary" @click="SearchEmit">确认</v-btn>
            </v-col>
        </v-card-actions>
        </v-card>
    </v-dialog>
</div>
</template>

<script>
export default {
    name:'bankselect',
    data(){
        return {
            csmd:[],
            zhmc:[],
            zhmcArr:[],
            bankArr:['光大银行'],
            bankArrObj:[],
            bankId:'',
            search:{
                zhmc:"",
                csmc:'',
                hbdm:'',
            },
            isshow:false,
            zhmctext:'',
            versionType: window.baseConfig.versionType,
            zt:true,

            search_zhmc:'',
            search_csmc:'',
            search_fhmc:''

        }
    },
    props:{
        showbank:{
			type:Boolean,
			default:()=>{
				return false
			}
		},
        title:{
			type:String,
			default:()=>{
				return ''
			}
		},
        
    },
    watch:{
        showbank:function(){
            if(this.showbank==true){
                this.zt = true
                this.isshow = this.showbank
                this.bankArr = []
                this.search = {
                    zhmc:"",
                    csmc:'',
                    hbdm:'',
                }
                if(this.versionType.indexOf('重庆')>=0){
                    this.search.csmc = '重庆市'
                }
                this.bankId = ''
                this.search_zhmc = ''
                this.search_csmc = ''
                this.search_fhmc = ''
            }
        },
        isshow:function(){
            if(this.isshow == false){
                this.$emit("cancel"); 
            }
        },
        zhmctext:function(){
            console.log(this.zhmctext)
        },
       
    },
    mounted(){
        try{
            let csdmArr = JSON.parse(localStorage.getItem('tempSelectList')).csdm;
            this.zhmcArr = JSON.parse(localStorage.getItem('tempSelectList')).hbdm; 
            csdmArr.forEach(item=>{
                this.csmd.push(item.dicvalue)
            })
            this.zhmcArr.forEach(item=>{
                this.zhmc.push(item.dickey)
            })
        }catch(e){
            
        }
        
        
    },
    methods:{
        //当聚焦时搜索联行名称
        searchFocus(){
            if(this.search_zhmc==this.search.zhmc&&this.search.csmc == this.search_csmc  &&this.search_fhmc == this.search.fhmc ){
                return false
            }
            this.bankArr = []
            if(this.search.csmc==''||this.search.csmc==undefined){
                this.$message.error('开户行所在地不能为空!')
                return false
            }
            if(this.zt&&(this.search.zhmc==''||this.search.zhmc==undefined)){
                this.$message.error('总行名称不能为空!')
                return false
            }
            if(!this.zt&&(this.search.fhmc==''||this.search.fhmc==undefined)){
                this.$message.error('支行名称不能为空!')
                return false
            }
            try{
                this.zhmcArr.forEach(item=>{
                    if(item.dickey==this.search.zhmc){
                        this.search.hbdm = item.dicvalue
                    }
                })
                this.$loading.show()
                if(this.title == '收款企业'){
                    this.search.type = '预售房'
                }
                let url = '/pay/getLhhInfo'
                // if(this.versionType.indexOf('北海')>=0){
                //     url = '/pay/getLhhInfoV2'
                // }
                //先临时使用 /pay/getLhhInfo 后面改成 /clfzjjg/getLhhInfo
                this.$http.post(url,{...this.search}).then(res=>{
                    if(res.length<1){
                        this.$message.error('未搜索到支行数据!')
                        return false 
                    }
                    this.bankArrObj = res
                    res.forEach(item=>{
                        this.bankArr.push(item.yhmc)
                    })
                    if(window.baseConfig.lb.indexOf('测试')>=0){
                        this.bankArr.push('必特思维银行')
                    }
                   
                    this.search_zhmc = this.search.zhmc
                    this.search_csmc = this.search.csmc 
                    this.search_fhmc = this.search.fhmc
                })
            }catch(e){
                this.bankArr.push('测试银行')
            }
        },
        cancel(){
            this.isshow = false
        },
        searchFn(){
            this.bankArr = []
            if(this.search.csmc==''||this.search.csmc==undefined){
                return false
            }
            if((this.search.zhmc==''||this.search.zhmc==undefined)&&(this.search.fhmc==''||this.search.fhmc==undefined)){
                this.$message.error('支行名称或总行名称至少一个不能为空!')
                return false
            }
            try{
                this.zhmcArr.forEach(item=>{
                    if(item.dickey==this.search.zhmc){
                        this.search.hbdm = item.dicvalue
                    }
                })
                this.$loading.show()
                if(this.title == '收款企业'){
                    this.search.type = '预售房'
                }
                //先临时使用 /pay/getLhhInfo 后面改成 /clfzjjg/getLhhInfo
                this.$http.post('/pay/getLhhInfo',{...this.search}).then(res=>{
                    if(res.length<1){
                        this.$message.error('未搜索到支行数据!')
                        return false 
                    }
                    this.bankArrObj = res
                    res.forEach(item=>{
                        this.bankArr.push(item.yhmc)
                    })
                    if(window.baseConfig.lb.indexOf('测试')>=0){
                        this.bankArr.push('必特思维银行')
                    }
                   
                    
                })
            }catch(e){
                this.bankArr.push('测试银行')
            }
            
            
        },
        SearchEmit(){
            if(this.bankId==''||this.bankId==null||this.bankId==undefined){
                this.$message.error('请先选择开户行网点')
                return false
            }else{
                if(this.bankId=='必特思维银行'){
                    this.$emit("bankid",{lhh: "999999999999",
                                        yhmc: "必特思维银行"}); 
                    this.isshow = false
                }else{
                    this.bankArrObj.forEach(item=>{
                        if(item.yhmc==this.bankId){
                            this.$emit("bankid",item); 
                            this.isshow = false
                        }
                    })
                }
                
                
            }
        },
        changezt(){
            this.zt = !this.zt
            this.search.zhmc = ''
            this.search.fhmc = ''
        },

    },
}
    
    
    
    
    
    

</script>


<style lang="scss" scoped>
::v-deep .v-list-item__action {
	display: none !important;
}
::v-deep .v-label{
    transform: none !important;
    margin-top: 3px;
    color:none !important;

}
::v-deep .v-label{
     position: static !important;
}
::v-deep .v-messages__message{
    text-align: left !important;
    font-size: 12px;
}
::v-deep .v-chip{
    background: none !important;
     opacity:1 !important;
}
::v-deep .v-chip__content{
    color:rgba(0, 0, 0, 0.87) !important;
    
}

</style>