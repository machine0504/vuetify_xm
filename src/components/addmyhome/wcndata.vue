<template>
  <v-container fluid>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-card class="mx-auto" elevation="12" max-width="1200">
        <div v-for="(item, i) in children" :key="i">
          <v-container>
            <v-row>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="姓名"
                  :rules="formrules.namerules"
                  v-model="item.grqch"
                ></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="居民身份证"
                  :rules="formrules.cardrules"
                  v-model="item.zjhm"
                  :autoGrow="true"
                ></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="联系电话"
                  :rules="formrules.mobilerules"
                  v-model="item.lxdh"
                ></bit-input>
              </v-col>
            </v-row>
          </v-container>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn dark color="green" fab x-small @click="addwcn">
              <v-icon size="28">mdi-plus</v-icon>
            </v-btn>
            <v-btn dark color="red" fab x-small @click="deletewcn(i)">
              <v-icon size="28">mdi-minus</v-icon>
            </v-btn>
          </v-card-actions>
        </div>
      </v-card>
      <!-- <v-btn
        @click="saveData"
        color="primary"
        style="
          width: 60%;
          height: 40px;
          margin: 30px 20%;
          color: #fff;
          font-size: 18px;
        "
        >保存</v-btn
      > -->
    </v-form>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valid: true,
      children: [
        {
          grqch: "",
          zjhm: "",
          lxdh: "",
        },
      ],
      formrules: {
        namerules: [(v) => !!v || "姓名不能为空"],
        mobilerules: [
          (v) => !!v || "联系电话不能为空",
          (v) => /^1[3456789]\d{9}$/.test(v) || "联系电话格式不正确",
        ],
        cardrules: [
          (v) => !!v || "居民身份证不能为空",
          (v) =>
            /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
            "居民身份证格式不正确",
        ],
      },
    };
  },
  created() {
    this.children.forEach((v) => {
      v.lxdh = JSON.parse(localStorage.getItem("_userinfo")).lxdh;
    });
  },
  watch: {
    children(val) {
      this.children.forEach((v) => {
        v.lxdh = JSON.parse(localStorage.getItem("_userinfo")).lxdh;
      });
    },
  },
  methods: {
    addwcn() {
      this.children.push({
        grqch: "",
        zjhm: "",
        lxdh: "",
      });
    },
    deletewcn(i) {
      if (this.children.length > 1) {
        this.children.splice(i, 1);
        console.log(this.children);
      } else {
        this.$confirm("不能再少了!", [
          {
            text: "知道了",
          },
        ]);
      }
    },
    saveData() {
      if (this.$refs.form.validate()) {
          return true
        // this.$http.post("/family/saveUnderAgeChildren", {
        //     children: this.children,
        //   })
        //   .then((res) => {
        //     if (res) {
        //       this.$confirm("保存成功!", [
        //         {
        //           text: "知道了",
        //           onPress:()=>{
        //               this.$router.replace('/user/myunit')
        //           }
        //         },
        //       ]);
        //     }
        //   });
      }else{
          return false
      }
    },
  },
};
</script>