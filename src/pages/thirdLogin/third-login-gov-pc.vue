<template>
    <div class='content-body'>
        <!-- 头部标题部分 -->
        <div class='tabbar-box'>
            <div class='content'>
                <div class='title-logo'>
                     <div class='logo-box'></div>
                     <div class='title-boxtwo' :class="{'dfq':isDFQ}"></div>
                </div>
               
                <div class='tab-button'>
                    <div class='right' @click='enterUser'>用户中心</div>
                    <div class='right' @click='openWeb(3)'>操作指南</div> 
                    <!-- <div class='right highlight' >网站首页</div> -->
                </div>
            
            </div>
        </div>
        
        <!-- 轮播图部分以及登录部分 -->
        <div class='content-box'>

            <!-- 右侧浮动区域 -->
            <div class='right-hover topxu' v-if="dqCity.indexOf('盐城')!=-1">
                <div class='weixin'>
                    <div class="icon"><v-icon style='font-size:50px;color:#1d87d1' >mdi-account-group</v-icon></div>
                    <div class='text'>微信公众号</div>
                    <div class='weixin-hover rightxu'>
                        <img src='../../assets/weixin1.jpg' />
                    </div>
                </div>
                 <div class='weixin'>
                     <div class="icon"><v-icon style='font-size:50px;color:#1d87d1' >mdi-account-question</v-icon></div>
                    <div class='text'>智能客服</div>
                    <div class='weixin-hover rightxu'>
                        <img src='../../assets/weixin2.jpg' />
                    </div>
                 </div>
                  <div class='weixin'>
                      <div class="icon"><v-icon style='font-size:50px;color:#1d87d1' >mdi-phone-in-talk-outline</v-icon></div>
                    <div class='text'>市民热线</div>
                     <div class='weixin-hover rightxu'>
                      96510
                    </div>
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
                <div class='login-box' v-if='!userInfo'>
                    <div class='form-box'>
                        <div class='form-item-box'>
                            <div class='form-item-children-box ' :class="{'active':activeindex==1}" @click='activeindex=1'>手机登录</div>
                            <div class='form-item-children-box ' :class="{'active':activeindex==2}" @click='activeindex=2'>账号密码</div>
                        </div>
                        <!-- 手机验证码登录 -->
                        <div class='form-item-box-two' v-if='activeindex==1'>
                            <input type="text" v-model='phone'  placeholder='请输入手机号码' />
                        </div>
                        <div class='form-item-box-two' v-if='activeindex==1'>
                            <div class='input'>
                                <input type="text" v-model='code'  placeholder='请输入验证码' />
                            </div>
                            <div class='button' @click='testphone' v-if="noteCodeText== '重新获取' || this.noteCodeText == '点击获取'">
                             {{noteCodeText}}
                            </div>
                            <div class='button noclick' v-else> {{noteCodeText}}</div>
                        </div>
                        
                        <!-- 账号密码登录 -->
                        <div class='form-item-box-two' v-if='activeindex==2'>
                            <input type="text" v-model="username"  placeholder='请输入账号' />
                        </div>
                        <div class='form-item-box-two' v-if='activeindex==2'>
                            <input type="password" v-model="password"  placeholder='请输入密码' />
                        </div>
                        <div class='form-item-box-three'>
                            <div class='font-left' @click="goPage">用户注册</div>
                            <div class='font-right' @click='forgetPassworld'>忘记密码</div>
                        </div>
                        <div class='form-item-box-four' @click='login' v-if='activeindex==1'>登录</div>
                        <div class='form-item-box-four' @click='logintwo' v-if='activeindex==2'>登录</div>

                        <!-- 三方登录 -->
                        <div  class='form-third-box'>
                            <div class='form-third-box-item' @click='lognJszw'>
                                <img src='../../assets/jszw.png'  title="江苏政务服务"/>
                            </div>
                            <div  class='form-third-box-itemtwo' v-if='false' @click='lognJszw'>
                                <img src='../../assets/shuzizhengshu.png' />
                            </div>
                        </div>
                    </div>
                </div>

                <div class='login-box' v-else>
                    <div class='form-box'>
                        <div class='form-item-box'>
                            <div class='form-item-children-box ' :class="{'active':activeindex==1}" @click='activeindex=1'>手机登录</div>
                            <div class='form-item-children-box ' :class="{'active':activeindex==2}" @click='activeindex=2'>密码登录</div>
                        </div>
                        <div class='logined' style='margin-top:10px'>用户名：{{userInfo.grqch}}</div>
                        <div class='logined'>您已成功登录,欢迎使用!</div>
                        <div class='login-button'>
                             <!-- <button  @click='enterUser'  >用户中心</button> -->
                            <button @click='exitLogin' style='margin-left:10px;background-color:#f54743'>退出登录</button>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 列表信息部分 -->
        <div class='info-box'>
            <div class='content'>
                <div class='ul-left ul-left-one'>
                    <div class='ul-li'>
                        <span style='float:left'><v-icon class='test' largecolor="blue darken-2">mdi-calendar-text-outline</v-icon>政策法规</span>
                         <span class='more' style='float:right' @click='openWeb(2)'>更多<v-icon class='icon-two' >mdi-chevron-double-right</v-icon></span>
                    </div>
                    <div class='ul-li ui-li-item' v-for='item in listInfoOne' :key='item.url' @click='openInfo(item)'>
                        <span class='ui-li-item-text' style='float:left'>{{item.title}}</span>
                         <span style='float:right;color:#999'>{{item.date}}</span>
                    </div>
                </div>
                 <div class='ul-left'>
                     <div class='ul-li'>
                        <span style='float:left'><v-icon class='test' largecolor="blue darken-2">mdi-calendar-text-outline</v-icon>通知公告</span>
                         <span class='more' style='float:right' @click='openWeb(1)'>更多<v-icon class='icon-two' >mdi-chevron-double-right</v-icon></span>
                    </div>
                     <div class='ul-li ui-li-item' v-for='item in listInfotwo' :key='item.url' @click='openInfo(item)'>
                        <span class='ui-li-item-text' style='float:left'>{{item.title}}</span>
                        <span style='float:right;color:#999'>{{item.date}}</span>
                    </div>
                   
                 </div>
            </div>
        </div>
				
        <div class="lx-box" v-if="isDFQ">
            <div class="content">
                <div class="t">有问题?请联系我们</div>
                <div class="b">
                    <span>大丰不动产登记部门：朱琳(<span class="dh">83823212</span>)、孙肇海(<span class="dh">83823216</span>)</span>
                    <span>大丰税务部门：陈海燕(<span class="dh">83927029</span>)</span>
                    <span>大丰住建部门：曹斌(<span class="dh">83535345</span>)</span>
                    <span>平台异常、故障：李工</span>
                </div>
            </div>
        </div>

        <!-- 新增图形验证码弹窗 -->
        <v-dialog 
            v-model="dialogVisible" 
            max-width="500"
            content-class="verify-dialog"
        >
            <v-card class="verify-card">
            <v-card-title class="dialog-title">
                安全验证
                <v-icon class="ml-2" color="#2699FF">mdi-shield-check</v-icon>
            </v-card-title>
            
            <v-card-text class="verify-content">
                <!-- 验证码图片 -->
                <div class="image-wrapper">
                <v-img 
                    :src="imgUrl" 
                    class="verify-image"
                    @click="refreshImageCode"
                >
                    <template v-slot:placeholder>
                    <v-row class="fill-height" justify="center" align="center">
                        <v-progress-circular indeterminate color="#2699FF"/>
                    </v-row>
                    </template>
                </v-img>
                <div class="refresh-hint">
                    <v-icon small color="#999">mdi-autorenew</v-icon>
                    <span>点击图片刷新验证码</span>
                </div>
                </div>

                <!-- 输入框 -->
                <v-text-field
                v-model="imgCode"
                outlined
                placeholder="请输入图中的验证码"
                color="#2699FF"
                hide-details
                class="verify-input"
                @keyup.enter="handleVerifyCode"
                >
                <template v-slot:prepend-inner>
                    <v-icon color="#2699FF">mdi-image-filter-center-focus</v-icon>
                </template>
                </v-text-field>
            </v-card-text>

            <v-card-actions class="dialog-actions">
                <v-btn 
                depressed
                color="#2699FF"
                dark
                class="action-btn"
                @click="handleVerifyCode"
                >
                确认发送
                </v-btn>
                <v-btn 
                text 
                color="#999" 
                class="action-btn"
                @click="dialogVisible = false"
                >
                取消
                </v-btn>
            </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<script>
import img1 from '../../assets/banner4.jpg'
import img2 from '../../assets/banner5.jpg'
import img3 from '../../assets/banner6.jpg'

import { loginApi } from "../../apis/login-login";
export default {
    name:'logingov',
    inject:['showOverlayCity','hideOverlayCity'],
    data(){
        return{
            phone:'',
            model: 0,
            imgs:[img1,img2,img3],
            noteCodeText:"点击获取",
            uuid:"",
            code:'',
            isDFQ:false,
            activeindex:1,
            username:'',
            password:'',
            dqCity:'',
             listInfoOne:[
                
                
                ],
                
            listInfotwo:[
                ],

            userInfo:null,

            showJszw:false,
            imgUrl:'',
            dialogVisible: false,
            imgCode: '', // 用户输入的图形验证码
        }
    },
    async mounted(){
         this.dqCity = window.baseConfig.versionType
    
        if(this.$route.query.suxiaodeng){
            let isdfq = localStorage.getItem('panduandfq')
            if(isdfq=='true'){
                this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1&dfq=true')
            }else{
                this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1')
            }
        }

        if(localStorage.getItem('_userinfo')){
            this.userInfo = JSON.parse(localStorage.getItem('_userinfo'))
        }
         
        if(this.$route.query.ticket!=''&&this.$route.query.ticket!=undefined){
            try{
                this.$loading.show()
                localStorage.setItem('panduandfq',false)
                await this.govLogin(this.$route.query.ticket)
            }catch(e){
                this.$loading.hide()
            }
        
        }

        if(this.$route.query.dfq){
            localStorage.setItem('panduandfq',true)
            this.isDFQ = true
        }else{
            localStorage.setItem('panduandfq',false)
            this.isDFQ = false
        }

        if(window.location.href.indexOf('http://yancheng.bit-service.com:8081/')!=-1){
             this.showJszw = true
        }
        this.infoInit()
        
        
    },
    methods:{
        refreshImageCode() {
            this.imgUrl = window.baseConfig.baseUrl + 
            `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.phone)}&time=${Date.now()}`;
        },
        // 新增方法：处理验证码验证
        async handleVerifyCode() {
            if (!this.imgCode) {
                this.$message.error('请输入图形验证码');
                return;
            }
            try {
                // 这里需要根据实际情况验证图形验证码
                // 示例使用简单的非空验证，实际情况可能需要调用API验证
                if (this.imgCode) {
                    this.dialogVisible = false;
                    this.startCountdown();
                    await this.sendSmsCode();
                }
            } catch (error) {
                console.error('验证码验证失败:', error);
                this.imgUrl += '&t=' + Date.now(); // 刷新验证码
            }
        },
        // 新增方法：获取图形验证码
        async getImageCode() {
            this.imgUrl = window.baseConfig.baseUrl + `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.phone)}&time=${Date.now()}`;
        },
        // 新增方法：发送短信验证码（抽离原有逻辑）
        async sendSmsCode() {
            let encrypt={
                phone: this.phone,
                type: "wjmm"
            }
            encrypt.requestTime=Date.now()
            encrypt.imgCode=this.imgCode
            let jsData=JSON.stringify(encrypt)
            encrypt=jsData
            //加密处理
            encrypt=this.$bit.sm2EncryptionFn(encrypt)
            this.$http.post("/v1/user/sendVerificationCode",{encrypt:encrypt}).then(res => {
                this.uuid = res;
            }).catch(err=>{
                clearInterval(this.timer);
                this.codeText = "";
                this.suffix=false
                this.dialogVisible=true
            });
        },
         // 新增方法：启动倒计时
        startCountdown() {
            let num = 120;
            this.codeText = num + "秒";
            this.suffix = true;
            this.timer = setInterval(() => {
                --num;
                if (num > 0) {
                    this.codeText = num > 9 ? `${num}秒` : `0${num}秒`;
                } else {
                clearInterval(this.timer);
                    this.codeText = "";
                    this.suffix = false;
                }
            }, 1000);
        },
        infoInit(){
            this.$http.get(`/file/getAllPdf?type=${1}&pageSize=${3}&pageNumber=${1}`
                ).then(res=>{
                    this.listInfotwo = []
                    res.forEach(item=>{
                        let obj = {
                            title : item.title,
                            date:item.yybh.slice(0,4)+'-'+item.yybh.slice(4,6)+'-'+item.yybh.slice(6,8),
                            type:1,
                            pdfId:item.pdfId||'',
                            uploadUnit:item.uploadUnit
                        }
                        this.listInfotwo.push(obj)
                    })
                    
                })
            this.$http.get(`/file/getAllPdf?type=${2}&pageSize=${3}&pageNumber=${1}`
                ).then(res=>{
                    this.listInfoOne = []
                   res.forEach(item=>{
                        let obj = {
                            title : item.title,
                            date:item.yybh.slice(0,4)+'-'+item.yybh.slice(4,6)+'-'+item.yybh.slice(6,8),
                            type:2,
                            pdfId:item.pdfId||'',
                            uploadUnit:item.uploadUnit
                        }
                        this.listInfoOne.push(obj)
                    })
                    
                })
        },

    async govLogin(tiket){
             await this.$loading.show()
             this.$http.get('/login/yc/sso/'+tiket+"?type=1").then(res=>{
             this.$loading.show()
             let deviceNo = localStorage.getItem("deviceNo");
             let deviceType = localStorage.getItem("deviceType");
             this.$bit.storage.clear();
             this.$bit.session.clear();
             this.$bit.storage.setItem("deviceNo", deviceNo);
             this.$bit.storage.setItem("deviceType", deviceType);
             this.$bit.storage.setItem("isLogin", true);
             this.$bit.storage.setItem("isToken", res.token);
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken",  res.token);       
              this.$api.getGrInfo().then(async (res) => {
              await this.$loading.show()
              //存到vuex
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              this.$store.commit("userInfo/set", res);
              if (this.$route.query._id) {
                this.userid = res.userid;
                this.$router.push('/govlogintuser');
              } else {
                this.$router.push('/govlogintuser');
                 
              }
            });
         }).catch(async err=>{
            await  this.$loading.hide()
			this.$confirm('登录失败,请重试!',[{text:'取消'}])
	     })
    },
    enterUser(){
          this.$router.push("/govlogintuser");
      },
    
    forgetPassworld() {
        this.$router.push("/forgetPassworld?sxd=1");
      },
    goPage() {
		 this.showOverlayCity('/register?sxd=1');
    },
    intext(){
            this.$router.push('/govlogintext/text')
        },
    async testphone(){
        if(this.phone){
            try {
                // 先获取图形验证码
                await this.getImageCode();
                this.dialogVisible = true;
            } catch (error) {
                console.error('获取验证码失败:', error);
            }
        }else{
            this.$message.error('请先输入手机号!')
        }
    },
    login(){
        if(this.code==''){
          this.$confirm('请输入验证码', [{ text: '确定' }]);
          return false
        }
         if(!/^1[3456789]\d{9}$/.test(this.phone)){
           this.$confirm('请输入正确的电话号码', [{ text: '确定' }]);
          return false
        }
        this.$http.post('/sys/login/loginWithSMSCode',{
              "uuid":this.uuid,
              "code":this.code,
              "phone":this.phone
          }).then(res => {
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
              this.$http.get("/v1/user/getSession").then(res => {
                //存到vuex
                res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                this.$store.commit("userInfo/set", res);     
                this.$router.push("/govlogintuser");
              });      
          })
    },
    async logintwo(){
        if(this.username==''){
            this.$confirm('请输入账号', [{ text: '确定' }]);
            return false
        }
        if(this.password==''){
            this.$confirm('请输入密码', [{ text: '确定' }]);
            return false
        }
        await loginApi({ account: this.username, password: this.password }).then(async (res) => {
          //密码过期
            let deviceNo = localStorage.getItem("deviceNo");
            let deviceType = localStorage.getItem("deviceType");
            await this.$bit.storage.clear();
            await this.$bit.session.clear();
            await this.$bit.storage.setItem("deviceNo", deviceNo);
            await this.$bit.storage.setItem("deviceType", deviceType);
            await this.$bit.storage.setItem("isLogin", true);
            let isdfq = localStorage.getItem('panduandfq')
			if(isdfq=='true'){
				this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1&dfq=true')
			}else{
				this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1')
			}
            await this.$bit.storage.setItem("isToken", JSON.parse(res).token);
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", JSON.parse(res).token);
            //依据本地配置参数，跳转不同首页
            //登陆之后 有目标路由就跳往目标路由
            //获取用户信息
            await this.$api.getGrInfo().then(async (res) => {
              //存到vuex
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              await this.$store.commit("userInfo/set", res);
              if (this.$route.query._id) {
                this.userid = res.userid;
                this.$router.push('/govlogintuser');
              } else {
                this.$router.push('/govlogintuser');
              }
            });
          
        }).catch(err => {
            if(err=='密码已失效请修改您的密码'){
                this.$router.push('/forgetPassworld?sxd=true')
            }
		});
    },
    openInfo(item){
       this.$router.push({path:'/govlogintext/textcontent',
       query:{
          type: item.type,
          date:item.date,
          title:item.title,
          cc:item.cc,
          pdfid:item.pdfId||'',
          uploadUnit:item.uploadUnit
       }
       })
    },
    openWeb(index){
            this.$router.push({
                path:'/govlogintext/text'
                ,query:{
                    type:index
                }})
        
    },
    //退出登录功能
    exitLogin(){
        this.$confirm("确定要退出登录", [
        {
          text: "取消",
          onPress: () => {},
        },
        {
          text: "确定",
          onPress: () => {
              console.log(this.$http)
            //清除后台token
            this.$http.get("/sys/login/logout").then((res) => {
              let deviceNo = localStorage.getItem("deviceNo");
              let deviceType = localStorage.getItem("deviceType");
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem("deviceNo", deviceNo);
              localStorage.setItem("deviceType", deviceType);
              this.userInfo =null
            });
          },
        },
      ]);
      },
    lognJszw(){
        
        if(window.location.href.indexOf('http://yancheng.bit-service.com:8081/')!=-1){
            if(this.isDFQ){
                 window.location.href = 'http://www.jszwfw.gov.cn/jsjis/front/login.do?uuid=rDy8Z7VfR1yQ'
            }else{
                window.location.href = 'http://www.jszwfw.gov.cn/jsjis/front/login.do?uuid=WCxhaq4tCjl5'
            }
        }else{
            if(this.isDFQ){
                 window.location.href = 'http://www.jszwfw.gov.cn/jsjis/front/login.do?uuid=rDy8Z7VfR1yQ'
            }else{
                window.location.href = 'http://www.jszwfw.gov.cn/jsjis/front/login.do?uuid=WCxhaq4tCjl5'
            }
             
        }
       
    },

    initgetTable(){
        this.$http.post('/bms/search/pageSearch')
    },
    }
}
</script>

<style lang="scss" scoped>
html{
    overflow-x: hidden; overflow-y: hidden  !important;
    font-family: "Helvetica Neue", "Luxi Sans", "DejaVu Sans", Tahoma,  Arial，"Hiragino Sans GB", 'STHeiti', "Microsoft YaHei"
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
          .title-logo{
              height: 120px;
              float: left;
              display: flex;
              align-items: center;
          }
          .title-boxtwo{
              width: 643px;
              height: 60px;
               background: url('../../assets/盐城字标.png')  ;
               float: left;
               margin-left: 5px;
							 &.dfq{
								 background: url('../../assets/盐城字标_大丰区.png')  ;
							 }
          }
          .logo-box{
              width: 60px;
              height: 60px;
              background: url('../../assets/govloginlogo.png')  ;
               background-size:60px 60px;
              float: left;
          }
          .tab-button{
              height: 120px;
              float: right;
              padding-bottom: 39px;
              padding-top: 39px;
              box-sizing: border-box;
              .right{
                  width: 90px;
                  height: 42px;
                  float: right;
                  line-height: 42px;
                  padding:0 10px;
                  color: #000;
                  font-size: 16px;
                  cursor: pointer;
                  text-align: center;
                
              }
              .highlight{
                  color: #fff;
                  background: #1d87d1;
              }
              .right:hover{
                  text-decoration: underline;
              }
          }
          .logo{
              width:66px;
              height: 66px;
              float: left;
              background: url('../../assets/govloginlogo.png');
              background-repeat:no-repeat;
                  background-size:66px 66px;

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
             position: relative;
             .icon{
                 text-align: center;
                 
             }
             .text{
                 text-align: center;
                     color: #333;
                     font-size: 14px;
             }
             
             .weixin-hover{
                 width: 90px;
                 height: 90px;
                 position: absolute;
                 background: #fff;
                 top: 0px;
                 left: -90px;
                 display: none;
                 font-size: 20px;
                 line-height: 90px;
                 text-align: center;
                 img{
                     width: 90px;
                     height: 90px;

                 }
             }
          }
          .weixin:hover{
              .text{
                  color:#4a9fda;
              }
              
             .weixin-hover{
                 display:inline;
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
              .logined{
                  height: 32px;
                  line-height: 32px;
                  font-size: 14px;
                  text-align: left;
              }
              .login-button{
                  padding: 20px 0;
                  text-align: center;
                  height: 34px;
                  button{
                      height: 34px;
                      background: #1d87d1;
                      padding: 0 15px;
                      font-size: 14px;
                      color: #fff;
                  }
              }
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
                      float: left;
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
                      font-size: 14px;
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
                      font-size: 14px;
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
              .form-third-box{
                  height: 42px;
                  width: 100%;
                  margin-top: 10px;
									display:flex;
									justify-content: center;
									align-items: center;
                  .form-third-box-item{
                      height: 42px;
                      width: 42px;
                      margin-right: 10px;
											cursor: pointer;
                      img{
                          width: 42px;
                          height: 42px;
                      }
                  }
                  .form-third-box-itemtwo{
                      height: 42px;
                      width: 142px;
                      margin-right: 10px;
											cursor: pointer;
                      img{
                          width: 142px;
                          height: 42px;
                      }
                  }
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
                      cursor: pointer;
                  }
                  
              }
              .ui-li-item{
                  border-bottom: 1px dashed #d0d5da;
                  font-size: 14px;
                 cursor: pointer;
                
              }
               .ui-li-item-text{
                     display: block;
                     width: 450px;
                     overflow: hidden;
                     height: 100%;
                     text-overflow:ellipsis;
                     white-space: nowrap;
                 }
              .ui-li-item :hover{
                  color: #4a9fda;
              }
          }
          
      }
  }
  .lx-box{
		width: 100%;
		background: #fff;
		.content{
			width: 1200px;
			margin-left: auto;
			margin-right: auto;
			padding-top: 15px;
			box-sizing: border-box;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			.t{
				margin: 10px;
			}
			.b{
				display: flex;
				justify-content: space-around;
				align-items: center;
				flex-wrap: wrap;
				span{
					white-space: nowrap;
					margin: 0 15px;
					line-height: 28px;
					.dh{
						margin: 0;
						color:#1d87d1;
					}
				}
			}
		}
	}
  .test{
      color: #1d87d1;
      font-size: 24px;
      margin-right: 10px;
  }
  .icon-two{
     font-size: 30px;
      color: #999;
      margin-left: 6px;
  }
  @media screen and (max-width: 1400px){
      .topxu{
          z-index: 20;
          left:20px;
      }
      .rightxu{
          left:90px !important;
          }
  }
</style>