<template>
<div>
    <v-dialog v-model="isshow" max-width="800px">
        <v-card>
            
        <div class="bit-title">
            <bit-title title="选择开户银行"></bit-title>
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
                        @blur="search"
                        no-data-text='搜索不到相关数据'
                    ></v-autocomplete>
                </v-col>
                <v-col cols="12" sm="6" class="py-0">
                    <bit-input
                        v-model="search.yhmc"
                        label='总行名称'
                        @blur="search"
                    ></bit-input>
                </v-col>
                <v-col cols="12" sm="6" class="py-0">
                    <v-autocomplete
                        class='select_auto'
                        label='所属分行:'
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
                <v-btn x-large color="primary" @click="sureSelect">确认</v-btn>
            </v-col>
        </v-card-actions>
        </v-card>
    </v-dialog>
</div>
</template>

<script>
export default {
    name:'bank_dialog',
    data(){
        return {
            csdm:[],
            bankArr:[],
            bankId:'',
            search:{
                csdm:"",
                yhmc:'',
            },
            isShow:false,
        }
    },
    props:{
        dialog:{
			type:Boolean,
			default:()=>{
				return false
			}
		},
    },
    watch:{
        async dialog(nval){
            if(this.dialog==true){
                this.isShow = this.dialog
            }
           
        },
        isShow(){
            if(this.isShow == false){
                this.$emit("cancel"); 
            }
                 
            
        },
    },
        
    
    mounted(){
        let csdmArr = JSON.parse(localStorage.getItem('tempSelectList')).csdm;
        csdmarr.forEach(item=>{
            this.csmd.push(item.dicvalue)
        })
    },
    methods:{
        cancel(){
            this.isShow = false
        },
        sureSelect(){
            
        },
        search(){
            if(this.search.szd==''||this.search.zhmc==''){
                return false
            }
            this.$http.post('/clfzjjg/getLhhInfo',{...this.search}).then(res=>{
                this.bankArr = bankArr
            })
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
</style>