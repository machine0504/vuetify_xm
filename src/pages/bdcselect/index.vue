<template>
  <v-container>
    <v-form lazy-validation v-model="valid" ref="form" v-if="show">
      <v-row>
        <v-col cols="12" sm="6" md="4">
          <v-text-field
            label="请输入不动产权证号"
            outlined
            dense
            v-model="qzh"
            hint="例如:苏(2021)盐城市不动产权第00001号"
            persistent-hint
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" md="4">
          <v-text-field
            label="请输入不动产单元号"
            outlined
            dense
            v-model="hdjdydm"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" md="4">
          <v-text-field
            label="请输入坐落"
            outlined
            dense
            v-model="zl"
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
            查询
          </v-btn>
        </v-col>
      </v-row>
    </v-form>
    <v-card class="wrap" v-if="!show">
      <div class="card-div">
        <img src="../../assets/bdcselect.png" alt="" height="100" width="100" />
      </div>
      <div class="card-span">
        <span style="display: block; font-size: 18px; font-weight: 500"
          >该证书在盐城市不动产登记库中真实存在</span
        >
        <span style="display: block; font-size: 14px; color: #d9d9d9"
          >请仔细核对扫描证书信息与登记库中信息是否一致</span
        >
      </div>
      <div class="card-cont">
        <div style="title">
          <span
            style="
              color: #5fc5d5;
              display: block;
              height: 40px;
              line-height: 40px;
              margin-left: 2.5%;
            "
            >{{ qzh }}</span
          >
        </div>
        <table class="table" cellspacing="0" cellpadding="0">
          <tr>
            <td class="zd">房屋性质</td>
            <td class="val">{{ fwxz }}</td>
          </tr>
          <tr>
            <td class="zd">房屋用途</td>
            <td class="val">{{ fwyt }}</td>
          </tr>
          <tr>
            <td class="zd">建筑面积</td>
            <td class="val">{{ jzmj }}㎡</td>
          </tr>
          <tr>
            <td class="zd">房屋结构</td>
            <td class="val">{{ fwjg }}</td>
          </tr>
          <tr>
            <td class="zd">用地面积</td>
            <td class="val">{{ ydmj }}</td>
          </tr>
          <tr>
            <td class="zd">土地用途</td>
            <td class="val">{{ tdyt }}</td>
          </tr>
          <tr>
            <td class="zd">抵押状态</td>
            <td class="val">{{ dyzt }}</td>
          </tr>
          <tr>
            <td class="zd">坐落</td>
            <td class="val">{{ zl }}</td>
          </tr>
          <tr>
            <td class="zd">不动产单元号</td>
            <td class="val">{{ hdjdydm }}</td>
          </tr>
          <tr>
            <td class="zd">查封状态</td>
            <td class="val">{{ cfzt }}</td>
          </tr>
        </table>
      </div>
    </v-card>
  </v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {
      valid: true,
      rules: [(v) => !!v || "不能为空"],
      hdjdydm: "",
      zl: "",
      qzh: "",
      fwxz: "",
      fwyt: "",
      jzmj: "",
      fwjg: "",
      ydmj: "",
      tdyt: "",
      dyzt: "",
      cfzt: "",
      show: true,
    };
  },
  methods: {
    selectCont() {
      if(this.qzh == ''&&this.hdjdydm== ''&&this.zl == ''){
        this.$message.error('请至少先填写一个查询条件!')
        return false
      }
      if (this.$refs.form.validate()) {
        this.$http
          .post("/query/business/bdc/fwqsxx", {
            bdcdyh: this.hdjdydm,
            zl:this.zl,
            bdcqzh:this.qzh
          },{ errorHandle: false })
          .then((res) => {
            if (res) {
              this.show = false;
              this.qzh = res.djywzmzshm ? res.djywzmzshm : this.qzh;
              this.fwxz = res.fwxz ? res.fwxz : this.fwxz;
              this.fwyt = res.ghyt ? res.ghyt : this.fwyt;
              this.jzmj = res.jzmj ? res.jzmj : this.jzmj;
              this.fwjg = res.fwjg ? res.fwjg : this.fwjg;
              this.ydmj = res.dydtmj ? res.dydtmj : this.ydmj;
              this.tdyt = res.tdyt ? res.tdyt : this.tdyt;
              this.dyzt = res.dyzt ? res.dyzt : this.dyzt;
              this.zl = res.zl ? res.zl : this.zl;
              this.hdjdydm = res.hdjdydm ? res.hdjdydm : this.hdjdydm;
              this.cfzt = res.cfzt ? res.cfzt : this.cfzt;
            } else {
              this.$confirm("未查询到相关结果", [
                {
                  text: "知道了",
                },
              ]);
            }
          })
          .catch((err) => {
            this.$confirm("未查询到相关结果", [
              {
                text: "知道了",
              },
            ]);
          });
      }
    },
  },
};
</script>
<style scoped>
.wrap {
  background: #f3f3f3;
}
.card-div {
  width: 100%;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.card-span {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 20px;
}
.card-cont {
  width: 95%;
  margin: 2.5%;
  background-color: #fff;
}
.table {
  border: 1px solid gray;
  width: 95%;
  margin: 0 2.5%;
}
.table tr {
  height: 60px;
  width: 100%;
}
.table td {
  border: 1px solid gray;
}
.zd {
  width: 30%;
  text-align: center;
  background-color: #f3f4f6;
  font-weight: 500;
  color: #000;
}
.val {
  width: 70%;
  text-align: center;
  font-weight: 500;
  color: #000;
}
</style>