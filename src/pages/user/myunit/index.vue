<template>
  <v-container>
    <v-card elevation="12">
      <v-card-title>
        <span class="headline">单位信息管理</span>
      </v-card-title>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field label="单位名称" disabled dense prepend-icon="mdi-domain" :value="dwqch"></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="统一社会信用代码"
                disabled
                dense
                prepend-icon="mdi-badge-account-horizontal-outline"
                :value="zjhm"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" v-if="memberShow">
              <v-text-field label="单位类别" dense prepend-icon="mdi-podium" v-model="dwlb" disabled></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" v-if="memberShow">
              <v-text-field
                label="所属行业"
                dense
                prepend-icon="mdi-book-open-outline"
                v-model="sshy"
                disabled
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" v-if="memberShow">
              <v-text-field label="单位序号" dense prepend-icon="mdi-matrix" v-model="dwxh" disabled></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" v-if="memberShow">
              <v-text-field
                label="发证机关"
                dense
                prepend-icon="mdi-account-tie"
                v-model="fzjg"
                disabled
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <!-- <v-btn color="green" disabled v-if="memberShow">信息修改</v-btn> -->
        <v-btn color="blue darken-1" dark @click="visitMember" v-if="memberShow">邀请成员</v-btn>
      </v-card-actions>
      <v-card-title>
        <span class="headline">单位成员列表</span>
      </v-card-title>
      <v-card-text>
        <v-expansion-panels popout focusable>
          <v-expansion-panel
            v-for="(item,i) in memberData"
            :key="i"
            @click="sureMember(i,item.grxh,item.isadmin)"
          >
            <v-expansion-panel-header>{{item.grqch}}<span v-if="item.isadmin===1">(管理员)</span></v-expansion-panel-header>
            <v-expansion-panel-content>
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.grlb"
                    prepend-icon="mdi-podium"
                    label="个人类别"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.grxh"
                    prepend-icon="mdi-book-open-outline"
                    label="个人序号"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.lxdh"
                    prepend-icon="mdi-tablet-android"
                    label="联系电话"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.zjhm"
                    prepend-icon="mdi-account-outline"
                    label="居民身份证"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" :disabled="disabled" :dark="!disabled" v-if="memberShow" @click="authorRity">权限管理</v-btn>
        <v-btn
          color="red"
          :disabled="disabled"
          @click="detach"
          :dark="!disabled"
          v-if="memberShow"
        >移除成员</v-btn>
        <v-btn color="blue darken-1" dark @click="unbind" v-if="!memberShow">解除绑定</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data: () => {
    return {
      dwqch: "",
      zjhm: "",
      dwlb: "",
      sshy: "",
      dwxh: "",
      fzjg: "",
      //邀请成员
      memberData: [],
      //个人序号
      grxh: "",
      disabled: true,
      index: "",
      //判断是不是单位管理员
      memberShow: true
    };
  },
  async created() {
    this.$http.get('/restGridController/getAllGridData?_code=202007050001').then(res=>{
      console.log(res)
    })
    if (localStorage["isLogin"] !== undefined) {
      await this.$http.get("/v1/user/getSession").then(res => {
        console.log(res);
        if (res.dwinfo !== undefined) {
          this.dwqch = res.dwinfo.dwqch;
          this.zjhm = res.dwinfo.zjhm;
          this.dwlb = res.dwinfo.dwlb;
          this.sshy = res.dwinfo.sshy;
          this.dwxh = res.dwinfo.dwxh;
          this.fzjg = res.dwinfo.fzjg;
          this.$http
            .post("/organization/management/getAllPerson", {})
            .then(res => {
              console.log(res)
              this.memberData = res.rows;
            });
        } else {
          this.$confirm("暂未注册/绑定单位!", [
            {
              text: "前往注册",
              onPress: () => {
                this.$router.replace("/unitregister");
              }
            },
            {
              text: "暂不需要",
              onPress: () => {
                this.$router.replace("/user");
              }
            }
          ]);
        }
        if (res.userinfo.shm === "单位管理员") {
          this.memberShow = true;
        } else {
          this.memberShow = false;
        }
      });
    } else {
      this.$router.push("login");
    }
  },
  methods: {
    //邀请成员
    visitMember() {
      this.$router.replace("/user/visitmember");
    },
    //解除绑定
    unbind() {
      this.$confirm("确认解除单位绑定?", [
        { text: "取消" },
        {
          text: "确认",
          onPress: () => {
            this.$http.get("/v1/user/account/unbindOrg").then(res => {
              this.$router.replace("/user");
            });
          }
        }
      ]);
    },
    //选中成员
    sureMember(i, grxh,isadmin) {
      console.log(isadmin)
      if (this.index !== i&&isadmin!==1) {
        this.disabled = false;
        this.index = i;
        this.grxh = grxh;
      } else {
        this.disabled = true;
        this.index = "";
      }
    },
    //权限管理
    authorRity(){
      this.$router.replace(`/user/myunit/treeview?grxh=${this.grxh}`)
    },
    //移除成员
    async detach() {
      console.log(this.index);
      this.$confirm("确认移除成员?", [
        { text: "取消" },
        {
          text: "确认",
          onPress: () => {
            this.$http
              .post("/organization/management/removeUser", {
                grxh: this.grxh
              })
              .then(res => {
                this.disabled = true;
                let newarr = [];
                newarr.push(this.memberData[this.index]);
                this.memberData = this.memberData.filter(item => {
                  let list = newarr.map(v => v.grxh);
                  return !list.includes(item.grxh);
                });
                // this.index=""
              });
          }
        }
      ]);
    }
  }
};
</script>