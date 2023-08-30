<template>
    <div class="page">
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
                    <span>维修资金付款信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="zijin" key="zijin">
                    <v-card  outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'是否成立业委会'"  
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'收款单位全称'"  
                                        v-model="dw"
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'本期使用原因'"  
                                        v-model="yy"
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'小区维修资金账户'"  
                                        v-model="zh"
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'上期结余维修资金'"  
                                        v-model="jy"
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'本次拨付金额'"  
                                        v-model="bf"
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'本期结余金额'"  
                                        v-model="bqjy"
                                    ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <v-card style="margin-top: 10px;" outlined>
                        <v-data-table
                            :headers="headers"
                            :items="desserts"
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
                      v-model="editedItem.protein"
                      disabled
                      label="户号"
                    ></v-text-field>
                    <v-text-field
                      label="本期使用"
                      v-model="editedItem.cc"
                      
                    ></v-text-field>
                    <v-text-field
                      label="本期使用结余"
                      v-model="editedItem.bb"
                      disabled
                    ></v-text-field>
              </v-container>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="blue darken-1" text @click="close">Cancel</v-btn>
              <v-btn color="blue darken-1" text @click="save">Save</v-btn>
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
            headers: [
                { text: '幢号', value: 'calories' },
                { text: '单元', value: 'fat' },
                { text: '所在层', value: 'carbs' },
                { text: '房号', value: 'protein' },
                { text: '房屋性质', value: 'xz' },
                { text: '房屋用途', value: 'yt' },
                { text: '上期结余资金',value: 'aaa' },
                { text: '本期使用' ,value: 'cc' },
                { text: '本期结余',value: 'bb' },
                { text: '建筑面积',value: 'mj' },
                { text: '户维修资金户账',value: 'zh' },
                { text: '编辑', value: 'actions', sortable: false },
            ],
            desserts:[
                {calories:'3幢',mj:'100',fat:'1',carbs:'1',protein:'101',aaa:'100',cc:'22',bb:'78',zh:'111',xz:'商品房',yt:'住宅'},
                {calories:'3幢',fat:'1',carbs:'1',protein:'102',aaa:'100',cc:'44',bb:'56',mj:'200',zh:'222',xz:'保障房',yt:'住宅'}
            ],
            editedItem:{
                name:101,
                sy:22,
                jy:78,
            },
            editedIndex:0,
            dialog:false,
           
            jy:200,
            yy:'测试原因',
            bf:44,
            bqjy:156,
            dw:'测试单位',
            zh:'11223344556677',
            btnType:{}

        }
    },
    mounted(){
        this.btnTypeFn()
    },
    methods:{
        editItem (item) {
            this.editedIndex = this.desserts.indexOf(item)
            this.editedItem = Object.assign({}, item)
            this.dialog = true
        },
        close(){  
            this.dialog = false
        },
        save () {
            if (this.editedIndex > -1) {
                Object.assign(this.desserts[this.editedIndex], this.editedItem)
            } else {
                this.desserts.push(this.editedItem)
            }
            this.close()
        },
        btnTypeFn(){
            this.btnType = {backFn:'否',btns:[
                {str: `保存`,color: '#1976d2',fn: async () =>{}},
                {str: `提交管理部门`,color: '#1976d2',fn: async () =>{}}
            ]}
        }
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