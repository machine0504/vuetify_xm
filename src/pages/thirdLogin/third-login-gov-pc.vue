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
            <div class='content'>
                <div class='swiper-box'>
                    <v-carousel   height='400'>
                        <v-carousel-item
                         v-for="(color, i) in colors"
                        :key="color"
                        >
      <v-sheet
        :color="color"
        height="100%"
      >
        <v-row
          class="fill-height"
          align="center"
          justify="center"
        >
          <div class="display-3">
            Slide {{ i + 1 }}
          </div>
        </v-row>
      </v-sheet>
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
                            <div class='button'>
                             获取验证码
                            </div>
                        </div>
                        <div class='form-item-box-three'>
                            <div class='font-left'>用户注册</div>
                            <div class='font-right'>密码找回</div>
                        </div>
                        <div class='form-item-box-four'>登录</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:'logingov',
    data(){
        return{
            phone:'',
                  model: 0,
      colors: [
        'primary',
        'secondary',
        'yellow darken-2',
        'red',
        'orange',
      ],

        }
    }
}
</script>

<style lang="scss" scoped>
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
</style>