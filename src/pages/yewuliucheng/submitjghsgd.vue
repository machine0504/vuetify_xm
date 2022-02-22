<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input
                        v-if='showaccept'
                        auto-grow
                        label="请输入窗口指导意见"
                        v-model="yjnr"
                    ></bit-input>
                    <bit-input
                        auto-grow
                        :rules="validateRules.NOEmpty"
                        label="议定价格"
                        suffix="元"
                        v-model="cjjg"
                    ></bit-input>
                    <bit-date
                        auto-grow
                        label="会商日期"
                        v-model="htsxrq"
                        date 
                        :today="false"
                        ></bit-date>
                    <div class='jghs-div'>
                        上述价格已通过
                        <input ref='inputdivfirst' v-model="inputfirst"  class='input-one' type='text'>年第
                        <input ref='inputdivsecond' v-model="inputsecond" class='input-two' type='text'>
                        次重庆市商品住房上市项目行业自律会商会议,予与确认
                    </div>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu' rounded @click='zhidao' :disabled='showaccept'
					 >
						窗口指导
					</v-btn>
                    <v-btn style='margin-left:30px' @click='enter'      class='xieshang' rounded >
						协商调整价格
					</v-btn>
                    <v-btn style='margin-left:30px'      class='tijiaoanniu' rounded @click="tijiao('未')">
						不通过
					</v-btn>
					<v-btn style='margin-left:30px'      class='tijiaoanniu' rounded @click="tijiao('已')">
						通过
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
        qianzhangArray:{
            type:Array,
            default:()=>{
                return []
            }
        },
        
    },
    watch:{
        async dialog(nval){
            if(this.dialog==true){
                 this.showaccept = false
                let date  = new Date()
                let year = date.getFullYear()
                let ywlc = await  this.$http.get('/workflow/status/v2?ywbh='+this.ywbh)
				ywlc.ywrz.forEach(item=>{
                    if(item.hdmc == '窗口指导'){
                       this.showaccept = true
                    }
                })
                this.showdio = true
                setTimeout(()=>{
                    this.inputfirst = year
                    this.inputsecond =''
                    this.cjjg = ''
                },50)
                this.yjnr = ''
            }
            
           
        },
        showdio(){
            if(this.showdio == true){
                 
            }else{
                this.$emit("cancel");
            }
        },
        inputsecond(){
            if( this.inputsecond.length>=4){
                this.$refs.inputdivsecond.style.width =  (this.inputsecond.length+1) * 16 +'px'
               
            }else{
                this.$refs.inputdivsecond.style.width = 60 +'px'
            }
          
        },
        inputfirst(){
            if( this.inputfirst.length>=4){
                this.$refs.inputdivfirst.style.width =  (this.inputfirst.length+1) * 16 +'px'
               
            }else{
                this.$refs.inputdivfirst.style.width = 60 +'px'
            }
        }
    },
    
    data(){
        return {
           
            yjnr:'',
            
            
            validateRules: {
				...validateRules
			},
            showdio:false,
            ShowTiJiao:false,
            qianzhangobj:{},

            inputfirst:'',
            inputsecond:'',

            cjjg:'',

            data:null,
            htsxrq:null,

            showaccept:false
        }
    },
    methods:{
        enter(){
           
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: this.ywbh, ywxh: this.$route.query.ywxh })
        },
        async tijiao(str){
          
            //this.inputfirst = this.inputfirst.replace(/(^\s*)|(\s*$)/g, "")
            //this.inputsecond =  this.inputsecond.replace(/(^\s*)|(\s*$)/g, "")
            if(this.inputfirst==''||this.inputfirst==null||this.inputfirst==undefined||
               this.inputsecond==''||this.inputsecond==null||this.inputsecond==undefined
            ){
                this.$message.error('请将意见内容填写完整')
                return false
            }
            if(this.cjjg==''||this.cjjg==null||this.cjjg==undefined){
                this.$message.error('请将议定价格填写完整')
                return false
            }
            if(this.htsxrq==''||this.htsxrq==null||this.htsxrq==undefined){
                this.$message.error('请旋转会商日期')
                return false
            }

            if(this.showaccept){
                if(this.yjnr==''||this.yjnr==null||this.yjnr==undefined){
                    this.$message.error('请将窗口指导意见填写完成')
                    return false
                }
                let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
                await this.$http.post('/workflow/suspend',
                      {ywbh:this.ywbh,hdxh:this.$route.query.ywxh,yijian:this.yjnr,bitsNumber:grInfo.grxh,zdybzmc:'窗口指导结束'})
            }
            this.$loading.show()
            let data =  await this.$api.queryDetailData({ywbh:this.ywbh})
            data.jd_ql.syq[0].cjjg = this.cjjg
            data.jd_ql.syq[0].htsxrq = this.htsxrq
            this.$loading.show()
            await this.$api.saveData(data)
            this.$loading.show()
            let tyyjnr = '' 
            if(str == '已'){
               tyyjnr = `已通过-上述价格${str}通过${this.inputfirst}年第${this.inputsecond}次重庆市商品住房上市项目行业自律会商会议,予与确认`
            }else{
                tyyjnr = `未通过-上述价格${str}通过${this.inputfirst}年第${this.inputsecond}次重庆市商品住房上市项目行业自律会商会议,予与确认`
            }
            
            this.$api.submitData({hdxh:this.$route.query.ywxh,ywbh:this.ywbh,yijian:tyyjnr}).then(res=>{
                this.$message.success('审核成功')
                this.showdio = false
                this.$loading.show()
                this.$emit('newInfo')
            })
						
        },
        huitui(){
            //价格会商回退需要一次回退到申请步骤
                if(this.yjnr==''||this.yjnr==null||this.yjnr==undefined){
                     this.$message.error('回退意见不能为空')
                     return false
                }
                this.$loading.show()
                this.$http.post('/workflow/back',{hdxh:this.$route.query.ywxh,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                    this.$loading.show()
                    this.$http.post('/jgdzqz/ywht',{ywbh:this.ywbh}).then(res=>{
                        this.$loading.hide()
                        this.$emit('newInfo')
                        this.$message.success('回退成功')
                        this.showdio = false
                    })
                })
          
        },

        zhidao(){
            let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
            //参数分别是   业务编号   活动序号 意见内容  创建人序号  流程名称
            this.$http.post('/workflow/suspend',{ywbh:this.ywbh,hdxh:this.$route.query.ywxh,yijian:'',bitsNumber:grInfo.grxh,zdybzmc:'窗口指导'}).then(res=>{
                this.$loading.hide()
                this.$emit('newInfo')
                this.$message.success('窗口意见填写成功')
                this.showdio = false
            })
        },
        
    }
}
</script>

<style lang="scss" scoped>
.jghs-div{
    display: flex;
    align-items: center;
    font-size: 16px;
    color:#3e3e3e;
    margin-top:20px;
    input{
        outline: none;
        border-bottom: 1px solid #3e3e3e;
        margin-left: 10px;
        margin-right: 10px;
    }
    
}
.input-one{
    width: 60px;
}
.input-two{
    width: 60px;
    
}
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
.xieshang{
	background: #fb8c00 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
</style>