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
                        label='开户行所在地:'
                        v-model="search.csdm"
                        :items="csmd"
                        dense
                        chips
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
                <v-col cols="12" sm="6" class="py-0">
                    <bit-input
                        v-model="search.yhmc"
                        label='总行名称'
                        @blur="searchFn"
                        auto-grow 
                    ></bit-input>
                </v-col>
                <v-col cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='开户行网点:'
                        v-model="bankId"
                        :items="bankArr"
                        dense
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
            bankArr:['光大银行'],
            bankId:'',
            search:{
                yhmc:"",
                csdm:'',
            },
            isshow:false,
            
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
                    yhmc:"",
                    csdm:'',
                }
                this.bankId = ''
            }
        },
        isshow:function(){
            if(this.isshow == false){
                this.$emit("cancel"); 
            }
        },
       
    },
    mounted(){
        let csdmArr = JSON.parse(localStorage.getItem('tempSelectList')).csdm;
        csdmArr.forEach(item=>{
            this.csmd.push(item.dicvalue)
        })
    },
    methods:{
        cancel(){
            this.isshow = false
        },
        searchFn(){
            if(this.search.csdm==''||this.search.yhmc==''){
                return false
            }
            try{
                this.$loading.show()
                //先临时使用 /pay/getLhhInfo 后面改成 /clfzjjg/getLhhInfo
                this.$http.post('/pay/getLhhInfo',{...this.search,hbdm:'111'}).then(res=>{
                    res.forEach(item=>{
                        this.bankArr.push(item.YHMC)
                    })
                    this.bankArr.push('光大银行')
                    this.bankArr.push('重庆农村商业江北支行')
                    this.bankArr.push('建行深圳分行营业部')
                     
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
                this.$emit("bankid",this.bankId); 
                this.isshow = false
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
::v-deep .v-select__selections{
    margin-left: 100px;
}
::v-deep .v-messages__message{
    text-align: left !important;
    font-size: 12px;
}
::v-deep .v-chip{
    background: none !important;
}
</style>