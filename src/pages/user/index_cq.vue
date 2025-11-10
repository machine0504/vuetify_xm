<template>
  <div class="content">
    <div>
      <v-img :src="topImg" width="100%" :height="$bit.deviceType == 'PC'?'200px':'180px'"></v-img>
    </div>
    <div class="content_ren">
      <v-img src="../../assets/cq/user_page_ren.svg" width="70px" height="70px"></v-img>
    </div>
    <div class="content_grqch">
      <span>{{grInfo.grqch}}</span>
    </div>
    <div class="content_dwlb">
      <span>{{ dwlb }}</span>
    </div>
    <v-list shaped>
      <v-list-item-group color="primary">
        <v-list-item v-for="(item, i) in items" :key="i" :to="item.to">
          <v-list-item-icon>
            <v-icon v-text="item.icon" :color="versionType.indexOf('宝鸡')==-1?'info':'#66A077'"></v-icon>
          </v-list-item-icon>
          <v-list-item-content v-if="item.text === '退出登录'" @click="logout">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else-if="item.text === '账号注销'" @click="deregister">
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
          <v-list-item-content v-else>
            <v-list-item-title v-text="item.text"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item v-if="cordova && dqversion">
          <v-list-item-icon>
            <v-icon color="info">mdi-copyright</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title v-if="dqversion < fwversion">{{
              dqversion + '→' + fwversion
            }}</v-list-item-title>
            <v-list-item-title v-else>{{ dqversion }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
    		<v-dialog v-model="dialog" persistent width="90%" max-width="600px">
      		<v-card>
				<v-card-title class="text-h5">
				账号注销短信验证
				</v-card-title>
				<v-card-text>
					<v-form ref="form" lazy-validation v-model="valid">
						<v-row>
							<v-col cols="12">
								<v-text-field
									v-model="mobile"
									disabled
									placeholder="请输入手机号"
									prepend-inner-icon="mdi-cellphone-android"
									filled
									rounded
									dense
									color="#3B94FF"
									background-color="#F6F7F9"
									:rules="usernameRules"
								></v-text-field>
								<template>
									<v-text-field
										v-model="code"
										placeholder="请输入短信验证码"
										prepend-inner-icon="mdi-android-messages"
										filled
										rounded
										dense
										color="#3B94FF"
										background-color="#F6F7F9"
										:rules="coderules"
										append-icon="mdi-email-send-outline"
										@click:append="sendCode"
									></v-text-field>
								</template>
							</v-col>
						</v-row>
					</v-form>
				</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="error"
            variant="text"
            @click="dialog = false"
          >
            取消
          </v-btn>
          <v-btn
            color="success"
            variant="text"
            @click="zhzxFn"
          >
            确定
          </v-btn>
        </v-card-actions>
      </v-card>
		</v-dialog>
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
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      dwlb: '',
      items: [],
      dqversion: '',
      fwversion: '',
      cordova: '',
      versionType: window.baseConfig.versionType,
      topImg: require('../../assets/cq/user_page_bg.svg'),
      //
      valid:true,
      mobile:'',
      usernameRules: [v => !!v || '手机号不能为空'],
      coderules: [v => !!v || "验证码不能为空"],
      code:'',
      uuid: '',
      codeText:'',
      timer:null,
			dialog:false,
			imgUrl:'',
      dialogVisible: false,
      imgCode: '', // 用户输入的图形验证码
    }
  },
  created() {
    console.log(555666777888)
    this.mobile=JSON.parse(localStorage.getItem("_userinfo")).lxdh
    this.$emit('dqbotval', 2)
    //给app.vue传递值表示是新版界面 
    this.$emit('newpage', true)
    this.grInfo.grqch = this.$bit.desensitizeName(this.grInfo.grqch);
    if (this.versionType.indexOf('宝鸡') != -1) {
      if (this.$bit.deviceType == 'PC') {
        this.topImg = require('../../assets/cq/bj_user_page_bg_pc.svg')
      } else {
        this.topImg = require('../../assets/cq/bj_user_page_bg.svg')
      }
    } else {
      if (this.$bit.deviceType == 'PC') {
        this.topImg = require('../../assets/cq/user_page_bg_pc.svg')
      }
    }
    this.dwlb =
      this.grInfo.dqdwlb.indexOf('消费者') !== -1
        ? '游客'
        : this.grInfo.dqdwlb.indexOf('有房家庭') !== -1
          ? '个人'
          : this.grInfo.dqdwlb.indexOf('有房单位') !== -1
            ? '购房企业和有房企业'
            : this.grInfo.dqdwlb.indexOf('住建/房管') !== -1
              ? '住建/房管局'
              : this.grInfo.dqdwlb.indexOf('权籍调查企业') !== -1
                ? '权调企业'
                : this.grInfo.dqdwlb
    this.dqversion = this.$store.getters['appBar/get'].version.dqversion
    this.fwversion = this.$store.getters['appBar/get'].version.fwversion
    this.cordova = window.cordova
    //配置菜单
    let ua=navigator.userAgent
    if (this.grInfo.dqdwlb.indexOf('有房家庭') !== -1 || this.grInfo.dqdwlb.indexOf('有房单位') !== -1) {
      if ((this.cordova || this.$bit.deviceType == 'PC' || window.baseConfig.lb.indexOf('测试') != -1)&&ua.indexOf('hanweb') == -1) {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: '修改密码', icon: 'mdi-lock', to: '/user/resetpassword' },
          { text: '修改手机', icon: 'mdi-tablet-android', to: '/user/resetmobile/mobile', },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedbackList', },
          { text: '我的收藏', icon: 'mdi-android-messages', to: '/list_collect', },
          { text: '退出登录', icon: 'mdi-handball', to: '' },
        ]
      } else {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedbackList', },
          { text: '我的收藏', icon: 'mdi-android-messages', to: '/list_collect', },
        ]
      }
      if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
        this.items.push({
          text: "我的预约", icon: "mdi-message-text", to: "/appointment",
        })
      }
    } else {
      if ((this.cordova || this.$bit.deviceType == 'PC' || window.baseConfig.lb.indexOf('测试') != -1)&&ua.indexOf('hanweb') == -1) {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: '修改密码', icon: 'mdi-lock', to: '/user/resetpassword' },
          { text: '修改手机', icon: 'mdi-tablet-android', to: '/user/resetmobile/mobile', },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedbackList', },
          { text: '退出登录', icon: 'mdi-handball', to: '' },
        ]
      } else {
        this.items = [
          { text: '返回首页', icon: 'mdi-home', to: '/index' },
          { text: this.versionType.indexOf('重庆') != -1 ? '我的账号' : '我的单位', icon: 'mdi-account', to: '/user/myunit' },
          { text: '意见反馈', icon: 'mdi-message-text', to: '/feedbackList', },
        ]
      }
      if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
        if (this.grInfo.dqdwlb.indexOf('住建') != -1 || this.grInfo.dqdwlb.indexOf('资规') != -1) {
          this.items.push({
            text: "全部预约", icon: "mdi-message-text", to: "/appointment",
          })
        } else {
          this.items.push({
            text: "我的预约", icon: "mdi-message-text", to: "/appointment",
          })
        }
      }
    }
    if(window.baseConfig.versionType.indexOf('宝鸡') != -1){
         this.items.push(
            { text: '账号注销', icon: 'mdi-handball', to: '' },
        )
    }
    //重庆移除返回首页按钮
    if (this.versionType.indexOf('连云港') == -1) {
      if(this.versionType.indexOf('宝鸡') != -1 && this.$bit.deviceType != 'PC'){
        this.items.shift()
      }
    }
    //移除我的收藏
    if (this.versionType.indexOf('重庆') != -1 && (this.grInfo.dqdwlb.indexOf('有房家庭') !== -1 || this.grInfo.dqdwlb.indexOf('有房单位') !== -1)) {
      let index = -1
      this.items.map((v, m) => {
        if (v.text == '我的收藏') {
          index = m
        }
      })
      if (index > -1) {
        this.items.splice(index, 1)
        console.log(this.items)
      }
    }
    //超级管理员
    if (this.grInfo.grxh === 1) {
      this.items.push({
        text: '管理设置',
        icon: 'mdi-youtube-studio',
        to: '/user/setting',
      })
      this.items.push({
        text: '菜单设置',
        icon: 'mdi-folder',
        to: '/user/menu',
      })
    }
    //移除意见反馈
    if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('汉中') != -1) {
      this.items = this.items.filter(item => {
        return item.text != '意见反馈' || item.text != '我的收藏'
      })
    }
    //小程序环境 添加 退出登录
    if(window.__wxjs_environment == 'miniprogram'&& window.baseConfig.lb.indexOf('测试') == -1){
      this.items.push({
        text: '退出登录',
        icon: 'mdi-handball',
        to: '',
      })
    }
  },
  methods: {
    async zhzxFn(){
					if (this.$refs.form.validate()) {
						this.dialog=false
						await this.$http.post("/v1/user/validateVerificationCode", {
							uuid: this.uuid,
							phone: this.mobile,
							code: this.code,
						}).then(async res=>{
            //清除后台token
            await this.$http.get('/sys/login/deregister').then((res1) => {
              let deviceNo = localStorage.getItem('deviceNo')
              let deviceType = localStorage.getItem('deviceType')
              let dlzh = localStorage.getItem('dlzh')
              this.$bit.storage.clear()
              this.$bit.session.clear()
              localStorage.setItem('dlzh', dlzh)
              localStorage.setItem('deviceNo', deviceNo)
              localStorage.setItem('deviceType', deviceType)
              this.$router.push('/login')
            })
						})
					}
    },
    		refreshImageCode() {
            this.imgUrl = window.baseConfig.baseUrl + 
            `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.mobile)}&time=${Date.now()}`;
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
            this.imgUrl = window.baseConfig.baseUrl + `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.mobile)}&time=${Date.now()}`;
        },
        // 新增方法：发送短信验证码（抽离原有逻辑）
        async sendSmsCode() {
            let encrypt={
                phone: this.mobile,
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
            let num = 60;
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
            if(this.mobile){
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
    //退出登录
    logout() {
      this.$confirm('确定要退出登录?', [
        {
          text: '取消',
          onPress: () => { },
        },
        {
          text: '确定',
          onPress: () => {
            //清除后台token
            this.$http.get('/sys/login/logout').then((res) => {
              let deviceNo = localStorage.getItem('deviceNo')
              let deviceType = localStorage.getItem('deviceType')
              let dlzh = localStorage.getItem('dlzh')
              this.$bit.storage.clear()
              this.$bit.session.clear()
              localStorage.setItem('dlzh', dlzh)
              localStorage.setItem('deviceNo', deviceNo)
              localStorage.setItem('deviceType', deviceType)
              this.$router.push('/login')
            })
          },
        }
      ])
    },
    //账户注销
    deregister() {
      this.$confirm('确定要注销账号?', [
        {
          text: '取消',
          onPress: () => { },
        },
        {
          text: '确定',
          onPress: () => {
              this.dialog=true
          },
        }
      ])
    },
  },
}
</script>
<style lang="scss" scoped>
.content {
  position: relative;
}
.content_ren {
  position: absolute;
  top: 67px;
  left: 32px;
  z-index: 99;
}
.content_grqch {
  height: 28px;
  text-align: center;
  position: absolute;
  top: 71px;
  left: 113px;
  z-index: 99;
  span {
    font-size: 20px;
    line-height: 28px;
    font-family: PingFang SC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
  }
}
.content_dwlb {
  height: 22px;
  text-align: center;
  position: absolute;
  top: 111px;
  left: 113px;
  z-index: 99;
  span {
    font-size: 16px;
    line-height: 22px;
    font-family: PingFang SC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
  }
}
</style>