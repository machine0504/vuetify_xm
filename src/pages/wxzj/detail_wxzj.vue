<template>
    <div class="page" v-if="!isLoad">
        <div  class="page-content-two"  >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
                :next-icon="undefined"
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>业务</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <v-card  outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'业务名称'"  
                                        v-model="ywmc"
                                      
                                        disabled
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'业务编号'"  
                                        v-model="ywbh"
                                        disabled
                                    ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#zijin" key="zijin">
                    <span  v-if="ywdy.hddy.sjywmc == '维修资金付款'">维修资金付款信息</span>
                    <span  v-if="ywdy.hddy.sjywmc == '维修资金收款'">维修资金收款信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="zijin" key="zijin">
                    <v-card  outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'收款单位全称'"  
                                      
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'本期使用原因'"  
                                      
                                    ></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'小区维修资金账户'"  
                                      
                                    ></bit-input>
                                </v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'上期结余维修资金'"  
                                      
                                    ></bit-input>
                                </v-col> -->
                                <v-col v-if="ywdy.hddy.sjywmc == '维修资金付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                       
                                        auto-grow 
                                        uppercase
                                        :label="'本期拨付金额'"  
                                        v-model="AddMoney"
                                    ></bit-input>
                                </v-col>
                                <v-col v-if="ywdy.hddy.sjywmc == '维修资金收款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                       @input="watchSrje($event, indext)"
                                        auto-grow 
                                        uppercase
                                        :label="'本期收入总金额'"  
                                        v-model="AddMoney"
                                    ></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'本期结余金额'"  
                                      
                                    ></bit-input>
                                </v-col> -->
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <v-card style="margin-top: 10px;" outlined>
                        <v-data-table
                            :headers="headers"
                            :items="infoData.yd_f.zhlist[0].hlist"
                            sort-by="calories"
                            class="elevation-1"
                            hide-default-footer
                        >
                        <template v-slot:item.actions="{ item }">
                            <v-icon
                                small
                                class="mr-2"
                                @click="editItem(item)"
                            >
                                mdi-pencil
                            </v-icon>
                        </template>
                        </v-data-table>
                    </v-card>
                </v-tab-item>

                <v-tab href="#fujina" key="fujina">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="fujina" key="fujina">
                </v-tab-item>
            </v-tabs>
       
        </div>
        <v-dialog
          v-model="dialog"
          max-width="500px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              color="primary"
              dark
              class="mb-2"
              v-bind="attrs"
              v-on="on"
            >
              New Item
            </v-btn>
          </template>
          <v-card>
            <v-card-title>
              <span class="text-h5">维修资金使用</span>
            </v-card-title>
            <v-card-text>
              <v-container>
                    <v-text-field
                      v-model="editedItem.fh"
                      disabled
                      label="户号"
                    ></v-text-field>
                    <v-text-field
                      v-if="ywdy.hddy.sjywmc == '维修资金付款'"
                      label="本期使用"
                      v-model="editedItem.wxzjfk"
                    ></v-text-field>
                    <v-text-field
                      v-if="ywdy.hddy.sjywmc == '维修资金收款'"
                      label="本期使用"
                      v-model="editedItem.wxzjsk"
                    ></v-text-field>
              </v-container>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="blue darken-1" text @click="close">取消</v-btn>
              <v-btn color="blue darken-1" text @click="save">保存</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <div class="wxzj-button">
            <div class='btn-box' >
                <v-btn v-for="(btn, index) in btnType.btns"  
                :key="'index_btn'+index"
                class="bit-button mx-2" 
                x-large min-width="90" 
                dark :color="btn.color ? btn.color : '#FF9652'">
                    {{ btn.str }}
                </v-btn>
            </div>
        </div>
        
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
export default {
    comments:{btn},
    name:'detail_wxzj',
    data(){
        return{
            ywmc:'维修资金付款',
            tab:null,
            ywbh:'2023082800001',
            headers: [],
            editedItem:{
                
            },
            editedIndex:0,
            dialog:false,
           
           
            btnType:{},
            isLoad:true,
            ywbh:'',
            ywxh:'',
            ywdy:{},
            AddMoney:0,
        }
    },
    async mounted(){
        
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        
        this.$loading.show()
        this.ywdy = await this.getYwdy()
        this.initHeader()
        this.init()
    },
    methods:{
        initHeader(){
            this.headers = [
                { text: '幢号', value: 'calories' },
                { text: '单元', value: 'dy' },
                { text: '所在层', value: 'mylc' },
                { text: '房号', value: 'fh' },
                { text: '房屋性质', value: 'fwxz' },
                { text: '房屋用途', value: 'ghyt' },
                { text: '剩余维修资金金额',value: 'wxzjye' },
                { text: '本期使用金额' ,value: 'wxzjfk' },
                { text: '建筑面积',value: 'tnjzmj' },
                { text: '户维修资金账号',value: 'wxzjzh' },
                { text: '编辑', value: 'actions', sortable: false },
            ]
            if(this.ywdy.hddy.sjywmc == '维修资金收款'){
                this.headers = [
                    { text: '幢号', value: 'calories' },
                    { text: '单元', value: 'dy' },
                    { text: '所在层', value: 'mylc' },
                    { text: '房号', value: 'fh' },
                    { text: '房屋性质', value: 'fwxz' },
                    { text: '房屋用途', value: 'ghyt' },
                    { text: '剩余维修资金金额',value: 'wxzjye' },
                    { text: '本期收入金额' ,value: 'wxzjsk' },
                    { text: '建筑面积',value: 'tnjzmj' },
                    { text: '户维修资金账号',value: 'wxzjzh' },
                    { text: '编辑', value: 'actions', sortable: false },
                ]
            }
        },
        getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        editItem (item) {
           this.editedItem = item
           this.dialog =true
        },
        close(){  
            this.editedItem.wxzjsk = 0
            this.editedItem.wxzjfk = 0
            this.dialog = false
        },
        init(){
            this.isLoad = true
            this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
                this.infoData = res
                this.btnTypeFn()
            })
        },
        save () {
            this.dialog = false
        },
        btnTypeFn(){
            this.btnType = {backFn:'否',btns:[
                {str: `保存`,color: '#1976d2',fn: async () =>{}},
                {str: `提交管理部门`,color: '#1976d2',fn: async () =>{}}
            ]}
            this.$loading.hide()
            this.isLoad = false
        },
        watchSrje(){}
    }
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height: 100%;
    overflow: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: 100%;
    overflow-y: scroll;
    overflow-x: hidden;
    padding-bottom: 100px;
}
.wxzj-button{
    height: 60px;
    position: absolute;
    bottom: 60px;
    left: 0px;
    width: 100%;
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}
</style>