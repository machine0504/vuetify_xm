<template>
  <div class="pa-3">
    <template>
      <div class="modules-div">
        <div class="bit-title">
          <bit-title title="房屋信息"></bit-title>
        </div>
        <div class="modules-content">
          <v-card outlined>
            <v-card-text class="pa-2 pb-3">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="权利人" v-model="houseInfo.grqch"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="坐落" v-model="houseInfo.zl"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="建筑面积(㎡)" v-model="houseInfo.jzmj"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input auto-grow label="水户号" v-model="water"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input auto-grow label="电户号" v-model="electricity"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input auto-grow label="气户号" v-model="gas"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('宝鸡')!=-1">
                  <bit-input auto-grow label="供暖户号" v-model="heating"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('宝鸡')==-1">
                  <bit-input auto-grow label="有线电视户号" v-model="tv"></bit-input>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </div>
      </div>
    </template>

    <div class="modules-div">
      <div class="btn-div">
        <v-row justify="center">
          <template>
            <v-col cols="12" sm="8" md="4" lg="2">
              <v-btn class="mt-3" x-large block color="primary" @click="submit">保存</v-btn>
            </v-col>
          </template>
        </v-row>
      </div>
    </div>

  </div>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      water: "",
      electricity: "",
      gas: "",
      heating: '',
      tv: "",
      houseInfo: {},
    }
  },
  async mounted() {

  },
  async created() {
    this.getHouseInfo();
  },
  methods: {
    async getHouseInfo() {
      let keyword = {};
      keyword.hdjdydm = this.$route.query.hdjdydm;
      //获取水电气户号
      await this.$http.post('/houseInput/queryLdghzh', { "hdjdydm": this.$route.query.hdjdydm }).then(async res => {
        if (res.ldgh) {
          for (let i = 0; i < res.ldgh.length; i++) {
            if (res.ldgh[i].type == "water") {
              this.water = res.ldgh[i].accountNo;
            }
            if (res.ldgh[i].type == "electricity") {
              this.electricity = res.ldgh[i].accountNo;
            }
            if (res.ldgh[i].type == "heating") {
              this.heating = res.ldgh[i].accountNo;
            }
            if (res.ldgh[i].type == "gas") {
              this.gas = res.ldgh[i].accountNo;
            }
            if (res.ldgh[i].type == "tv") {
              this.tv = res.ldgh[i].accountNo;
            }
          }
        }
      })
      //获取户信息
      await this.$http.post('/v2/business/bdc/house/list', { bdcdyh: this.$route.query.hdjdydm, grqch: this.grInfo.dwinfo ? this.grInfo.dwinfo.dwqch : this.grInfo.grqch, zjhm: this.grInfo.dwinfo ? this.grInfo.dwinfo.zjhm : this.grInfo.zjhm }).then(async res => {
        if (res[0]) {
          this.houseInfo = res[0];
        }
      })
    },
    async submit() {
      let data = {};
      data.h = this.houseInfo;
      data.ldgh = [];
      data.ldgh.push({ "type": "water", accountNo: this.water });
      data.ldgh.push({ "type": "electricity", accountNo: this.electricity });
      data.ldgh.push({ "type": "gas", accountNo: this.gas });
      data.ldgh.push({ "type": "heating", accountNo: this.heating });
      data.ldgh.push({ "type": "tv", accountNo: this.tv });
      await this.$http.post('/houseInput/saveLdghzh', data).then(async res => {
        this.$message.success('保存成功!');
      })
    }
  }

}
</script>
<style lang="scss" scoped>
</style>
