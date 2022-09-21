<template>
<div>
    <v-dialog v-model="isshow" max-width="800px">
        <v-card>
        <div class="bit-title">
            <bit-title :title="'请选择'+title+'开卡银行'"></bit-title>
        </div>
        <v-card-text class="pb-0">
            <v-row>
                <v-col cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='总行名称'
                        v-model="search.zhmc"
                        :items="zhmc" 
                        dense
                        chips
                        :value ='zhmctext'
                        @change="searchFn"
                        :readonly="search.zhmc!=''&&search.zhmc!=null&&search.zhmc!=undefined"
                        clearable
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
                <v-col cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='开户行所在地:'
                        v-model="search.csmc"
                        :items="csmd"
                        dense
                        chips
                        :readonly="search.csmc!=''&&search.csmc!=null&&search.csmc!=undefined"
                        @change="searchFn"
                        clearable
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
                <v-col cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='开户行网点:'
                        v-model="bankId"
                        :items="bankArr"
                        dense
                        :readonly="bankId!=''&&bankId!=null&&bankId!=undefined"
                        clearable
                        chips
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
            </v-row>
        </v-card-text>
        <v-card-actions>
            <v-col class="pt-0 d-flex justify-space-around" cols="12">
                <v-btn x-large color="primary" @click="cancel">关闭</v-btn>
                <v-btn x-large color="primary" @click="SearchEmit">确认</v-btn>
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
        cancel(){
            this.isshow = false
        },
        searchFn(){
            this.bankArr = []
            if(this.search.csmc==''||this.search.csmc==undefined||this.search.zhmc==''||this.search.zhmc==undefined){
                return false
            }
            try{
                this.zhmcArr.forEach(item=>{
                    if(item.dickey==this.search.zhmc){
                        this.search.hbdm = item.dicvalue
                    }
                })
                this.search.zhmc
                this.$loading.show()
                //先临时使用 /pay/getLhhInfo 后面改成 /clfzjjg/getLhhInfo
                this.$http.post('/pay/getLhhInfo',{...this.search}).then(res=>{
                    this.bankArrObj = res
                    res.forEach(item=>{
                        this.bankArr.push(item.yhmc)
                    })
                    this.bankArr.push('必特思维银行')
                    
                })
            }catch(e){
                this.bankArr.push('测试银行')
            }
            
            
        },
        SearchEmit(){
            if(this.bankId==''||this.bankId==null||this.bankId==undefined){
                this.$message.error('')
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