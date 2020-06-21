<template>
	<v-container id="content">
		<v-row justify="center">
			<v-btn class="mx-2" fab dark large color="#64B5F6" min-width="100" min-height="100" depressed><v-icon dark x-large>mdi-camera-outline</v-icon></v-btn>
		</v-row>
		<v-form ref="form" lazy-validation v-model="valid">
			<v-row>
				<v-col cols="12" sm="6">
					<v-text-field dense prepend-icon="mdi-account-outline" dark placeholder="请输入姓名" color="#9575cd" :rules="Namerules" v-model="grqch"></v-text-field>
				</v-col>
				<v-col cols="12" sm="6">
					<v-text-field
						dense
						prepend-icon="mdi-badge-account-horizontal-outline"
						dark
						placeholder="请输入身份证号"
						clearable
						color="#9575cd"
						:rules="Idrules"
						@blur="IdcardTest"
						v-model="Idcard"
					></v-text-field>
				</v-col>
				<v-col cols="12" sm="6">
					<v-text-field dense prepend-icon="mdi-tablet-android" dark placeholder="请输入手机号" color="#9575cd" :rules="Mobilerules" v-model="lxdh"></v-text-field>
				</v-col>
				<v-col cols="12" sm="6" style="display:flex">
					<v-text-field
						dense
						prepend-icon="mdi-whatsapp"
						dark
						placeholder="请输入验证码"
						color="#9575cd"
						style="width:60%"
						v-model="code"
						@blur="testCode"
						:rules="Cardrules"
					></v-text-field>
					<v-btn depressed color="#64B5F6" dark ripple @click="sendCode">点击获取</v-btn>
				</v-col>
				<v-col cols="12" sm="6">
					<v-text-field
						dense
						prepend-icon="mdi-lock"
						dark
						placeholder="请输入登录密码"
						color="#9575cd"
						:rules="Pasrules"
						:append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
						:type="pasShow ? 'text' : 'password'"
						@click:append="pasShow = !pasShow"
						v-model="dlmm"
					></v-text-field>
				</v-col>
				<!-- <v-col cols="12" sm="6">
          <v-autocomplete
            v-model="model"
            :items="items"
            :loading="isLoading"
            :search-input.sync="search"
            color="white"
            hide-no-data
            hide-selected
            item-text="Description"
            item-value="API"
            placeholder="请输入单位名称,无则忽略"
            prepend-icon="mdi-domain"
            dark
            dense
            flat
            cache-items
          ></v-autocomplete>
        </v-col> -->
			</v-row>

			<v-row justify="center" align="center">
				<v-checkbox v-model="checkbox" :rules="[v => !!v || '请同意注册相关协议']" required dark color="green">
					<template v-slot:label>
						<div @click.stop>
							是否同意?
							<a href="javascript:;" @click.stop="terms = true">一体化平台协议</a>
						</div>
					</template>
				</v-checkbox>
			</v-row>
		</v-form>
		<v-dialog v-model="terms" max-width="1200">
			<v-card>
				<v-card-title class="title">一体化平台协议</v-card-title>
				<v-card-text v-for="n in 5" :key="n">{{ content }}</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn text color="purple" @click="terms = false">Ok</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
		
		<v-row justify="center">
			<v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
				注册
				<v-icon dark right>mdi-checkbox-marked-circle</v-icon>
			</v-btn>
		</v-row>
		<v-row justify="center"><v-btn text dark to="/login">已有帐号去登录</v-btn></v-row>
	</v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.`,
      Idcard: "",
      grqch: "",
      lxdh: "",
      dlmm: "",
      uuid: "",
      code: "",
      terms: false,
      pasShow: false,
      checkbox: false,
      valid: true,
      items: [],
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
      ],
      Namerules: [v => !!v || "姓名不能为空"],
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Cardrules: [v => !!v || "验证码不能为空"],
      Pasrules: [
        v => !!v || "密码不能为空",
        v => (v && v.length <= 12 && v.length >= 6) || "密码长度不小于6位"
      ],
      isLoading: false,
      model: null,
      dwxh: 0,
      search: null,
      timer: ""
    };
  },
  watch: {
    // search(val) {
    //   val && val !== this.model && this.selectUnit(val);
    // }
  },
  methods: {
    // selectUnit(v) {
    //   console.log(v);
    //   if (this.timer) {
    //     clearTimeout(this.timer);
    //   }
    //   this.timer = setTimeout(() => {
    //     this.$http
    //       .post("/organization/query", {
    //         dwqch: v
    //       })
    //       .then(res => {
    //         console.log(res);
    //         this.items = [];
    //         for (let i in res) {
    //           this.items.push(
    //             `${res[i].dwqch}  序号:${res[i].dwxh}  证件号:${res[i].zjhm}`
    //           );
    //         }
    //         this.loading = true;
    //       });
    //     clearTimeout(this.timer);
    //   }, 2000);
    // },
    goPage() {
      // if (this.model !== null) {
      //   this.dwxh = this.model.replace(/\s+/g, "");
      //   this.dwxh = this.dwxh.match(/序号:(\S*?)证件/)[1];
      //   console.log(this.dwxh);
      // }

      // if (this.$refs.form.validate()) {
      //   this.$http
      //     .post("/v1/user/register", {
      //       grqch: this.grqch,
      //       zjlb: "居民身份证",
      //       zjhm: this.Idcard,
      //       lxdh: this.lxdh,
      //       dlzh: this.lxdh,
      //       dlmm: this.dlmm,
      //     })
      //     .then(res => {
      //       this.$router.replace("/index");
      //     })
      //     .catch(err => {
      //       console.log(err);
      //     });

        this.$router.push({
          path: '/registerFace',
          query: {
              grqch: this.grqch,
              zjlb: "居民身份证",
              zjhm: this.Idcard,
              lxdh: this.lxdh,
              dlzh: this.lxdh,
              dlmm: this.dlmm
          }
        })
      }
    },
    IdcardTest() {
      this.$http
        .post("/v1/user/register/exist", {
          type: "idcard",
          data: this.Idcard
        })
        .then(res => {
          console.log(res);
          this.errMsg = res;
        })
        .catch(err => {
          console.log(err);
        });
    },
    //发生验证码
    sendCode() {
      this.$http
        .post("/v1/user/register/sendCode", {
          phone: this.lxdh
        })
        .then(res => {
          console.log(res);
          this.uuid = res;
        });
    },
    //测试验证码
    testCode() {
      this.$http
        .post("/v1/user/register/validateCode", {
          uuid: this.uuid,
          phone: this.lxdh,
          code: this.code
        })
        .then(res => {
          console.log(res);
        });
    }
  }
	data() {
		return {
			content: '',
			grqch: '',
			lxdh: '',
			dlmm: '',
			uuid: '',
			code: '',
			terms: false,
			pasShow: false,
			checkbox: false,
			valid: true,
			items: [],
			Idrules: [v => !!v || '身份证不能为空', v => /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) || '身份证格式不正确'],
			Namerules: [v => !!v || '姓名不能为空'],
			Mobilerules: [v => !!v || '手机号不能为空', v => /^1[3456789]\d{9}$/.test(v) || '手机号格式不正确'],
			Cardrules: [v => !!v || '验证码不能为空'],
			Pasrules: [v => !!v || '密码不能为空', v => (v && v.length <= 12 && v.length >= 6) || '密码长度不小于6位'],
			isLoading: false,
			model: null,
			dwxh: 0,
			search: null,
			timer: ''
		};
	},
	watch: {
		// search(val) {
		//   val && val !== this.model && this.selectUnit(val);
		// }
	},
	methods: {
		// selectUnit(v) {
		//   console.log(v);
		//   if (this.timer) {
		//     clearTimeout(this.timer);
		//   }
		//   this.timer = setTimeout(() => {
		//     this.$http
		//       .post("/organization/query", {
		//         dwqch: v
		//       })
		//       .then(res => {
		//         console.log(res);
		//         this.items = [];
		//         for (let i in res) {
		//           this.items.push(
		//             `${res[i].dwqch}  序号:${res[i].dwxh}  证件号:${res[i].zjhm}`
		//           );
		//         }
		//         this.loading = true;
		//       });
		//     clearTimeout(this.timer);
		//   }, 2000);
		// },
		goPage() {
			// if (this.model !== null) {
			//   this.dwxh = this.model.replace(/\s+/g, "");
			//   this.dwxh = this.dwxh.match(/序号:(\S*?)证件/)[1];
			//   console.log(this.dwxh);
			// }
			if (this.$refs.form.validate()) {
				this.$http
					.post('/v1/user/register', {
						grqch: this.grqch,
						zjlb: '居民身份证',
						zjhm: this.Idcard,
						lxdh: this.lxdh,
						dlzh: this.lxdh,
						dlmm: this.dlmm
					})
					.then(res => {
						//注册成功  询问是否绑定单位
						this.$bit.session.setItem('needBindDw', true);
						this.$router.replace('/index');
					})
					.catch(err => {
						console.log(err);
					});
			}
		},
		IdcardTest() {
			this.$http
				.post('/v1/user/register/exist', {
					type: 'idcard',
					data: this.Idcard
				})
				.then(res => {
					console.log(res);
					this.errMsg = res;
				})
				.catch(err => {
					console.log(err);
				});
		},
		//发生验证码
		sendCode() {
			this.$http
				.post('/v1/user/register/sendCode', {
					phone: this.lxdh
				})
				.then(res => {
					console.log(res);
					this.uuid = res;
				});
		},
		//测试验证码
		testCode() {
			this.$http
				.post('/v1/user/register/validateCode', {
					uuid: this.uuid,
					phone: this.lxdh,
					code: this.code
				})
				.then(res => {
					console.log(res);
				});
		}
	}
};
</script>
<style scoped>
/* #content {
  margin-top: 80px;
} */
</style>
