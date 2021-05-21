<template>
    <div class='content-body'>
        <div class='tabbar-box'>
            <div class='content'>
                <div class='logo'></div>
                <div class='title-box'>
                    <div class='titel-box-one'>线上苏小登,盐城诚E登</div>
                    <div class='titel-box-two'>盐城市不动产登记、交易、纳税一体化平台</div>
                </div>
            </div>
        </div>
        <div class='content-box'>
            <div class='right-hover'>
                <div class='weixin'>
                    <div class="icon"><v-icon style='font-size:50px;color:#1d87d1' >mdi-account-group</v-icon></div>
                    <div class='text'>微信公众号</div>
                </div>
                 <div class='weixin'>
                     <div class="icon"><v-icon style='font-size:50px;color:#1d87d1' >mdi-account-question</v-icon></div>
                    <div class='text'>智能客服</div>
                 </div>
                  <div class='weixin'>
                      <div class="icon"><v-icon style='font-size:50px;color:#1d87d1' >mdi-phone-in-talk-outline</v-icon></div>
                    <div class='text'>市民热线</div>
                  </div>
                  <div style='text-align:center'><v-icon style='font-size:30px;color:#999' >mdi-chevron-up</v-icon></div>
            </div>
            <div class='content'>
                <div class='swiper-box'>
                    <v-carousel   height='400'  hide-delimiter-background cycle>
                        <v-carousel-item
                         v-for="color in imgs"
                        :key="color"
                        >
                        <img :src='color' style="width:100%;height:100%">
                     </v-carousel-item>
                    </v-carousel>

                </div>
                <div class='login-box'>
                    <div class='form-box'>
                        <div class='form-item-box'>
                            <div class='form-item-children-box active'>个人登录</div>
                        </div>
                        <div class='form-item-box-two'>
                            <input type="text" v-model='phone'  placeholder='请输入手机号码' />
                        </div>
                        <div class='form-item-box-two'>
                            <div class='input'>
                                <input type="text" v-model='text'  placeholder='请输入验证码' />
                            </div>
                            <div class='button' @click='testphone' v-if="noteCodeText== '重新获取' || this.noteCodeText == '点击获取'">
                             {{noteCodeText}}
                            </div>
                            <div class='button noclick' v-else> {{noteCodeText}}</div>
                        </div>
                        <div class='form-item-box-three'>
                            <div class='font-left' @click="goPage">用户注册</div>
                            <div class='font-right' @click='forgetPassworld'>密码找回</div>
                        </div>
                        <div class='form-item-box-four' @click='login'>登录</div>
                    </div>
                </div>
            </div>
        </div>
        <div class='info-box'>
            <div class='content'>
                <div class='ul-left ul-left-one'>
                    <div class='ul-li'>
                        <span style='float:left'><v-icon class='test' largecolor="blue darken-2">mdi-calendar-text-outline</v-icon>政策法规</span>
                         <span class='more' style='float:right'>更多<v-icon class='icon-two' >mdi-chevron-double-right</v-icon></span>
                    </div>
                    <div class='ul-li ui-li-item'>
                        <span style='float:left'>政策法规</span>
                         <span style='float:right;color:#999'>2021-05-11</span>
                    </div>
                </div>
                 <div class='ul-left'>
                     <div class='ul-li'>
                        <span style='float:left'><v-icon class='test' largecolor="blue darken-2">mdi-calendar-text-outline</v-icon>政策法规</span>
                         <span class='more' style='float:right'>通知公告<v-icon class='icon-two' >mdi-chevron-double-right</v-icon></span>
                    </div>
                     <div class='ul-li ui-li-item'>
                        <span style='float:left'>政策法规</span>
                         <span style='float:right;color:#999'>2021-05-11</span>
                    </div>
                    <div class='ul-li ui-li-item'>
                        <span style='float:left'>政策法规</span>
                         <span style='float:right;color:#999'>2021-05-11</span>
                    </div>
                    <div class='ul-li ui-li-item'>
                        <span style='float:left'>政策法规</span>
                         <span style='float:right;color:#999'>2021-05-11</span>
                    </div>
                 </div>
            </div>
        </div>
    </div>
</template>

<script>
import img1 from '../../assets/yancheng1.jpg'
import img2 from '../../assets/yancheng2.jpg'
import img3 from '../../assets/yancheng3.jpg'
export default {
    name:'logingov',
    inject:['showOverlayCity','hideOverlayCity'],
    data(){
        return{
            phone:'',
            model: 0,
            imgs:[img1,img2,img3],
            text:'',
            noteCodeText:"点击获取"

        }
    },
    methods:{
         forgetPassworld() {
      this.$router.push("/forgetPassworld");
    },
    goPage() {
			this.showOverlayCity('/register');
      //this.$router.replace("/register");
			
    },
    testphone(){
        if(/^1[3456789]\d{9}$/.test(this.phone)){
            if (this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取") {
        //倒计时
        let num = 60;
        this.noteCodeText = num + "秒";
        this.timer = setInterval(() => {
          --num;
          if (num > 0) {
            let numStr = num > 9 ? num + "" : "0" + num;
            this.noteCodeText = numStr + "秒";
          } else {
            clearInterval(this.timer);
            this.noteCodeText = "重新获取";
          }
        }, 1000);
        this.$http
          .post("/v1/user/sendVerificationCode", {
            phone: this.phone
          })
          .then(res => {
            console.log(res);
            this.uuid = res;
          });
      }
        }else{
            this.$confirm('请输入正确的电话号码', [{ text: '确定' }]);
            
        }
    },
    login(){

    }
    }
}
</script>

<style lang="scss" scoped>
html{
    overflow-x: hidden; overflow-y: hidden  !important;
}
.content-body{overflow-y: auto;}
  .tabbar-box{
      width: 100%;
      height: 120px;
      border-bottom: 1px solid #d0d5da ;
      .content{
          width: 1200px;
          margin-left: auto;
          margin-right: auto;
          height: 120px;
          box-sizing: border-box;
          padding-top: 27px;
          .logo{
              width:66px;
              height: 66px;
              float: left;
              background: url('../../assets/govloginlogo.png');
              background-repeat:no-repeat;
                  background-size:66px 66px;

          }
          .title-box{
              height: 70px;
              width: 800px;
              float: left;
              padding-left: 20px;
              .titel-box-one{
                  padding-top: 4px;
                  height: 26px;
                  line-height: 26px;
                  color: #5A6E92;
                  font-size: 18px;
                  letter-spacing:3px;
              }
              .titel-box-two{
                  height: 40px;
                  line-height: 40px;
                  color: #000;
                  font-size: 24px;
                  font-weight:bold;
                  letter-spacing:1px;
                  
              }
          }
      }
  }
  .content-box{
      height: 440px;
      padding-bottom: 20px;
      padding-top: 20px;
      width: 100%;
      background: #f5f5f5;
      box-sizing: border-box;
      position: relative;
      .right-hover{
          position: absolute;
          right: 50px;
          height: 300px;
          width: 90px;
          background: #fff;
          top:70px;
          .weixin{
              height: 90px;
              width: 100%;
              padding-top: 5px;
             border-bottom: 1px solid #d0d5da;
             .icon{
                 text-align: center;
                 
             }
             .text{
                 text-align: center;
                     color: #333;
                     font-size: 14px;
             }
          }
      }
      .content{
          height: 400px;
            margin-left: auto;
          margin-right: auto;
          width: 1200px;
           .swiper-box{
          width: 808px;
          height: 400px;
          float: left;
      }
        .login-box{
          width: 392px;
          height: 400px;
          background: #fff;
          float: left;
          display: flex;
          justify-content: center;
          align-items: center;
          .form-box{
              width: 392px;
              height: 255px;
              padding: 0 30px;
              box-sizing: border-box;
              
              .form-item-box{
                  width: 100%;
                  height: 41px;
                  border-bottom: 1px solid #e6e6e6;
                  .form-item-children-box{
                      width: 80px;
                      height: 41px;
                      line-height: 39px;
                      margin-right: 15px;
                      text-align: center;
                      font-size: 16px;
                  }
                  .active{
                      
                      border-bottom: 2px solid #1d87d1;
                  }
                  
              }
              .form-item-box-two{
                   width: 100%;
                  height: 42px;
                  margin-top: 10px;
                  .input{
                      width: 222px;
                      height: 42px;
                      float: left;
                     
                      margin-right: 10px;
                  }
                  .button{
                    width: 100px;
                    height: 42px;
                    float: left;
                    background: #009688;
                    color: #fff;
                    text-align: center;
                    line-height: 42px;
                    font-size: 14px;
                    cursor: pointer;
                  }
                  .noclick{
                      background:#c8c9cc;
                     color: #fff;
                  }
                  input{
                      height: 100%;
                      width: 100%;
                      border: 1px solid #d2d2d2;
                      box-sizing: border-box;
                      padding-left: 10px;
                  }
                  input:focus{ outline: none; }
                  input::-webkit-input-placeholder{
                    color:#d2d2d2;
                   font-size:14px;
                   }
              }
              .form-item-box-three{
                  height: 32px;
                  width: 100%;
                  padding: 0 10px;
                  box-sizing: border-box;
                  .font-left{
                      width: 100px;
                      float: left;
                      height: 32px;
                      line-height: 32px;
                      color: #1d87d1;
                      font-size: 14px;
                      text-align: left;
                      cursor: pointer;
                  }
                  .font-right{
                      width: 100px;
                      float: right;
                      height: 32px;
                      line-height: 32px;
                      color: #1d87d1;
                      font-size: 14px;
                      text-align: right;
                      cursor: pointer;
                  }
              }
              .form-item-box-four{
                  cursor: pointer;
                  width: 100%;
                  height: 42px;
                  font-size: 16px;
                  color: #fff;
                  line-height: 42px;
                  background: #1d87d1;
                  text-align: center;
                  letter-spacing:5px;
              }
              
          }
      }

      }
     
  }
  .info-box{
      height: 245px;
      width: 100%;
      background: #fff;
      .content{
          height: 245px;
          width: 1200px;
          margin-left: auto;
          margin-right: auto;
          padding-top: 15px;
          box-sizing: border-box;
         .ul-left-one{
             margin-right: 20px;
         }
          .ul-left{
              width: 590px;
              float: left;
              height: 230px;
              .ul-li{
                  height: 54px;
                  font-size: 16px;
                  text-align: left;
                  line-height: 54px;
                  width: 590px;
                  border-bottom: 1px solid #d0d5da;
                  .more{
                      color: #999;
                  }
              }
              .ui-li-item{
                  border-bottom: 1px dashed #d0d5da;
                  font-size: 14px;
                 
              }
          }
          
      }
  }
  
  .test{
      color: #1d87d1;
      font-size: 30px;
      margin-right: 10px;
  }
  .icon-two{
     font-size: 30px;
      color: #999;
      margin-left: 6px;
  }
</style>