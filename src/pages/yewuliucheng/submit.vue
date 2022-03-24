<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="请输入意见内容"
                            v-model="yjnr"
                        ></bit-input>
                        <bit-select label="开工、竣工是否违约情况"  :noDefault='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue" v-model="kgjgwyqk"></bit-select>
                        <bit-input
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态片区最高价"
                            v-model="twyxtpqzgj"
                            suffix="元/㎡"
                        ></bit-input>
                        <bit-input
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态片区最高价的项目名称"
                            v-model="twyxtpqzgjxmmc"
                        ></bit-input>
                        <bit-date
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态片区最高价的定价时间"
                            v-model="twyxtpqzgjdjsj"
                            suffix="元"
                            date 
                            :today="false"
                        ></bit-date>
                        
                        <bit-select 
                        label="同物业形态是否为首次申报价格会商"  
                          :noDefault='true'
                          :items="$selectList.boolean"  
                          item-text="dickey" 
                           item-value="dicvalue" 
                           v-model="sjly"></bit-select>
                        <bit-input
                            v-if="(sjly+'')=='0'"
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态上期备案建面单价"
                            suffix="元/㎡"
                            v-model="sqbajmdj"
                        ></bit-input>
                        <bit-input
                            v-if="(sjly+'')=='0'"
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态上期网签建面单价"
                            suffix="元/㎡"
                            v-model="sqwqjmdj"
                        ></bit-input>
                          <bit-date
                            v-if="(sjly+'')=='0'"
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态上期定价时间"
                            v-model="sqdjsj"
                            date 
                            :today="false"
                        ></bit-date>
                         <bit-input
                            v-if="(sjly+'')=='0'"
                            auto-grow
                            :rules="validateRules.NOEmpty"
                            label="同物业形态已批预售面积"
                            v-model="ypysmj"
                            suffix="㎡"
                        ></bit-input>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu' rounded
					 @click="huitui">
						回退
					</v-btn>
					<v-btn style='margin-left:30px'  class='tijiaoanniu' rounded @click="tijiao">
						提交
					</v-btn>
			</v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>

import validateRules from '@/common/validate-rules'
export default {

    props:{
        dialog:{
			type:Boolean,
			default:()=>{
				return false
			}
		},
        ywbh:{
            type:String,
            default:()=>{
				return ''
			}
        },
    },
    watch:{
        async dialog(nval){
            if(this.dialog==true){
                this.yjnr = ''
                let yjnrobj = await this.$http.get('/workflow/status/v2?ywbh='+this.ywbh) 
			    let yjnrarr = yjnrobj.ywrz
                yjnrarr= yjnrarr.filter(item=>{
                    return item.hdmc == '一审'
                })
                if(yjnrarr.length>1){
                    this.yjnr = yjnrarr[1].yjnr
                }
                this.showdio = this.dialog
                
                this.twyxtpqzgj=''
                this.twyxtpqzgjdjsj=''
                this.twyxtpqzgjxmmc=""
                this.kgjgwyqk=''
                this.sqbajmdj=""
                this.sqwqjmdj =""
                this.sqdjsj =''
                this.ypysmj=''
                this.sjly=null
                  this.$forceUpdate();
                // await this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                //     this.$loading.hide()
                //     res.jd_f.zhlist.forEach(item=>{
                //         this.twyxtpqzgj = item.twyxtpqzgj 
                //         this.twyxtpqzgjdjsj =  item.twyxtpqzgjdjsj 
                //         this.twyxtpqzgjxmmc=  item.twyxtpqzgjxmmc 
                //         this.kgjgwyqk = item.kgjgwyqk 
                //     })
			    // })
            }
           
        },
        showdio(){
            if(this.showdio == true){
                 
            }else{
                 this.$emit("cancel");
            }
        },
    },
    data(){
        return {
           
            yjnr:'',
            twyxtpqzgj:'',
            twyxtpqzgjdjsj:'',
            twyxtpqzgjxmmc:"",
            kgjgwyqk:'',
            sqbajmdj:"",
            sqwqjmdj :"",
            sqdjsj :'',
            ypysmj:'',
            sjly:'',
            
            validateRules: {
				...validateRules
			},
            showdio:false,
            
        }
    },
    methods:{
        async tijiao(){
           
            if(!this.$refs.submit_form.validate()){
                this.$message.error('请填写完整内容')
                return false
            }
            let data = {
                hd:{}
            }
            this.$loading.show()
             await this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                data = res
			})
            data.hd.sjly = this.sjly
            data.jd_f.zhlist.forEach(item=>{
                item.twyxtpqzgj = this.twyxtpqzgj
                item.twyxtpqzgjdjsj = this.twyxtpqzgjdjsj
                item.twyxtpqzgjxmmc = this.twyxtpqzgjxmmc
                item.kgjgwyqk = this.kgjgwyqk
                item.sqbajmdj = this.sqbajmdj
                item.sqwqjmdj  = this.sqwqjmdj  
                item.sqdjsj  = this.sqdjsj 
                item.ypysmj = this.ypysmj
            })
            
            this.$api.saveData(data).then(async res => {
                this.$loading.show()
                this.$api.submitData({hdxh:21416,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                    this.$loading.hide()
                    this.$message.success('审核成功')
                    this.showdio = false
                    this.$emit('newInfo')
                })
            })
        },
        huitui(){
            if(this.yjnr!=''&&this.yjnr!=null){
                this.$loading.show()
                this.$http.post('/workflow/back',{hdxh:21416,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                    this.$loading.show()
                    this.$http.post('/jgdzqz/ywht',{ywbh:this.ywbh}).then(res=>{
                        this.$loading.hide()
                        this.$emit('newInfo')
                        this.$message.success('回退成功')
                        this.showdio = false
                    })
                })
            }else{
                this.$message.error('意见内容不能为空')
            }
        },
    }
}

</script>

<style lang="scss" scoped>
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
</style>