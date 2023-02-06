<template>
    <div class="wrap">
        <v-container :fluid="$bit.deviceType == 'Mobile'?true:false" style="position:relative">
            <div class="top_content">
                <div><span class="dl_text">注册账号</span></div>
                <div style="position:absolute;right:12px"><span class="zc_text" @click="login">登录账号</span></div>
            </div>
            <template v-if="isHanzhong">
                <div class="aside_content_hz" style="margin-bottom:16px">
                    <div style="display:flex;align-items: center;justify-content: center;">
                        <img src="../../assets/cq/new_login/hzzjjg.svg" alt="" style="display:block" width="120" height="120">
                    </div>
                    <div style="display:flex;align-items: center;justify-content: center;">
                        <img src="../../assets/cq/new_login/hzzjjgpt.png" alt="" style="display:block" width="60%">
                    </div>
                </div>
            </template>
            <template v-else>
                <div class="aside_content">
                    <div class="img_logo">
                        <img src="../../assets/cq/new_login/logo.svg" alt="">
                    </div>
                    <div class="text_logo">
                        一体化
                    </div>
                </div>
            </template>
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            color="#9575cd"
                            :rules="mobileRules"
                            background-color="#fff"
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
                            color="#9575cd"
                            :rules="wxnoRules"
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                        <a href="javascript:;" @click.stop="seeAgreement">一体化平台协议</a>
                        </div>
                    </template>
                    </v-checkbox>
                </v-row>
            </v-form>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="ptRegister" v-if="sfsmrz==0||zjlb!='居民身份证'">注册</button>
                    <button class="btn" @click="smRegister" v-else>提交并人脸核验</button>
                </div>
            </div>
        </v-container>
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
            sfsmrz:0,//是否实名认证，0不需要，1需要
            valid: true,
            grqch: "",
            zjlb:'',
            //数据字典
            zjitems: JSON.parse(window.localStorage.getItem("tempSelectList")).personzjlb,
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
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
            wjbm:''
        }
    },
    async created(){
        this.zjlb=this.zjitems[0].dickey
			await this.$api.getYwdy({ywmcxh: 16217}).then(async res => {
                this.sfsmrz = res.hddy.sfsmrz;
			})
        if(window.baseConfig.versionType.indexOf('宝鸡')!==-1||window.baseConfig.versionType.indexOf('重庆')!==-1||window.baseConfig.versionType.indexOf('延安')!==-1){
            this.wx_show=false
        }
    },
    methods:{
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
                async function takeSuccess(imageData) {
                    await that.$bit.dealImage(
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
            this.$router.push('/login')
        },
        //普通注册
        async ptRegister(){
            if (this.$refs.form.validate()) {
                if(this.password==this.passwordSet){
                    if(window.baseConfig.versionType.indexOf('铜陵') != -1&&window.baseConfig.lb.indexOf('测试') != -1){
                        for(var i=0;i<6;i++){
                            this.wjbm+=Math.floor(Math.random()*10)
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
                    this.$http.post("/v1/user/account/forget/register/check", {
                            phoneNumByToken: this.lxdh,
                            type: 'register',
                            userCode:this.code
                        }).then(res => {
                            //cordova -----
                        if(this.zjlb=='居民身份证'){
                            if(window.cordova){
                                this.faceConfirm();//人脸识别
                            }else{
                                if(window.baseConfig.versionType.indexOf('重庆')!=-1){
                                    this.faceConfirm();//人脸识别
                                }else{
                                    this.$router.push({//face++
                                        path: "/registerFace",
                                        query: {
                                            grqch: this.grqch,
                                            zjlb: this.zjlb,
                                            zjhm: this.zjhm.toLocaleUpperCase(),
                                            lxdh: this.lxdh,
                                            dlzh: this.lxdh,
                                            dlmm: this.password
                                        }
                                    });
                                }
                            }
                        }else{
                            this.faceConfirmOk()
                        }
                    });
                }else{
                    this.$confirm("密码不一致,请检查!", [
                        {
                        text: "知道了",
                        },
                    ]);
                }
            }
        },
        //发送验证码
        sendCode(){
            //倒计时
            let num = 120;
            this.codeText = num + "秒";
            this.suffix=true
            this.timer = setInterval(() => {
                --num;
                if (num > 0) {
                    let numStr = num > 9 ? num + "" : "0" + num;
                    this.codeText = numStr + "秒";
                } else {
                    clearInterval(this.timer);
                    this.codeText = "";
                    this.suffix=false
                }
            }, 1000);
            this.$http.get(`/v1/user/account/forget/register?userPhone=${this.lxdh}&type=register`).then(res => {
                this.$message.success("发送成功");
            }).catch(err=>{
                clearInterval(this.timer);
                this.codeText = "";
                this.suffix=false
            });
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
.wrap{
    width:100%;
    min-height: 100vh;
    max-height: 150vh;
    background: linear-gradient(180deg, #AECEF9 0%, #FFFFFF 100%);
    .top_content{
        width: 100%;
        height: 5vh;
        display: flex;
        justify-content: center;
        align-items: center;
        .dl_text{
            width: 80px;
            font-size: 20px;
            font-family: PingFang SC-Regular, PingFang SC;
            font-weight: 400;
            color: #333333;
            letter-spacing: 3px;
        }
        .zc_text{
            width: 48px;
            font-family: PingFang SC-Regular, PingFang SC;
            font-weight: 400;
            color: #3B94FF;
            letter-spacing: 2px;
            font-size: 14px;
            cursor: pointer;
        }
    }
    .aside_content{
        width: 100%;
        height:20vh;
        display: flex;
        align-items: center;
        justify-content: center;
        .img_logo{
            margin-right: 14px;
        }
        .text_logo{
            font-size: 50px;
            font-family: PangMenZhengDao-Regular, PangMenZhengDao;
            font-weight: 400;
            color: #3B94FF;
        }
    }
    .nocq_main_content{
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
                background: #3B94FF;
                box-shadow: 0px 3px 10px 1px rgba(59,148,255,0.5000);
                border-radius: 25px 25px 25px 25px;
                opacity: 1;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
            }
        }
    }
}
</style>