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
              <v-text-field
                label="单位名称"
                disabled
                dense
                prepend-icon="mdi-account-outline"
                :value="dwqch"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="统一社会信用代码"
                disabled
                dense
                prepend-icon="mdi-account-outline"
                :value="zjhm"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="单位类别"
                dense
                prepend-icon="mdi-account-outline"
                v-model="dwlb"
                disabled
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="所属行业"
                dense
                prepend-icon="mdi-account-outline"
                v-model="sshy"
                disabled
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="单位序号"
                dense
                prepend-icon="mdi-account-outline"
                v-model="dwxh"
                disabled
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="发证机关"
                dense
                prepend-icon="mdi-account-outline"
                v-model="fzjg"
                disabled
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="green" disabled>信息修改</v-btn>
        <v-btn color="blue darken-1" dark @click="visitMember">邀请成员</v-btn>
      </v-card-actions>
      <v-card-title>
        <span class="headline">单位成员列表</span>
      </v-card-title>
      <v-card-text>
        <v-expansion-panels popout>
          <v-expansion-panel v-for="(item,i) in memberData" :key="i" @click="sureMember(i,item.grxh)">
            <v-expansion-panel-header>{{item.grqch}}</v-expansion-panel-header>
            <v-expansion-panel-content>
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.grlb"
                    prepend-icon="mdi-account-outline"
                    label="个人类别"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.grxh"
                    prepend-icon="mdi-account-outline"
                    label="个人序号"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    dense
                    disabled
                    v-model="item.lxdh"
                    prepend-icon="mdi-account-outline"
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
        <v-btn color="red" :disabled="disabled" @click="detach" :dark="!disabled">移除成员</v-btn>
        <v-btn color="blue darken-1" dark @click="unbind">解除绑定</v-btn>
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
      grxh:"",
      disabled:true
    };
  },
  async created() {
    if (localStorage["isLogin"] !== undefined) {
      await this.$http.get("/v1/user/getSession").then(res => {
        console.log(res)
        this.dwqch = res.dwinfo.dwqch;
        this.zjhm = res.dwinfo.zjhm;
        this.dwlb = res.dwinfo.dwlb;
        this.sshy = res.dwinfo.sshy;
        this.dwxh = res.dwinfo.dwxh;
        this.fzjg = res.dwinfo.fzjg;
      });
      await this.$http
        .post("/organization/management/getAllPerson", {})
        .then(res => {
          console.log(res);
          this.memberData = res.rows;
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
            this.$http
              .get("/v1/user/account/unbindOrg")
              .then(res => {})
              .catch(err => {});
          }
        }
      ]);
    },
    //选中成员
    sureMember(i,grxh){
      console.log(i)
      this.disabled=false
      this.grxh=grxh
    },
    //移除成员
    detach(){
      this.$http.post('/organization/management/removeUser',{
        grxh:this.grxh
      }).then(res=>{
        console.log(res)
        this.disabled=true
      })
    }
  }
};
</script>