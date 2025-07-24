<template>
    <div>
        <v-dialog v-model="showdio" max-width="90%">
            <v-card>
            <v-card-text v-if='data&&data.zjjg&&data.zjjg.jdzhxx.yhzh&&data.zjjg.jdzhxx.yhzh' style='padding-top:20px'>
                <v-form ref="submit_form" >
                    <bit-input auto-grow label="请输入意见内容" v-model="yjnr"></bit-input>
                    <bit-input required auto-grow  label="出卖人银行账号"  v-model="jgxx.clfzjjgYhkhYdYhkh" :rules="validateRules.NOEmpty"></bit-input>
                    <div @click="showbankdialogFn('seller')">
                        <bit-input
                            auto-grow 
                            readonly
                            required
                            label="出卖人开户银行"  
                            v-model="jgxx.clfzjjgYhkhYdYhmc"
                        ></bit-input>
                    </div>
                    <bit-input required auto-grow  label="买受人银行账号"  v-model="jgxx.clfzjjgYhkhJdYhkh" :rules="validateRules.NOEmpty"></bit-input>
                    <div @click="showbankdialogFn('buy')">
                        <bit-input
                            auto-grow 
                            readonly
                            required
                            label="买受人开户银行"  
                            v-model="jgxx.clfzjjgYhkhJdYhmc"
                        ></bit-input>
                    </div>
                  
                        <div class='info-file'>
                            <div class='img-show' v-for="(item,index) in imgSrcArrpay" :key="'img'+index">
                                <img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
                                <img class='show-img-item' v-lazy="compressImg(item, 0)" :large="item.zjlj" :preview="item.fjwjxh" :preview-text="item.wjmc" :src='item.zjlj' />
                            </div>
                            <div class='input' >
                                <label for='jindu'></label>
                                <input  @change="uploadFile11($event)" type="file" id="jindu"
                                    accept="image/*" 
                                    />
                            </div>
                        </div>
                        <div  class='loudong-title'>转入方银行卡</div>
                        <div class='info-file'>
                            <div class='img-show' v-for="(item,index) in imgSrcArrmai" :key="'img'+index">
                                <img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
                                <img class='show-img-item' v-lazy="compressImg(item, 0)" :large="item.zjlj" :preview="item.fjwjxh" :preview-text="item.wjmc" :src='item.zjlj' />
                            </div>
                            <div class='input' >
                                <label for='filemai'></label>
                                <input  @change="uploadFilemai($event)" type="file" id="filemai"
                                    accept="image/*" 
                                    />
                            </div>
                        </div>
                        <div  class='loudong-title'>转出方银行卡</div>
                </v-form>
            </v-card-text>
            <v-card-actions>
					<v-spacer></v-spacer>
					<v-btn   class='huituianniu' rounded
					 @click="huitui">
						回退
					</v-btn>
					<v-btn style='margin-left:30px'    :disabled='!ShowTiJiao'   class='tijiaoanniu' rounded @click="tijiao(2)">
						提交
					</v-btn>
					
			</v-card-actions>
            </v-card>
        </v-dialog>
        <bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect> 
    </div>
</template>

<script>
import preview from "@/components/preview/vue-photo-preview.js";
import bankselect from '../cq_clf/components/bankselect.vue'
import Vue from "vue";
import "@/components/preview/skin.css";
var options = {
  fullscreenEl: false, //关闭全屏按钮
};
Vue.use(preview, options);
import validateRules from '@/common/validate-rules'

export default {
    components: {bankselect},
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
              
                this.showdio = true
            }
           
        },
        async showdio(){
            if(this.showdio == true){
                 if(this.ywbh!=''){
                    this.data =  await this.$api.queryDetailData({ywbh:this.ywbh})

                    this.jgxx.clfzjjgYhkhJdHm = this.data.hd.clfzjjgYhkhJdHm
                    this.jgxx.clfzjjgYhkhJdLianHangHao = this.data.hd.clfzjjgYhkhJdLianHangHao
                    this.jgxx.clfzjjgYhkhJdYhkh = this.data.hd.clfzjjgYhkhJdYhkh
                    this.jgxx.clfzjjgYhkhJdYhmc = this.data.hd.clfzjjgYhkhJdYhmc
                    this.jgxx.clfzjjgYhkhJdZjhm = this.data.hd.clfzjjgYhkhJdZjhm

                    this.jgxx.clfzjjgYhkhYdHm = this.data.hd.clfzjjgYhkhYdHm
                    this.jgxx.clfzjjgYhkhYdLianHangHao = this.data.hd.clfzjjgYhkhYdLianHangHao
                    this.jgxx.clfzjjgYhkhYdYhkh = this.data.hd.clfzjjgYhkhYdYhkh
                    this.jgxx.clfzjjgYhkhYdYhmc = this.data.hd.clfzjjgYhkhYdYhmc
                    this.jgxx.clfzjjgYhkhYdZjhm = this.data.hd.clfzjjgYhkhYdZjhm

                    let imgobj =  await this.$api.getZjList({ ywbh: this.ywbh })
                    imgobj.total.forEach(item=>{
                        if(item.wjmc=='转入方银行卡'){
                            this.imgSrcArrpay = item.uploadList
                            this.payxh =  item.wjxh
                            this.payzjmc = item.wjmc
                        }
                        if(item.wjmc=='转出方银行卡'){
                            this.imgSrcArrmai = item.uploadList
                            this.maixh =  item.wjxh
                            this.maizjmc = item.wjmc
                        }
                    })
                }
            }else{
                this.$emit("cancel");
            }
        },
    },
    data(){
        return {
           
            yjnr:'',
         
         
            
         
            
            validateRules: {
				...validateRules
			},
            imgSrcArrpay:[],
            payxh:'',
            payzjmc:'',

            imgSrcArrmai:[],
            maixh:'',
            maizjmc:'',

            showdio:false,

            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),

            ShowTiJiao:true,
      
            data:{},
            jgxx:{},
            showbankdialog:false,
            buyOrSeller:'',
            titleString:'',

        }
    },
    
    methods:{
        //接受开户银行的信息
		khyhFn(obj){
			console.log(this.buyOrSeller)
			if(this.buyOrSeller=='buy'){
                this.jgxx.clfzjjgYhkhJdYhmc = obj.yhmc
				this.jgxx.clfzjjgYhkhJdLianHangHao = obj.lhh
			}else if(this.buyOrSeller=='seller'){
                this.jgxx.clfzjjgYhkhYdYhmc = obj.yhmc
				this.jgxx.clfzjjgYhkhYdLianHangHao = obj.lhh
			}
		},
        showbankdialogFn(string){
			if(string=='buy'){
                this.showbankdialog=true
                this.buyOrSeller='buy'
                this.titleString = '买受人'
				
			}else if(string=='seller'){
                this.showbankdialog=true
                this.buyOrSeller='seller'
                this.titleString = '出卖人'
			}
		},
        compressImg(item, id) {
            if (item.zjlj && id == 0) {
                let a = item.zjlj;
                a = a.split(".jpg")[0];
                return a + "_slt.jpg";
            } else {
                return item.zjlj;
            }
        },
        //删除上传的照片
        deleteImg(e,item){
            e.stopPropagation();
            this.$http.get(`/file/delete?id=${item.wjxh}`).then((res) => {
                 this.refresh()
            });
        },

        //上传现场照片
        uploadFile11(e){
            let file = Array.from(e.target.files);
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
                    zjmc: that.payzjmc ,
                    zjxh: that.payxh
                    }).then(res=>{
                        that.$loading.show()
                        that.$api.getZjList({ ywbh: that.ywbh }).then((res) => {
                            that.$loading.hide()
                            res.total.forEach(item=>{
                                if(item.wjmc=='转入方银行卡'){
                                    that.imgSrcArrpay = []
                                    that.imgSrcArrpay = item.uploadList
                                }
                            })
                            that.$previewRefresh();
                            that.$forceUpdate();
                        });
                    })
                }
            })
        },
        uploadFilemai(e){
            console.log(e)
            let file = Array.from(e.target.files);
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
                    zjmc: that.maizjmc ,
                    zjxh: that.maixh
                    }).then(res=>{
                        that.$loading.show()
                        that.$api.getZjList({ ywbh: that.ywbh }).then((res) => {
                            that.$loading.hide()
                            res.total.forEach(item=>{
                                if(item.wjmc=='转出方银行卡'){
                                    that.imgSrcArrmai  = []
                                    that.imgSrcArrmai  = item.uploadList
                                }
                            })
                            that.$previewRefresh();
                            that.$forceUpdate();
                        });
                    })
                }
            })
        },
        async tijiao(){
            if(this.yjnr==''){
                this.$message.error('请填写审核意见')
                return false
            }
            this.$loading.show()
            await this.$http.post('/clfzjjg/updateYhkxx',{ywbh:this.ywbh,ywxx_hd:this.jgxx})
            await this.$api.queryhtpage({ywbh:this.ywbh})
            this.$loading.show()
            this.$api.submitData({hdxh:18656,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
                this.$loading.hide()
                this.$message.success('审核成功')
                this.showdio = false
                this.$emit('newInfo')
            })
            
        },
        huitui(){
            if(this.yjnr!=''&&this.yjnr!=null){
                    this.$http.post('/workflow/back',{hdxh:21517,ywbh:this.ywbh,yijian:this.yjnr}).then(res=>{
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

        //文件上传获取接口
        getfile(){

        },
    }
}
</script>

<style lang="scss" scoped>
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
    margin-left: 30px;
    font-size: 18px;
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
</style>