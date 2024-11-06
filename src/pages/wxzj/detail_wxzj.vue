<template>
    <div class="page" v-if="!isLoad">
        <v-form ref="submitform" lazy-validation>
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
                                <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'收款单位全称'"  
                                        v-model="infoData.hd.wxzjdwqch"
                                        :rules="formRules.NOEmpty"
                                        required
                                        :disabled="!canEditFn()"
                                    ></bit-input>
                                </v-col>

                                <v-col v-if="ywdy.hddy.sjywmc == '维修资金收款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'维修资金收款原因'"  
                                        v-model="infoData.hd.wxzjyy"
                                        :disabled="!canEditFn()"
                                    ></bit-input>
                                </v-col>
                                <v-col v-if="ywdy.hddy.sjywmc == '维修资金付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'维修资金付款原因'"  
                                        v-model="infoData.hd.wxzjyy"
                                        :disabled="!canEditFn()"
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
                                        :disabled="!canEditFn()"
                                        auto-grow 
                                        uppercase
                                        @input="watchSrje($event)"
                                        :label="'本期拨付金额'"  
                                        v-model="AddMoney"
                                    ></bit-input>
                                </v-col>
                                <v-col v-if="ywdy.hddy.sjywmc == '维修资金收款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                       @input="watchSrje($event)"
                                        auto-grow 
                                        uppercase
                                        :label="'本期收入总金额'"  
                                        v-model="AddMoney"
                                        :disabled="!canEditFn()"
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
                            编辑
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
                      v-model="editedItem.xgje"
                    ></v-text-field>
                    <v-text-field
                      v-if="ywdy.hddy.sjywmc == '维修资金收款'"
                      label="本期使用"
                      v-model="editedItem.xgje"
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
                @click="btnClick(index)"
                dark :color="btn.color ? btn.color : '#FF9652'">
                    {{ btn.str }}
                </v-btn>
            </div>
        </div>
        </v-form>
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
import Decimal from 'decimal.js';
import { formRules } from '@/common/validate-rules.js';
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
            formRules,
            editedIndex:0,
            dialog:false,
           
           
            btnType:{},
            isLoad:true,
            ywbh:'',
            ywxh:'',
            ywdy:{},
            AddMoney:0,
            infoData:{},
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
                { text: '建筑面积',value: 'jzmj' },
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
                    { text: '建筑面积',value: 'jzmj' },
                    { text: '户维修资金账号',value: 'wxzjzh' },
                    { text: '编辑', value: 'actions', sortable: false },
                ]
            }
        },
        getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        editItem (item) {
            if(this.ywdy.hddy.hdwzh === '首活动' && this.infoData.hd.hdwzh === '首活动'){
                this.editedItem = item
                this.editedItem.xgje = 0
                this.dialog =true
            }
        },
       
        init(){
            this.isLoad = true
            this.AddMoney = 0
            this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
                this.infoData = res
                this.infoData.yd_f.zhlist.forEach(zh=>{
                    zh.hlist.forEach(h=>{
                        if(this.ywdy.hddy.sjywmc == '维修资金收款'){
                            if(h.wxzjsk!=''&&h.wxzjsk!=undefined&&h.wxzjsk!=null){
                                try {
                                    this.AddMoney =  +    new Decimal(parseFloat(this.AddMoney)).add(parseFloat(h.wxzjsk)).toNumber()
                                } catch (error) {
                                    this.AddMoney = ''
                                }
                                
                            }
                        }
                        if(this.ywdy.hddy.sjywmc == '维修资金付款'){
                            if(h.wxzjfk!=''&&h.wxzjfk!=undefined&&h.wxzjfk!=null){
                                try {
                                    this.AddMoney =    new Decimal(parseFloat(this.AddMoney)).add(parseFloat(h.wxzjfk)).toNumber()
                                   
                                } catch (error) {
                                    this.AddMoney = ''
                                }
                                
                            }
                        }
                        
                        
                    })
                })
                
                this.btnTypeFn()
            })
        },
        close(){  
            this.editedItem.xgje = 0
            this.dialog = false
        },
        save () {
            this.AddMoney = 0
            if(this.ywdy.hddy.sjywmc == '维修资金收款'){
                this.editedItem.wxzjsk = this.editedItem.xgje
            }
            if(this.ywdy.hddy.sjywmc == '维修资金付款'){
                this.editedItem.wxzjfk = this.editedItem.xgje
            }
            this.infoData.yd_f.zhlist.forEach(zh=>{
                zh.hlist.forEach(h=>{
                    if(this.ywdy.hddy.sjywmc == '维修资金收款'){
                        if(h.wxzjsk!=''&&h.wxzjsk!=undefined&&h.wxzjsk!=null){
                            try {
                                this.AddMoney =  +    new Decimal(parseFloat(this.AddMoney)).add(parseFloat(h.wxzjsk)).toNumber()
                               
                            } catch (error) {
                                this.AddMoney = ''
                            }
                        }
                    }
                    if(this.ywdy.hddy.sjywmc == '维修资金付款'){
                        if(h.wxzjfk!=''&&h.wxzjfk!=undefined&&h.wxzjfk!=null){
                            try {
                                this.AddMoney =  +    new Decimal(parseFloat(this.AddMoney)).add(parseFloat(h.wxzjfk)).toNumber()
                            } catch (error) {
                                this.AddMoney = ''
                            }
                            
                        }
                    }
                })
            })
            this.dialog = false
        },
        btnTypeFn(){
            if(this.ywdy.hddy.hdwzh === '首活动' && this.infoData.hd.hdwzh === '首活动'){
                this.btnType = {backFn:'否',btns:[
                    {str: `保存`,color: '#1976d2',fn: async () =>{
                        this.$loading.show()
                        await this.$api.saveData(this.infoData)
                        this.init()

                    }},
                    {str: `提交管理部门`,color: '#1976d2',fn: async () =>{
                        if(!this.$refs.submitform.validate()){
                            this.$message.error('请将信息填写完整或正确')
                            return false
                        }
                        this.$loading.show()
                        await this.$api.saveData(this.infoData)
                        this.$loading.show()
                        await this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.ywxh})
                        this.$message.success('提交业务成功')
                        this.$router.replace({path:"/index",query:{ywbh:this.ywbh}})
                    }}
                ]}
            }
            this.$loading.hide()
            this.isLoad = false
        },
        btnClick(index){
            this.btnType.btns[index].fn();
        },
        watchSrje(){
            let zmj = 0
            let dj = 0
            try {
                this.infoData.yd_f.zhlist.forEach(zh => {
                    zh.hlist.forEach(h=>{
                        zmj = zmj + h.jzmj
                    })
                });
                dj =  new Decimal(this.AddMoney).div(new Decimal(zmj)).toNumber()
                dj =  parseFloat(dj.toFixed(2))
            } catch (error) {
                dj = 0
            }
           

            this.infoData.yd_f.zhlist.forEach(zh => {
                zh.hlist.forEach(h=>{
                    if(this.ywdy.hddy.sjywmc == '维修资金付款'){
                        h.wxzjfk = new Decimal(h.jzmj).mul(new Decimal(dj)).toNumber()
                        h.wxzjfk = parseFloat(h.wxzjfk.toFixed(2))
                    }
                    if(this.ywdy.hddy.sjywmc == '维修资金收款'){
                        h.wxzjsk = new Decimal(h.jzmj).mul(new Decimal(dj)).toNumber()
                        h.wxzjsk = parseFloat(h.wxzjsk.toFixed(2))
                    }
                })
            });
           
        },
        //是否可编辑
		canEditFn() {
			if (this.ywdy.hddy.hdwzh === '首活动' && this.infoData.hd.hdwzh === '首活动') {
				return true;
			} else {
				return false;
			}
		},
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