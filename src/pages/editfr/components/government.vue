<template>
  <v-row>
    <v-col cols="12">
      <span style="color: orange">请输入单位全称和统一社会信用代码</span>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        label="单位名称"
        color="#9575cd"
        v-model="name"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        label="统一社会信用代码"
        color="#9575cd"
        v-model="card"
        :rules="rules"
      ></v-text-field>
    </v-col>
    <v-col cols="12" style="display: flex; justify-content: flex-end">
      <v-btn
        class="search-btn mb-1 ml-2 mt-1"
        large
        color="primary"
        @click="selectCont"
      >
        <v-icon
          size="20"
          style="width: 10px; margin-top: 4px; margin-right: 6px"
          >mdi-magnify</v-icon
        >
        搜索
      </v-btn>
    </v-col>
    <template v-if="listShow">
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-account"
          label="法定代表人名称"
          color="#9575cd"
          v-model="person"
          :rules="rules"
          disabled
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-textarea
          dense
          prepend-icon="mdi-map-marker"
          label="通讯地址"
          color="#9575cd"
          v-model="txdz"
          :rules="rules"
          auto-grow
          rows="1"
          disabled
        ></v-textarea>
      </v-col>
    </template>
  </v-row>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      rules: [(v) => !!v || "不能为空"],
      name: "",
      zjlb: "统一社会信用代码",
      card: "",
      person: "",
      txdz: "",
      //
      listShow: false,
    };
  },
  methods: {
    async selectCont() {
      if (this.name === "") {
        this.$confirm("单位全称不能为空.014MDX", [
          {
            text: "知道了",
          },
        ]);
      } else {
        if (this.card === "") {
          this.$confirm("统一社会信用代码不能为空.014MDX", [
            {
              text: "知道了",
            },
          ]);
        } else {
          try {
            await this.$http
              .post(`/adiAllPost/dsj-bb-sydwxzjg`, {
                //adiAllPost/dsj-bb-xzjgxxcx 行政机关
                //adiAllPost/dsj-bb-sydwxx 事业单位
                //adiAllPost/dsj-bb-sydwxzjg 行政机关、事业单位统一接口
                name: this.name,
                tyshxydm: this.card,
              })
              .then((res) => {
                if (
                  !res.multiThreadResponses[1].YWXX
                  // (JSON.stringify(res.multiThreadResponses[0]) == "{}" &&JSON.stringify(res.multiThreadResponses[1]) == "{}")||((!res.multiThreadResponses[0].adi_trackValue)&&(!res.multiThreadResponses[1].adi_trackValue))
                ) {
                  this.$confirm("未搜索到单位信息.014MDX", [
                    {
                      text: "知道了",
                      onPress: () => {
                        this.$router.push('/index')
                      }
                    }
                  ]);
                } else {
                  res.multiThreadResponses.forEach((v) => {
                    if (v.YWXX) {
                      this.name = v.YWXX.JGMC;
                      this.card = v.YWXX.TYSHXYDM;
                      this.person = v.YWXX.FZR;
                      this.txdz = v.YWXX.JGDZ;
                      this.listShow = true;
                      this.$emit("alldata", this.listShow);
                    }
                  });
                }
              })
              .catch((e) => {
                this.$confirm("未搜索到单位信息.014MDX", [
                  {
                    text: "知道了",
                    onPress: () => {
                      this.$router.push('/index')
                    },
                  },
                ]);
              });
          } catch (e) {
            this.listShow = true;
            this.$emit("alldata", this.listShow);
          }
        }
      }
    },
  },
};
</script>