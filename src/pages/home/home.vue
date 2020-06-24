<template>
  <v-container>
    <v-row no-gutters>
      <div @touchmove.prevent>
        <v-overlay :value="overlay">
          <v-card dense>
            <v-img src="@/assets/overlayImg.jpg" class width="340">
              <v-row no-gutters>
                <v-col align-self="end">
                  <v-btn style="float:right;" icon @click="overlay = false">
                    <v-icon>mdi-close</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
              <v-row no-gutters align="end">
                <v-spacer></v-spacer>
                <v-col
                  cols="10"
                  style="color:#ffffff;background-color: #18181850;border-radius:15px;"
                  class="pa-7"
                >一体化平台已与多家政府机构及银行部门达成合作协议，只为让您在卖房的过程更加省心，省力</v-col>
                <v-spacer></v-spacer>
              </v-row>

              <v-row no-gutters style="position:absolute;right:0;bottom:0;">
                <v-col>
                  <v-btn outlined color="#ffffff" ripple center @click="goSellFn">点击卖房</v-btn>
                </v-col>
              </v-row>
            </v-img>
          </v-card>
        </v-overlay>
      </div>
      <v-col cols="12">
        <v-form>
          <v-row cols="12" class="pa-6 headerImg">
            <v-col>
              <h3 class="text-center" style="color:#ffffff">安全、高效、便捷，只为给您最优质的服务</h3>
            </v-col>
          </v-row>
          <v-row>
            <v-col
              cols="3"
              align="center"
              justify="center"
              v-for="(item, k) in initeTypeArray"
              :key="k"
              lg="2"
            >
              <v-card
                width="50"
                height="50"
                :color="cardColors[k]"
                style="margin-bottom:2px;"
                @click="itemClick(item)"
              >
                <v-icon
                  v-if="item.name == '云TT'"
                  @click="goCTT()"
                  color="#ffffff"
                  size="50"
                >{{ iconNames[k] }}</v-icon>
                <v-icon v-else color="#ffffff" size="50">{{ iconNames[k] }}</v-icon>
              </v-card>
              <span>{{ item.name }}</span>
            </v-col>

            <v-col cols="3" align="center" justify="center" lg="2">
              <v-card
                width="50"
                height="50"
                color="#8623d6"
                style="margin-bottom:2px;"
                @click="openDialog"
              >
                <v-icon color="#ffffff" size="50">mdi-view-grid-plus</v-icon>
              </v-card>
              <span>更多</span>
            </v-col>
          </v-row>

          <YeWu class="mt-5" />
        </v-form>
      </v-col>
    </v-row>

    <v-dialog v-model="dialog" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>更多</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items>
            <v-btn
              dark
              text
              @click="updateShow = true;showOkBt = true;"
            >编辑</v-btn>
            <v-btn dark text @click="updateOk" v-if="showOkBt">确定</v-btn>
          </v-toolbar-items>
        </v-toolbar>
        <v-list three-line subheader>
          <v-row justify="start">
            <v-col cols="4" md="2">
              <v-checkbox v-model="right1" class="mx-2" label="抵押权" dense @click="selectData1"></v-checkbox>
            </v-col>
            <v-col cols="4" md="2">
              <v-checkbox v-model="right2" class="mx-2" label="用益权" dense></v-checkbox>
            </v-col>
            <v-col cols="4" md="2">
              <v-checkbox v-model="right3" class="mx-2" label="限制权" dense></v-checkbox>
            </v-col>
            <v-col cols="4" md="2">
              <v-checkbox v-model="right4" class="mx-2" label="所有权" dense></v-checkbox>
            </v-col>
          </v-row>
          <v-subheader>我的业务类型</v-subheader>
          <v-list-item>
            <v-row>
              <template v-if="!updateShow">
                <template v-for="(item, k) in typeArray">
                  <v-chip
                    :key="k"
                    v-if="item.show"
                    style="margin:4px;"
                    color="orange"
                    label
                    outlined
                  >{{ item.name }}</v-chip>
                </template>
              </template>

              <template v-if="updateShow">
                <template v-for="(item, k) in typeArray">
                  <v-chip
                    :key="k"
                    v-if="item.show"
                    close
                    style="margin:4px;"
                    color="orange"
                    label
                    outlined
                    @click:close="item.show = !item.show"
                  >{{ item.name }}</v-chip>
                </template>
              </template>
            </v-row>
          </v-list-item>
        </v-list>

        <v-divider></v-divider>

        <v-list three-line subheader>
          <v-subheader>其它业务类型</v-subheader>
          <v-list-item>
            <v-row>
              <template v-if="!updateShow">
                <template v-for="(item, k) in typeArray">
                  <v-chip
                    :key="k"
                    v-if="!item.show"
                    style="margin:4px;"
                    color="primary"
                    label
                    outlined
                  >{{ item.name }}</v-chip>
                </template>
              </template>

              <template v-if="updateShow">
                <template v-for="(item, k) in typeArray">
                  <v-chip
                    :key="k"
                    v-if="!item.show"
                    close
                    close-icon="mdi-check-circle"
                    style="margin:4px;"
                    color="primary"
                    label
                    outlined
                    @click:close="item.show = !item.show"
                  >{{ item.name }}</v-chip>
                </template>
              </template>
            </v-row>
          </v-list-item>
        </v-list>

        <v-snackbar v-model="snackbar" top :timeout="3000" color="cyan darken-2">
          我的业务类型只能是8个~
          <v-btn color="white" text @click="snackbar = false">确定</v-btn>
        </v-snackbar>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import YeWu from "./yewu";
export default {
  components: {
    YeWu
  },
  data() {
    return {
	  right1: false,
	  items1:[
		  {name:'抵押权1',show:true},{name:'抵押权2',show:true},{name:'抵押权3',show:true}
	  ],
	  items2:[
		  {name:'用益权1',show:true},{name:'用益权2',show:true},{name:'用益权3',show:true}
	  ],
	  items3:[
		  {name:'限制权1',show:true},{name:'限制权2',show:true},{name:'限制权3',show:true}
	  ],
	  items4:[
		  {name:'所有权1',show:true},{name:'所有权2',show:true},{name:'所有权3',show:true}
	  ],
      right2: false,
      right3: false,
      right4: false,
      overlay: false,
      roleArrray: [
        {
          role: 1,
          name: "买方"
        },
        {
          role: 2,
          name: "中介"
        }
      ],
      typeArray: [
        {
          name: "云TT",
          show: true
        },
        {
          //name: '期房买卖',
          name: "我的列表",
          show: true,
          fn: () => {
            this.$bit.router.push("/list");
          }
        },
        {
          //name: '期房买卖(含抵押)',
          name: "我要买房",
          show: true,
          fn: () => {
            this.$bit.router.push("/buyer");
          }
        },
        {
          name: "存量房买卖",
          show: true,
          fn: () => {
            this.$bit.router.push("/my-houses", { ywxh: 2011 });
          }
        },
        {
          name: "存量房买卖(含抵押)",
          show: true,
          fn: () => {
            this.$bit.router.push("/my-houses", { ywxh: 2031 });
          }
        }
      ],
      cardColors: [
        "#ecb620",
        "#20c3ec",
        "#4520ec",
        "#d42aeb",
        "#eb2a9b",
        "#eb2a34",
        "#f06e23",
        "#36dd14"
      ],
      iconNames: [
        "mdi-castle",
        "mdi-bank",
        "mdi-factory",
        "mdi-office-building",
        "mdi-store",
        "mdi-warehouse",
        "mdi-water-well",
        "mdi-wardrobe-outline"
      ],
      typeArrayCopy: [],
      initeTypeArray: [],
      updateShow: false,
      dialog: false,
      snackbar: false,
      showOkBt: false
    };
  },
  created() {
    if (localStorage["isToken"] !== undefined) {
      this.$http.get("/v1/user/getSession").then(res => {
        console.log(res);
        //存到vuex
        this.$store.commit("userInfo/set", res);
        console.log(999, this.$store.getters["userInfo/get"]);
        if (res.roles.length > 0) {
          for (let i in res.roles) {
            if (res.roles[i].id === 25 || res.roles[i].id === 26) {
              let addroles = [
                {
                  name: "在建工程抵押",
                  show: true
                },
                {
                  name: "商品现房抵押",
                  show: true
                },
                {
                  name: "二手房纯抵押",
                  show: true
                }
              ];
              this.typeArray = this.typeArray.concat(addroles);
              this.inite();
            }
          }
        } else {
          this.inite();
        }
      });
    }
  },
  async mounted() {
    //弹出绑定单位 勾选菜单或推荐买卖
    if (this.$route.params.firstlogin && +this.$route.params.firstlogin == 1) {
      delete this.$route.params.firstlogin;
      this.$confirm("是否需要注册成为单位管理员?", [
        { text: "暂不需要" },
        {
          text: "好的,去注册",
          onPress: () => {
            this.$router.push("unitregister");
          }
        }
      ]);
    }
  },
  methods: {
	  selectData1(){
		  console.log(this.right1)
		  if(this.right1){
			  this.typeArray=this.typeArray.concat(this.items1)
			  this.inite()
		  }
		  else{
			this.typeArray=this.typeArray.filter(item=>{
				let list=this.items1.map(v=>v.name)
				return !list.includes(item.name)
			})
			this.inite()
		  }
	  },
    inite() {
      this.initeTypeArray = [];
      let num = 0;
      for (let i = 0; this.typeArray.length > i; i++) {
        if (this.typeArray[i].show == true) {
          this.initeTypeArray.push(this.typeArray[i]);
          num++;
        }
        if (num == 7) {
          break;
        }
      }
    },
    closeDialog() {
      this.typeArray = [];

      this.typeArray = JSON.parse(JSON.stringify(this.typeArrayCopy));
      this.inite();
      this.dialog = false;
    },
    openDialog() {
      this.typeArrayCopy = JSON.parse(JSON.stringify(this.typeArray));
      this.dialog = true;
    },
    updateOk() {
      let num = 0;
      for (let i = 0; this.typeArray.length > i; i++) {
        if (this.typeArray[i].show == true) {
          num++;
        }
        if (num > 8) {
          this.snackbar = true;
          return;
        }
      }
      if (num < 8) {
        this.snackbar = true;
        return;
      }
      this.typeArrayCopy = JSON.parse(JSON.stringify(this.typeArray));
      this.updateShow = false;
      this.showOkBt = false;
    },
    goCTT() {
      this.$router.push("ctt");
    },
    itemClick(item) {
      if (item.fn) {
        item.fn();
      }
    },
    goSellFn() {
      this.$bit.router.push("my-houses");
    },
    //测试登录 /v1/user/register
    async signFn(data, grqch) {
      await this.$loading.show();
      await this.$http
        .post("/sys/login/login", data)
        .then(async res => {
          this.$bit.storage.setItem("isToken", res);
          this.$message.success("切换成功,当前登录 " + grqch + "!");
          await this.$loading.hide();
        })
        .catch(err => {
          this.$message.error("切换用户失败,请重试!");
        });
    }
  }
};
</script>
<style scoped>
.headerImg {
  background-image: url(../../assets/home_header_bg.jpg);
  background-repeat: no-repeat; /*   背景略平铺1_1 */
  background-size: 100% 100%; /*   背景略平铺1_2 */
  -moz-background-size: 100% 100%; /*   背景略平铺1_3 */
}
.aaaa {
  color: #36dd14;
}
</style>

