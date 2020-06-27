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
                  <v-btn outlined color="#ffffff" ripple center>点击卖房</v-btn>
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
              md="2"
            >
              <v-card width="40" height="40" :color="cardColors[k]" style="margin-bottom:2px;">
                <v-icon
                  v-if="item.name == '云TT'"
                  @click="goCTT()"
                  color="#ffffff"
                  size="40"
                >{{ iconNames[k] }}</v-icon>
				<v-icon
				  v-if="item.name == '商品房买卖(含抵押)'"
				  @click="goFn('/houses',{ywxh:2031})"
				  color="#ffffff"
				  size="40"
				>{{ iconNames[k] }}</v-icon>
                <v-icon v-else color="#ffffff" size="40">{{ iconNames[k] }}</v-icon>
              </v-card>
              <span class="icon-text">{{ item.name }}</span>
            </v-col>

            <v-col cols="3" align="center" justify="center" md="2">
              <v-card
                width="40"
                height="40"
                color="#9E9E9E"
                style="margin-bottom:2px;"
                @click="openDialog"
              >
                <v-icon color="#ffffff" size="40">mdi-view-grid-plus</v-icon>
              </v-card>
              <span style="font-size:14px">更多</span>
            </v-col>
          </v-row>
          <!-- <v-row justify="center" v-if="expanArray.length>0">
            <v-expansion-panels focusable>
              <v-expansion-panel v-for="(item,i) in 1" :key="i">
                <v-expansion-panel-header>展开更多选项</v-expansion-panel-header>
                <v-expansion-panel-content class="expan">
                  <v-row>
                    <v-col
                      cols="3"
                      align="center"
                      justify="center"
                      v-for="(item, k) in expanArray"
                      :key="k"
                      md="2"
                    >
                      <v-card
                        width="40"
                        height="40"
                        :color="cardColors[k]"
                        style="margin-bottom:2px;"
                      >
                        <v-icon color="#ffffff" size="40">{{ iconNames[k] }}</v-icon>
                      </v-card>
                      <span class="icon-text">{{ item.name }}</span>
                    </v-col>
                  </v-row>
                </v-expansion-panel-content>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-row>-->

          <YeWu class="mt-5" />
        </v-form>
      </v-col>
    </v-row>
    <v-dialog v-model="dialog" fullscreen hide-overlay transition="fab-transition">
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon large>mdi-chevron-left</v-icon>
          </v-btn>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-list three-line subheader>
          <v-row justify="start" class="wrap">
            <v-col cols="3" xs="3">
              <v-checkbox v-model="right1" class="mx-2" label="抵押权" @change="selectData1" dense></v-checkbox>
            </v-col>
            <v-col cols="3" xs="3">
              <v-checkbox v-model="right2" class="mx-2" label="用益权" @change="selectData2" dense></v-checkbox>
            </v-col>
            <v-col cols="3" xs="3">
              <v-checkbox v-model="right3" class="mx-2" label="限制权" @change="selectData3" dense></v-checkbox>
            </v-col>
            <v-col cols="3" xs="3">
              <v-checkbox v-model="right4" class="mx-2" label="所有权" @change="selectData4" dense></v-checkbox>
            </v-col>
          </v-row>
          <v-row align="center">
            <v-subheader>我的业务类型</v-subheader>
            <!-- <v-btn dark  @click="updateShow = true;showOkBt = true;" small color="primary">编辑</v-btn>
            <v-btn dark  @click="updateOk" v-if="showOkBt" small color="#009688">确定</v-btn>-->
          </v-row>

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
                    @click:close="deleteIcon(k)"
                  >{{ item.name }}</v-chip>
                </template>
              </template>
            </v-row>
          </v-list-item>
        </v-list>

        <v-divider></v-divider>

        <!-- <v-list three-line subheader>
          <v-subheader>其它业务类型</v-subheader>
          <v-list-item>
            <v-row>
              <template v-if="!updateShow">
                <template v-for="(item, k) in deleteArray">
                  <v-chip
                    :key="k"
                    v-if="item.show"
                    style="margin:4px;"
                    color="primary"
                    label
                    outlined
                  >{{ item.name }}</v-chip>
                </template>
              </template>
              <template v-if="updateShow">
                <template v-for="(item, k) in deleteArray">
                  <v-chip
                    :key="k"
                    v-if="item.show"
                    close
                    close-icon="mdi-check-circle"
                    style="margin:4px;"
                    color="primary"
                    label
                    outlined
                    @click:close="addIcon(k)"
                  >{{ item.name }}</v-chip>
                </template>
              </template>
            </v-row>
          </v-list-item>
        </v-list>-->
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import YeWu from "./yewu";
import { addExpandArray, deleteExpandArray, selectExpandArray } from "./array";
export default {
  components: {
    YeWu
  },
  data() {
    return {
      items1: [
        { name: "抵押权1", show: true },
        { name: "抵押权2", show: true },
        { name: "抵押权3", show: true }
      ],
      items2: [
        { name: "用益权1", show: true },
        { name: "用益权2", show: true },
        { name: "用益权3", show: true }
      ],
      items3: [
        { name: "限制权1", show: true },
        { name: "限制权2", show: true },
        { name: "限制权3", show: true }
      ],
      items4: [
        { name: "所有权1", show: true },
        { name: "所有权2", show: true },
        { name: "所有权3", show: true }
      ],
      right1:
        localStorage["menu"] !== undefined
          ? Boolean(JSON.parse(localStorage["menu"]).right1)
          : false,
      right2:
        localStorage["menu"] !== undefined
          ? Boolean(JSON.parse(localStorage["menu"]).right2)
          : false,
      right3:
        localStorage["menu"] !== undefined
          ? Boolean(JSON.parse(localStorage["menu"]).right3)
          : false,
      right4:
        localStorage["menu"] !== undefined
          ? Boolean(JSON.parse(localStorage["menu"]).right4)
          : false,
      //用户ID
      dlzh: "",
      //是否展开面板
      expanShow: true,
      //扩展面板数据
      expanArray: [],
      //删除的图标
      deleteArray: [],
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
        // {
        //   name: "存量房买卖",
        //   show: true
        // },
        // {
        //   name: "存量房买卖(含抵押)",
        //   show: true
        // },
        // {
        //   name: "商品房买卖(含抵押)",
        //   show: true
        // }
      ],
      cardColors: [
        "#ecb620",
        "#20c3ec",
        "#4520ec",
        "#4520ec",
        "#d42aeb",
        "#d42aeb",
        "#eb2a9b",
        "#eb2a9b",
        "#eb2a9b",
        "#eb2a9b",
        "#eb2a34",
        "#eb2a34",
        "#f06e23",
        "#f06e23",
        "#36dd14",
        "#36dd14",
        "#26A69A",
        "#26A69A",
        "#26A69A",
        "#26A69A",
      ],
      iconNames: [
        "mdi-castle",
        "mdi-bank",
        "mdi-factory",
        "mdi-factory",
        "mdi-office-building",
        "mdi-office-building",
        "mdi-store",
        "mdi-store",
        "mdi-store",
        "mdi-store",
        "mdi-warehouse",
        "mdi-warehouse",
        "mdi-water-well",
        "mdi-water-well",
        "mdi-wardrobe-outline",
        "mdi-wardrobe-outline",
        "mdi-floppy",
        "mdi-floppy",
        "mdi-floppy",
        "mdi-floppy",
      ],
      initeTypeArray: [],
      updateShow: false,
      dialog: false,
      showOkBt: false
    };
  },
  created() {
    //console.log(Boolean(JSON.parse(localStorage['menu']).right1))
    if (localStorage["isToken"] !== undefined) {
      this.$http.get("/v1/user/getSession").then(res => {
        console.log(res);
        //存到vuex
        this.$store.commit("userInfo/set", res);
        if (res.roles.length > 0) {
          for (let i in res.roles) {
            //角色 开发企业
            if (res.roles[i].id === 25 || res.roles[i].id === 26) {
              let addroles = [
                // {
                //   name: "在建工程抵押",
                //   show: true
                // },
                // {
                //   name: "商品现房抵押",
                //   show: true
                // },
                // {
                //   name: "二手房纯抵押",
                //   show: true
                // }
                {
                  name: "变更",
                  show: true
                },
				{
				  name: "商品房买卖(含抵押)",
				  show: true
				},
                {
                  name: "在建工程抵押",
                  show: true
                },
                {
                  name: "在建工程抵押注销",
                  show: true
                },
                {
                  name: "期房出租",
                  show: true
                },
                {
                  name: "期房撤租",
                  show: true
                },
                {
                  name: "现售许可新建",
                  show: true
                },
                {
                  name: "现售许可注销",
                  show: true
                },
                {
                  name: "首次登记",
                  show: true
                },
                {
                  name: "注销登记",
                  show: true
                },
                {
                  name: "卖现房",
                  show: true
                },
                {
                  name: "撤现房",
                  show: true
                },
                {
                  name: "现房抵押",
                  show: true
                },
                {
                  name: "现房抵押注销",
                  show: true
                },
                {
                  name: "现房出租",
                  show: true
                },
                {
                  name: "现房撤租",
                  show: true
                },
                {
                  name: "卖抵期房",
                  show: true
                },
                {
                  name: "撤卖抵期房",
                  show: true
                },
                {
                  name: "卖抵现房",
                  show: true
                },
                {
                  name: "撤卖抵现房",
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
        this.dlzh = res.userinfo.dlzh;
        if (this.dlzh !== localStorage["dlzh"]) {
          this.right1 = true;
          this.right2 = true;
          this.right3 = true;
          this.right4 = true;
          let menu = {
            right1: this.right1,
            right2: this.right2,
            right3: this.right3,
            right4: this.right4
          };
          localStorage["dlzh"] = this.dlzh;
          localStorage["menu"] = JSON.stringify(menu);
          this.selectData1();
          this.selectData2();
          this.selectData3();
          this.selectData4();
        } else {
          let menu = {
            right1: this.right1,
            right2: this.right2,
            right3: this.right3,
            right4: this.right4
          };
          localStorage["dlzh"] = this.dlzh;
          localStorage["menu"] = JSON.stringify(menu);
          this.selectData1();
          this.selectData2();
          this.selectData3();
          this.selectData4();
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
    selectData1() {
      if (this.right1) {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.concat(this.items1);
        this.inite();
      } else {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.filter(item => {
          let list = this.items1.map(v => v.name);
          return !list.includes(item.name);
        });
        if (this.expanArray.length > 0) {
          this.expanArray = this.expanArray.filter(item => {
            let list = this.items1.map(v => v.name);
            return !list.includes(item.name);
          });
        }
        this.inite();
      }
    },
    selectData2() {
      if (this.right2) {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.concat(this.items2);
        this.inite();
      } else {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.filter(item => {
          let list = this.items2.map(v => v.name);
          return !list.includes(item.name);
        });
        if (this.expanArray.length > 0) {
          this.expanArray = this.expanArray.filter(item => {
            let list = this.items2.map(v => v.name);
            return !list.includes(item.name);
          });
        }
        this.inite();
      }
    },
    selectData3() {
      if (this.right3) {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.concat(this.items3);
        this.inite();
      } else {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.filter(item => {
          let list = this.items3.map(v => v.name);
          return !list.includes(item.name);
        });
        if (this.expanArray.length > 0) {
          this.expanArray = this.expanArray.filter(item => {
            let list = this.items3.map(v => v.name);
            return !list.includes(item.name);
          });
        }
        this.inite();
      }
    },
    selectData4() {
      //console.log('ss')
      if (this.right4) {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.concat(this.items4);
        this.inite();
      } else {
        let menu = {
          right1: this.right1,
          right2: this.right2,
          right3: this.right3,
          right4: this.right4
        };
        localStorage["menu"] = JSON.stringify(menu);
        this.typeArray = this.typeArray.filter(item => {
          let list = this.items4.map(v => v.name);
          return !list.includes(item.name);
        });
        if (this.expanArray.length > 0) {
          this.expanArray = this.expanArray.filter(item => {
            let list = this.items4.map(v => v.name);
            return !list.includes(item.name);
          });
        }
        this.inite();
      }
    },
    inite() {
      if (document.body.clientWidth > 960) {
        if (this.typeArray.length > 11) {
          this.expanArray = [];
        }
      } else {
        if (this.typeArray.length > 7) {
          this.expanArray = [];
        }
      }
      for (let i in this.typeArray) {
        if (document.body.clientWidth > 960) {
          if (i > 10) {
            this.expanArray.push(this.typeArray[i]);
          }
        } else {
          if (i > 6) {
            this.expanArray.push(this.typeArray[i]);
          }
        }
      }
      this.initeTypeArray = [];
      let num = 0;
      for (let i = 0; this.typeArray.length > i; i++) {
        if (this.typeArray[i].show == true) {
          this.initeTypeArray.push(this.typeArray[i]);
          num++;
        }
        // if (document.body.clientWidth > 960) {
        //   if (num == 11) {
        //     break;
        //   }
        // } else {
        //   if (num == 7) {
        //     break;
        //   }
        // }
      }
    },
    closeDialog() {
      this.dialog = false;
    },
    openDialog() {
      this.dialog = true;
    },
    updateOk() {
      this.updateShow = false;
      this.showOkBt = false;
    },
    //删除图标
    // deleteIcon(k){
    //   this.deleteArray.push(this.typeArray[k])
    //   this.typeArray=this.typeArray.filter(item=>{
    //     if(this.typeArray[k].name!==item.name){
    //       return true
    //     }
    //   })
    //   this.inite()
    // },
    //添加图标
    // addIcon(k){
    //   this.typeArray.push(this.deleteArray[k])
    //   this.deleteArray=this.deleteArray.filter(item=>{
    //     if(this.deleteArray[k].name!==item.name){
    //       return true
    //     }
    //   })
    //   this.inite()
    // },
    goCTT() {
      this.$router.push("ctt");
    },
    goFn(path, data) {
      this.$bit.router.push(path, data);
    }
  }
};
</script>
<style lang="scss">
.headerImg {
  background-image: url(../../assets/home_header_bg.jpg);
  background-repeat: no-repeat; /*   背景略平铺1_1 */
  background-size: 100% 100%; /*   背景略平铺1_2 */
  -moz-background-size: 100% 100%; /*   背景略平铺1_3 */
}
.aaaa {
  color: #36dd14;
}
.icon-text {
  overflow: hidden; /*自动隐藏文字*/
  text-overflow: ellipsis; /*文字隐藏后添加省略号*/
  white-space: nowrap; /*强制不换行*/
  width: 100%;
  display: inline-block;
  font-size: 14px;
}
.expan {
  .v-expansion-panel-content__wrap {
    padding-right: 12px;
    padding-left: 12px;
  }
}
.wrap {
  .col {
    padding: 0;
  }
}
</style>

