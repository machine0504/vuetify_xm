<template>
  <div class="final_wrap">
    <div class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    <div class="final_select">
      <v-tabs v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="login">
        <v-tab :value="0">登录</v-tab>
        <v-tab :value="1">注册</v-tab>
      </v-tabs>
    </div>
    <div class="final_form">
        <v-container style="padding:0 24px">
            <v-form ref="form" lazy-validation v-model="valid" class="nocq_main_content">
                <v-row>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="grqch"
                            placeholder="请输入姓名"
                            prepend-inner-icon="mdi-account-outline"
                            :append-icon="$bit.deviceType == 'PC'?'':'mdi-camera'"
                            @click:append="sfzOcrFn"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="grqchRules"
                            persistent-hint
                            :hint="$bit.deviceType == 'PC'?'':'点击右边按钮,可拍照识别身份证信息'"
                            :class="$bit.deviceType == 'PC'?'':'bit-input-com'"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-select
                            placeholder="请选择证件类别"
                            v-model="zjlb"
                            :items="zjitems"
                            itemText="dickey"
                            itemValue="dicvalue"
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            dense
                            filled
                            rounded
                            prepend-inner-icon="mdi-smart-card-outline">
                        </v-select>
                    </v-col>
                    <template v-if="zjlb=='居民身份证'">
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="zjhm"
                            placeholder="请输入证件号码"
                            prepend-inner-icon="mdi-badge-account-horizontal-outline"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            maxlength="18"
                            :counter="18"
                            clearable
                            background-color="#F6F7F9"
                            :rules="zjhmRules"
                            @change="zjhmTest"
                        ></v-text-field>
                    </v-col>
                    </template>
                    <template v-else>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="zjhm"
                            placeholder="请输入证件号码"
                            prepend-inner-icon="mdi-badge-account-horizontal-outline"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            clearable
                            background-color="#F6F7F9"
                            :rules="qtzjhmRules"
                        ></v-text-field>
                    </v-col>
                    </template>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-textarea
                            v-model="dz"
                            placeholder="请输入联系地址"
                            prepend-inner-icon="mdi-google-maps"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            clearable
                            auto-grow
                            rows="1"
                            background-color="#F6F7F9"
                            :rules="dzRules"
                        ></v-textarea>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="password"
                            placeholder="请输入密码"
                            prepend-inner-icon="mdi-lock"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="passwordRules"
                            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShow ? 'text' : 'password'" 
                            @click:append="pasShow = !pasShow"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="passwordSet"
                            placeholder="请确认密码"
                            prepend-inner-icon="mdi-lock-check"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="passwordRules"
                            :append-icon="pasShowSet ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShowSet ? 'text' : 'password'" 
                            @click:append="pasShowSet = !pasShowSet"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            dense
                            prepend-inner-icon="mdi-tablet-android"
                            placeholder="请输入手机号"
                            color="#3B94FF"
                            :rules="mobileRules"
                            background-color="#F6F7F9"
                            v-model="lxdh"
                            filled
                            rounded
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0" v-if="wx_show">
                        <v-text-field
                            dense
                            prepend-inner-icon="mdi-wechat"
                            placeholder="请输入微信号"
                            color="#3B94FF"
                            :rules="wxnoRules"
                            background-color="#F6F7F9"
                            v-model="wxno"
                            filled
                            rounded
                            persistent-hint
                            hint="点击右边按钮,复制手机号"
                            append-icon="mdi-content-copy"
                            class="bit-input-com"
                            @click:append="copyMobileNumber"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0" v-if="sfsmrz!=0">
                        <v-text-field
                            v-if="suffix"
                            v-model="code"
                            placeholder="请输入短信验证码"
                            prepend-inner-icon="mdi-android-messages"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :suffix="codeText"
                        ></v-text-field>
                        <v-text-field
                            v-else
                            v-model="code"
                            placeholder="请输入短信验证码"
                            prepend-inner-icon="mdi-android-messages"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="codeRules"
                            append-icon="mdi-email-send-outline"
                            @click:append="sendCode"
                        ></v-text-field>
                    </v-col>
                </v-row>
                <v-row justify="center" align="center">
                    <v-checkbox v-model="checkbox" :rules="[v => !!v || '请同意注册相关协议']" required color="#3B94FF" @change="agreeFn">
                    <template v-slot:label>
                        <div @click.stop>
                        是否同意?
                        <a href="javascript:;" @click.stop="seeAgreement" style="color:#3B94FF">用户注册协议</a>
                        </div>
                    </template>
                    </v-checkbox>
                </v-row>
            </v-form>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="ptRegister" v-if="sfsmrz==0||zjlb!='居民身份证'" v-prevent-repeat-click>注册</button>
                    <button class="btn" @click="smRegister" v-else v-prevent-repeat-click>提交并人脸核验</button>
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
        </v-container>
    </div>
    <div class="final_footerimg">
        <v-img :src="bottomBannerImg" width="100%" height="100%"></v-img>
    </div>
    <a :href="downUrl" download ref="downurl" v-show="false">安卓app下载</a>
  </div>
</template>
<script>
/*eslint-disable*/
import { loginApi } from "../../apis/login-login";
import {checkCard} from '@/common/idcardcheck';
import { formRules } from '@/common/validate-rules.js';
export default {
    data(){
        return{
            tab: 1,
            topBannerImg:require('../../assets/cq/new_login/final_mobile_login.png'),
            bottomBannerImg:require('../../assets/cq/new_login/final_mobile_login_footer.svg'),
            //
            sfsmrz:0,//是否实名认证，0不需要，1需要
            valid: true,
            grqch: "",
            zjlb:'',
            //数据字典
            zjitems: JSON.parse(window.localStorage.getItem("tempSelectList")).zjzl_ty,
            zjhm: "",
            password: "",
            passwordSet:"",
            wxno:"",
            dz:"",
            lxdh: "",
            code: "",
            pasShow: false,
            pasShowSet:false,
            checkbox: false,
            qtzjhmRules: [...[v => !!v || "证件号码不能为空"],...formRules.maxLength(50)],
            zjhmRules: [...[v => !!v || "身份证不能为空"],...formRules.IDRules],
            grqchRules: [...[v => !!v || "姓名不能为空"],...formRules.maxLength(20)],
            wxnoRules:[v => !!v || "微信号不能为空"],
            dzRules:[...[v => !!v || "联系地址不能为空"],...formRules.maxLength(200)],
            mobileRules: [...[v => !!v || "手机号不能为空"],...formRules.mobileRules],
            codeRules: [v => !!v || "验证码不能为空"],
            passwordRules: [
                v => !!v || "密码不能为空",
                v => (v  && v.length >= 8 &&/^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(v)&&v.length<=15) || "密码由8位以上15位以下数字、大小写字母、特殊字符组成"
            ],
            smrz_uuid:"",
            smrz_auth:"",
            //宝鸡 重庆 延安 不需要注册微信号
            wx_show:true,
            suffix:false,
            timer:null,
            codeText:"",
            versionType: window.baseConfig.versionType,
            wjbm:'',
            downUrl: '',
            imgUrl:'',
            dialogVisible: false,
            imgCode: '', // 用户输入的图形验证码
        }
    },
    async created(){
        if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/new_login/final_mobile_login.png')
            this.bottomBannerImg=require('../../assets/cq/new_login/final_mobile_login_footer.svg')
        }else{
            this.topBannerImg=require('../../assets/cq/new_login/final_pc_login.png')
            this.bottomBannerImg=require('../../assets/cq/new_login/final_pc_login_footer.svg')
        }
        this.zjlb=this.zjitems[0].dickey
        // await this.$api.getYwdy({ywmcxh: 16217}).then(async res => {
        //     this.sfsmrz = res.hddy.sfsmrz;
        // })
        if(window.baseConfig.versionType.indexOf('宝鸡')!==-1||window.baseConfig.versionType.indexOf('重庆')!==-1||window.baseConfig.versionType.indexOf('延安')!==-1){
            this.wx_show=false
        }
        if (window.baseConfig.versionUrl) {
            await this.$http.get(window.baseConfig.versionUrl,{ bitload: false }).then((res) => {
                this.downUrl = res.downUrl
            })
        }
        await this.$loading.hide()
    },
    async activated(){
        this.tab=1
        if(window.__wxjs_environment != 'miniprogram'){
            //不是小程序环境
            await this.$api.getYwdy({ywmcxh: 16217},{ bitload: false }).then(async res => {
                this.sfsmrz = res.hddy.sfsmrz;
                // if(!window.cordova&&this.sfsmrz==1){
                //     this.$confirm('请使用app进行人脸识别注册!',[{
                //         text:'暂不注册',
                //         onPress:()=>{
                //             this.$router.back()
                //         }
                //     },{
                //         text:'下载安卓app',
                //         onPress:()=>{
                //             this.$router.back()
                //             this.$refs.downurl.click();
                //         }
                //     }])
                // }
            })
            await this.$loading.hide()
        }
    },
    methods:{
        //获取图片加载完成事件
        resize_img(){
            let img=document.querySelector('.topimg')
            let realWidth = img.width; //储存图片实际宽度
            let realHeight = img.height; //储存图片实际高度
            let w=img.parentNode.offsetWidth
            let h=img.parentNode.offsetHeight
            this.$bit.resizeImg(realWidth,realHeight,w,h).then(res=>{
                //重新定位图片
                img.style.cssText="position:absolute;top:"+-res.o.off_t+"px;left:"+-res.o.off_l+"px;width:"+res.n.w+"px;height:"+res.n.h+"px;";
            })
        },
        refreshImageCode() {
            this.imgUrl = window.baseConfig.baseUrl + 
            `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.lxdh)}&time=${Date.now()}`;
        },
        //身份证OCR
        sfzOcrFn(){
            //一体化app
            let cordova = window.cordova;
            const that = this;
            if (cordova) {
                navigator.camera.getPicture(takeSuccess, onFail, {
                quality: 50, //像素质量[0,100]
                destinationType: Camera.DestinationType.DATA_URL,
                });
                //成功回调
                function takeSuccess(imageData) {
                    that.$bit.dealImage(
                        "data:image/jpeg;base64," + imageData,
                        1400,
                        (dataurl) => {
                            that.cardOcr(dataurl)
                        }
                    );
                }
                //失败回调
                function onFail(message) {
                    that.$message.error("拍照失败.014MDX");
                }
            } else {
                that.$message.error("请在app中进行操作.014MDX");
            }
        },
        //调用OCR-身份证接口
		async cardOcr(dataurl){
			await this.$http.post("/idcardorc/idcardOrc", {
				idcardstr: dataurl,
			},{ errorHandle: false }).then(res=>{
                  this.grqch=res.name.result//姓名
                  this.zjhm=res.idcard_number.result.toLocaleUpperCase()//身份证号
                  this.dz=res.address.result//地址
			}).catch(err=>{
                this.$confirm('未识别出身份证信息,请手动录入!',[{
                    text:'知道了'
                }])
            })
		},
        //复制手机号
        copyMobileNumber(){
            this.wxno=this.lxdh
        },
        //登录
        login(){
            if(this.tab==0){
                this.$router.push('/login')
            }
        },
        //普通注册
        async ptRegister(){
            if (this.$refs.form.validate()) {
                if(this.password==this.passwordSet){
                        if(window.baseConfig.versionType.indexOf('铜陵') != -1&&window.baseConfig.lb.indexOf('测试') != -1){
                                if(!this.wjbm){
                                    for(var i=0;i<6;i++){
                                        this.wjbm+=Math.floor(Math.random()*10)
                                    }
                                }
                                await this.$videoUpload_register({grqch:this.grqch,zjhm:this.zjhm},this.wjbm).then(async res2=>{
                                    await this.$http.post("/v1/user/register", {
                                        grqch: this.grqch,
                                        zjlb: this.zjlb,
                                        zjhm: this.zjhm.toLocaleUpperCase(),
                                        lxdh: this.lxdh,
                                        dlzh: this.lxdh,
                                        dlmm: this.password,
                                        wxno: this.wxno,
                                        dz:this.dz,
                                        smrz: 1,
                                        smrz_uuid: "smrz_uuid",
                                        smrz_auth: "smrz_auth"
                                    }).then(res => {
                                        this.$message.success("注册成功!");
                                        loginApi({ account: this.lxdh, password: this.password }).then(res => {
                                            localStorage["isLogin"] = true;
                                            localStorage["isToken"] = JSON.parse(res).token;
                                            let isLogin = Boolean(localStorage["isLogin"]);
                                            this.$store.commit("isLogin", isLogin);
                                            this.$store.commit("isToken", JSON.parse(res).token);
                                            this.$loading.show()
                                            this.$api.getGrInfo().then(async info=>{
                                                info.userinfo.dqdwlb = info.dqdwlb[0].dwlb;
                                                await this.$store.commit("userInfo/set", info);
                                                let isdfq = localStorage.getItem('panduandfq')
                                                if(this.$route.query.sxd){
                                                if(isdfq=='true'){
                                                    this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1&dfq=true')
                                                    this.$router.push('/govlogin?dfq=true');
                                                }else{
                                                    this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1')
                                                    this.$router.push('/govlogin');
                                                }
                                                }else{
                                                    this.$router.push({
                                                        name:'index',
                                                        params:{
                                                        account: this.lxdh,
                                                        password: this.password,
                                                        firstlogin: 1
                                                        }
                                                    })
                                                }
                                            }) 
                                        })
                                    })
                                })
                        }else{
                                await this.$http.post("/v1/user/register", {
                                    grqch: this.grqch,
                                    zjlb: this.zjlb,
                                    zjhm: this.zjhm.toLocaleUpperCase(),
                                    lxdh: this.lxdh,
                                    dlzh: this.lxdh,
                                    dlmm: this.password,
                                    wxno: this.wxno,
                                    dz:this.dz,
                                    smrz: 1,
                                    smrz_uuid: "smrz_uuid",
                                    smrz_auth: "smrz_auth"
                                }).then(res => {
                                    this.$message.success("注册成功!");
                                    loginApi({ account: this.lxdh, password: this.password }).then(res => {
                                        localStorage["isLogin"] = true;
                                        localStorage["isToken"] = JSON.parse(res).token;
                                        let isLogin = Boolean(localStorage["isLogin"]);
                                        this.$store.commit("isLogin", isLogin);
                                        this.$store.commit("isToken", JSON.parse(res).token);
                                        this.$loading.show()
                                        this.$api.getGrInfo().then(async info=>{
                                            info.userinfo.dqdwlb = info.dqdwlb[0].dwlb;
                                            await this.$store.commit("userInfo/set", info);
                                            let isdfq = localStorage.getItem('panduandfq')
                                            if(this.$route.query.sxd){
                                            if(isdfq=='true'){
                                                this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1&dfq=true')
                                                this.$router.push('/govlogin?dfq=true');
                                            }else{
                                                this.$bit.storage.setItem('_fromLogin','/govlogin?suxiaodeng=1')
                                                this.$router.push('/govlogin');
                                            }
                                            }else{
                                                this.$router.push({
                                                    name:'index',
                                                    params:{
                                                    account: this.lxdh,
                                                    password: this.password,
                                                    firstlogin: 1
                                                    }
                                                })
                                            }
                                        }) 
                                    })
                                })
                        }

                }else{
                    this.$confirm("密码不一致,请检查!", [
                        {
                        text: "知道了",
                        },
                    ]);
                }
            }
        },
        //实名注册
        smRegister(){
            if (this.$refs.form.validate()) {
                if(this.password==this.passwordSet){
                    //cordova -----
                    if(this.zjlb=='居民身份证'){
                        if(window.cordova){
                            this.faceConfirm();//人脸识别
                        }else{
                            if(window.baseConfig.versionType.indexOf('重庆')!=-1){
                                this.faceConfirm();//人脸识别
                            }
                        }
                    }else{
                        this.faceConfirmOk()
                    }
                }else{
                    this.$confirm("密码不一致,请检查!", [
                        {
                        text: "知道了",
                        },
                    ]);
                }
            }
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
            this.imgUrl = window.baseConfig.baseUrl + `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.lxdh)}&time=${Date.now()}`;
        },
        // 新增方法：发送短信验证码（抽离原有逻辑）
        async sendSmsCode() {
            let allurl = `/v1/user/account/forget/register?userPhone=${this.lxdh}&type=register`;
            if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
                // 添加图形验证码参数
                allurl += `&imgCode=${this.imgCode}`;
                // 原有加密逻辑
                let requestTime = Date.now();
                allurl = `/v1/user/account/forget/register?userPhone=${this.lxdh}&type=register&imgCode=${this.imgCode}&requestTime=${requestTime}`;
                let urlObj = this.$bit.transformUrlToObj(allurl);
                let paramsObj = {...urlObj};
                let requestUrl=allurl.split( '?' )[ 0 ];
                let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
                if(urlParamsStr.indexOf('?')!=-1){
                    requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
                    allurl=requestUrl
                }
            }
            await this.$http.get(allurl).then(res => {
                this.$message.success("发送成功");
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
        //发送验证码
        async sendCode(){
            if(this.lxdh){
                try {
                    // 宝鸡版本需要图形验证码
                    if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
                    // 先获取图形验证码
                    await this.getImageCode();
                    this.dialogVisible = true;
                    } else {
                    // 其他版本直接发送
                    this.startCountdown();
                    await this.sendSmsCode();
                    }
                } catch (error) {
                    console.error('获取验证码失败:', error);
                }
            }else{
                this.$message.error('请先输入手机号!')
            }
        },
        //人脸识别
        faceConfirm(){
                window.bitPlugins.bitKyc({
                    grqch: this.grqch,//姓名
                    zjhm: this.zjhm.toLocaleUpperCase()//身份证号
                }).then(res=>{
                    if(res.msg == "活体核验成功"){
                        if(window.baseConfig.versionType.indexOf('重庆')!=-1){
                            this.smrz_uuid='smrz_uuid'
                            this.smrz_auth='smrz_auth'
                        }else{
                            this.smrz_uuid=res.data.smrz_uuid
                            this.smrz_auth=res.data.smrz_auth
                        }
                        this.faceConfirmOk();
                    }else{
                        this.$message.error(res.msg);
                    }
                }).catch(err=>{
                    this.$message.error(err);
                })
        },
        //人脸识别成功
        async faceConfirmOk(){
                await this.$http.post("/v1/user/account/forget/register/check", {
                    phoneNumByToken: this.lxdh,
                    type: 'register',
                    userCode:this.code
                }).then(async res0 => {
                    await this.$http.post("/v1/user/register", {
                        grqch: this.grqch,
                        zjlb: this.zjlb,
                        zjhm: this.zjhm.toLocaleUpperCase(),
                        lxdh: this.lxdh,
                        wxno: this.wxno,
                        dz:this.dz,
                        dlzh: this.lxdh,
                        dlmm: this.password,
                        smrz: 1,
                        smrz_uuid: this.smrz_uuid,
                        smrz_auth: this.smrz_auth
                    }).then( res => {
                        this.$message.success("注册成功!");
                        loginApi({ account: this.lxdh, password: this.password }).then(res => {
                            localStorage["isLogin"] = true;
                            localStorage["isToken"] = JSON.parse(res).token;
                            let isLogin = Boolean(localStorage["isLogin"]);
                            this.$store.commit("isLogin", isLogin);
                            this.$store.commit("isToken", JSON.parse(res).token);
                            this.$router.push({
                                name:'index',
                                params:{
                                account: this.lxdh,
                                password: this.password,
                                firstlogin: 1
                                }
                            })
                        })
                    })
                })
        },
        //身份证检测
        zjhmTest() {
            if(this.zjhm){
                //正式
                if(window.baseConfig.lb.indexOf('测试') == -1){
                    if(checkCard(this.zjhm)){
                        this.$http.post("/v1/user/register/exist",
                            {
                                type: "idcard",
                                data: this.zjhm.toLocaleUpperCase()
                            }).then(res => {
                            if(window.baseConfig.versionType.indexOf('重庆')!==-1||window.baseConfig.versionType.indexOf('宝鸡')!==-1){
                                if(Number(this.$bit.analyzeIDCard(this.zjhm.toLocaleUpperCase()).age)<18){
                                    this.$confirm('未成年人暂不允许注册!',[{
                                        text:'知道了',
                                        onPress:()=>{
                                            this.zjhm=''
                                        }
                                    }])
                                }
                            }
                        })
                    }else{
                        this.zjhm=''
                    }
                }else{
                    this.$http.post("/v1/user/register/exist",
                        {
                            type: "idcard",
                            data: this.zjhm.toLocaleUpperCase()
                        }).then(res => {
                        if(window.baseConfig.versionType.indexOf('重庆')!==-1||window.baseConfig.versionType.indexOf('宝鸡')!==-1){
                            if(Number(this.$bit.analyzeIDCard(this.zjhm.toLocaleUpperCase()).age)<18){
                                this.$confirm('未成年人暂不允许注册!',[{
                                    text:'知道了',
                                    onPress:()=>{
                                        this.zjhm=''
                                    }
                                }])
                            }
                        }
                    })
                }
            }
        },
        //查看注册协议
        seeAgreement() {
            this.$router.replace('/agreement?id=1')
        },
        //查看注册协议
        agreeFn(e){
            if(e){
                this.$router.replace('/agreement?id=1')
            }
        },
    }
}
</script>
<style lang="scss" scoped>
.verify-dialog {
  .verify-card {
    border-radius: 12px !important;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

    .dialog-title {
      font-size: 20px;
      font-weight: 600;
      color: #333;
      padding: 24px;
      border-bottom: 1px solid #eee;
      background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    }

    .verify-content {
      padding: 24px;

      .image-wrapper {
          margin: 0 auto;
          max-width: 200px;

        .verify-image {
          height: 80px;
          width: 200px;
          border: 1px solid #eee;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s;

          &:hover {
            box-shadow: 0 2px 12px rgba(38, 153, 255, 0.2);
          }
        }

        .refresh-hint {
          font-size: 12px;
          color: #999;
          width: 100%;
          text-align: center;
          span {
            margin-left: 4px;
          }
        }
      }

      .verify-input {
          max-width: 300px;
          margin: 12px auto 0;
        ::v-deep .v-input__slot {
          fieldset {
            border-color: #ddd !important;
          }

          &:hover fieldset {
            border-color: #2699ff !important;
          }
        }

        ::v-deep input::placeholder {
          color: #999 !important;
        }
      }
    }

    .dialog-actions {
      padding: 16px 24px;
      border-top: 1px solid #eee;
      justify-content: flex-end;

      .action-btn {
        margin-left: 12px;
        min-width: 100px;
        border-radius: 6px;
        transition: all 0.3s;

        &:first-child {
          background: linear-gradient(135deg, #2699ff 0%, #1c7cd5 100%);

          &:hover {
            opacity: 0.9;
            transform: translateY(-1px);
          }
        }

        &:last-child {
          &:hover {
            color: #2699ff !important;
          }
        }
      }
    }
  }
}

@media (max-width: 600px) {
  .verify-dialog {
    margin: 16px;

    .verify-card {
      .dialog-title {
        padding: 16px;
        font-size: 18px;
      }

      .verify-content {
        padding: 16px;
      }

      .dialog-actions {
        padding: 12px 16px;
      }
    }
  }
}
.final_wrap {
    width:100%;
    min-height: 100vh;
    max-height: 150vh;
  .final_topimg {
    width: 100%;
    height: 27vh;
    position: relative;
  }
  .final_select{
    width: 100%;
    height: 8vh;
    display: flex;
    align-items: center;
    justify-content: center;
    .v-tab{
        font-size: 16px !important;
    }
  }
  .final_form{
    z-index: 99;
    padding-bottom: 10vh;
    .nocq_main_content {
        width: 100%;
        height: auto;
    }
    .footer_content{
        width: 100%;
        height: auto;
        .btn_wrap{
            display: flex;
            justify-content: center;
            align-items: center;
            height:8vh;
            .btn{
                width: 100%;
                max-width: 400px;
                height: 50px;
                background: linear-gradient(90deg, #00C6FB 0%, #005BEA 100%);
                box-shadow: 0px 3px 10px 1px rgba(59,148,255,0.5000);
                border-radius: 12px;
                opacity: 0.8;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
            }
        }
    }
  }
  .final_footerimg{
        width: 100%;
        height: 7vh;
        position: fixed;
        bottom: 0;
  }
}
</style>