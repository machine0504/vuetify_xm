<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-select label="是否通过价格会商"  
                    :noDefault='true' :items="huishangitem" item-text="key" item-value="value" v-model="huishang">
                    </bit-select>
                    <bit-date
                        auto-grow
                        label="会商日期"
                        v-model="htsxrq"
                        date 
                        :today="false"
                        ></bit-date>
                    <bit-input
                        v-if="huishang=='未通过'"
                        auto-grow
                        :rules="validateRules.NOEmpty"
                        label="议定价格"
                        suffix="元"
                        v-model="cjjg"
                    ></bit-input>
                    <bit-input
                        v-if='!showaccept'
                        auto-grow
                        label="请输入窗口指导意见"
                        v-model="yjnr"
                    ></bit-input>
                    
                    
                    
                    <div class='jghs-div'>
                        上述价格{{huishang}}
                        <input ref='inputdivfirst' v-model="inputfirst"  class='input-one' type='text'>年第
                        <input ref='inputdivsecond' v-model="inputsecond" class='input-two' type='text'>
                        次重庆市商品住房上市项目行业自律会商会议,予与确认
                    </div>
                    <div v-if='showimgbox' class='info-file'>
                            <div class='img-show' v-for="(item,index) in imgSrcArr" :key="'img'+index">
                                <img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
                                <img class='show-img-item'  :src='item.zjlj' />
                            </div>
                            <div class='input' >
                                <label for='jiage'></label>
                                <input  @change="uploadFile($event)" type="file" id="jiage"/>
                            </div>
                           
                    </div>
                    <div v-if='showimgbox' class='loudong-title'>价格自律会商申请表</div>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu' rounded @click='zhidao' :disabled='showaccept'
                    
					 >
						窗口指导
					</v-btn>
                    <v-btn style='margin-left:30px' @click='enter'  disabled      class='xieshang' rounded >
						协商调整价格
					</v-btn>
                    <v-btn style='margin-left:30px' :disabled="!(huishang=='未通过')"    class='tijiaoanniu' rounded @click="tijiao('未')">
						不通过
					</v-btn>
					<v-btn style='margin-left:30px' :disabled="!(huishang=='已通过')"      class='tijiaoanniu' rounded @click="tijiao('已')">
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
                this.showimgbox = false
                this.imgSrcArr = []
                this.shenqingxh = ''
                this.huishang = ''

                let date  = new Date()
                let year = date.getFullYear()
               
                let imgobj =  await this.$api.getZjList({ ywbh: this.ywbh })
                imgobj.total.forEach(item=>{
                    if(item.wjmc=='价格自律会商申请表'){
                        this.imgSrcArr = item.uploadList
                        this.shenqingxh =  item.wjxh
                    }
                })
                this.$forceUpdate();

                this.showimgbox = await this.$http.get('/validate/need?ywbh='+this.ywbh)
                this.showimgbox = this.showimgbox.data
               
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

            showaccept:false,

            imgSrcArr:[],
            shenqingxh:"",

            showimgbox:false,

            huishangitem:[{key:"已通过",value:"已通过"},{key:"未通过",value:"未通过"}],

            huishang:''
        }
    },
    methods:{
        enter(){
            this.$loading.show()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: this.ywbh, ywxh: this.$route.query.ywxh, change:true})
        },
        async tijiao(str){
          
            //this.inputfirst = this.inputfirst.replace(/(^\s*)|(\s*$)/g, "")
            //this.inputsecond =  this.inputsecond.replace(/(^\s*)|(\s*$)/g, "")
            if(this.huishang=='未通过'&&(this.cjjg==''||this.cjjg==null||this.cjjg==undefined)){
                this.$message.error('请将议定价格填写完整')
                return false
            }
            if(this.inputfirst==''||this.inputfirst==null||this.inputfirst==undefined||
               this.inputsecond==''||this.inputsecond==null||this.inputsecond==undefined
            ){
                this.$message.error('请将意见内容填写完整')
                return false
            }
            
            if(this.htsxrq==''||this.htsxrq==null||this.htsxrq==undefined){
                this.$message.error('请旋转会商日期')
                return false
            }
            
            if(this.showimgbox){
                if(this.imgSrcArr.length<=0){
                    this.$message.error('请上传价格自律会商申请表附件')
                    return false
                }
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
                this.$http.get('/validate/delete/redis/temp?ywbh='+this.ywbh)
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
            
            if(this.yjnr==''||this.yjnr==null||this.yjnr==undefined){
                this.$message.error('请将窗口指导意见填写完成')
                return false
            }
            
            let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
            //参数分别是   业务编号   活动序号 意见内容  创建人序号  流程名称
            this.$http.post('/workflow/suspend',{ywbh:this.ywbh,hdxh:this.$route.query.ywxh,yijian:this.yjnr,bitsNumber:grInfo.grxh,zdybzmc:'窗口指导'}).then(res=>{
                this.$loading.hide()
                this.$emit('newInfo')
                this.$message.success('业务已进入窗口指导流程')
                this.showdio = false
            })
        },

        //删除上传的照片
        deleteImg(e,item){
            e.stopPropagation();
            this.$http.get(`/file/delete?id=${item.wjxh}`).then(async( res) => {
                  let imgobj =  await this.$api.getZjList({ ywbh: this.ywbh })
                imgobj.total.forEach(item=>{
                    if(item.wjmc=='价格自律会商申请表'){
                        this.imgSrcArr = item.uploadList
                        this.shenqingxh =  item.wjxh
                    }
                })
            });
        },

        uploadFile(e){
            let file = e.target.files;
            file.forEach(file=>{
                let reader = new FileReader();
                reader.readAsDataURL(file);
                const that = this;
                reader.onload =  function (){
                    let valueUrl = this.result;
                    that.$http
                    .post("/file/upload", {
                    imgdata:valueUrl.split('base64,')[1],
                    sjly: "现场拍摄",
                    ywbh: that.ywbh,
                    zjmc: "价格自律会商申请表",
                    zjxh: that.shenqingxh
                    }).then(res=>{
                        that.$loading.show()
                        that.$api.getZjList({ ywbh: that.ywbh }).then((res) => {
                            that.$loading.hide()
                            res.total.forEach(item=>{
                                if(item.wjmc=='价格自律会商申请表'){
                                    that.imgSrcArr = []
                                    that.imgSrcArr = item.uploadList
                                }
                            })
                            that.$previewRefresh();
                            that.$forceUpdate();
                        });
                    })
                }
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

 .info-file{
                padding: 12px;
                min-height: 126px;
                box-sizing: border-box;
                position: relative;
                display: flex;
                flex-wrap: wrap;
                .img-show{
                    width: 102px;
                    height: 102px;
                    margin-right: 10px;
                    margin-top: 10px;
                    position: relative;
                    .show-img-item{
                        width: 100%;
                        height: 100%;
                    }
                  
                }
                .input{
            
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    background: url('../../assets/add.png');
                    background-size:100% 100% ;
                    border: 1px dashed #8a8a8a;
                    box-sizing: border-box;
                    border-radius: 10px;
                     margin-top: 10px;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                        cursor: pointer;
                    }
                }
              
            }
.delete-img{
    position: absolute;
    top:0px;
    right: 0px;
    width: 30px;
    height: 30px;
    cursor: pointer;
}
.loudong-title{
    margin-left: 10px;
    font-size: 18px;
}


</style>