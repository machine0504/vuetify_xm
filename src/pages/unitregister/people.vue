<template>
  <v-container id="content">
    <v-row justify="center">
      <v-btn class="mx-2" fab dark large color="#64B5F6" min-width="100" min-height="100" depressed>
        <v-icon dark x-large>mdi-camera-outline</v-icon>
      </v-btn>
    </v-row>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col>
          <v-select
            v-model="form.dwlb"
            :items="items"
            color="pink"
            label="请选择单位类型*"
            dark
            dense
            :rules="typerules"
            prepend-icon="mdi-podium"
            @change="selectType"
          ></v-select>
        </v-col>
      </v-row>
      <company v-if="company" ref="company"></company>
      <medium v-else-if="medium" ref="medium"></medium>
      <money v-else-if="money" ref="money"></money>
      <government v-else-if="government" ref="government"></government>
      <other v-else-if="other" ref="other"></other>

      <v-row justify="center" align="center">
        <v-checkbox
          v-model="checkbox"
          :rules="[v => !!v || 'You must agree to continue!']"
          required
          dark
          color="green"
        >
          <template v-slot:label>
            <div @click.stop>
              是否同意?
              <a href="javascript:;" @click.stop="terms = true">一体化平台协议</a>
            </div>
          </template>
        </v-checkbox>
      </v-row>
    </v-form>
    <v-row justify="center">
      <big style="color:#ffffff">*为必填项</big>
    </v-row>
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
  </v-container>
</template>
<script>
import company from "./components/company";
import medium from "./components/medium";
import money from "./components/money";
import government from "./components/government";
import other from "./components/other";
export default {
  data() {
    const defaultForm = Object.freeze({
      dwlb: "",
      zjlb: ""
    });
    return {
      form: Object.assign({}, defaultForm),
      card: "",
      dwqch: "",
      checkbox: false,
      terms: false,
      valid: true,
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.`,
      items: ["开发企业", "中介机构", "金融机构", "政府单位", "其他"],
      typerules: [v => !!v || "单位名称不能为空"],
      company: false,
      medium: false,
      money: false,
      government: false,
      other: false
    };
  },
  components: {
    company,
    medium,
    money,
    government,
    other
  },
  methods: {
    goPage() {
      if (this.$refs.form.validate()) {
        if (this.company) {
          this.$http
            .post("/organization/register", {
              dwlb: this.items[0],
              dwqch: this.$refs.company.name,
              zjlb: this.$refs.company.zjlb,
              zjhm: this.$refs.company.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        } else if (this.medium) {
          this.$http
            .post("/organization/register", {
              dwlb: this.items[1],
              dwqch: this.$refs.medium.name,
              zjlb: this.$refs.medium.zjlb,
              zjhm: this.$refs.medium.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        } else if (this.money) {
          this.$http
            .post("/organization/register", {
              dwlb: this.items[2],
              dwqch: this.$refs.money.name,
              zjlb: this.$refs.money.zjlb,
              zjhm: this.$refs.money.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        } else if (this.government) {
          this.$http
            .post("/organization/register", {
              dwlb: this.items[3],
              dwqch: this.$refs.government.name,
              zjlb: this.$refs.government.zjlb,
              zjhm: this.$refs.government.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        } else {
          this.$http
            .post("/organization/register", {
              dwlb: this.items[4],
              dwqch: this.$refs.other.name,
              zjlb: this.$refs.other.zjlb,
              zjhm: this.$refs.other.card
            })
            .then(res => {
              this.$router.replace("/index");
            })
            .catch(err => {
              console.log(err);
            });
        }
      }
    },
    selectType(e) {
      switch (e) {
        case "开发企业":
          this.company = true;
          this.medium = false;
          this.money = false;
          this.government = false;
          this.other = false;
          break;
        case "中介机构":
          this.medium = true;
          this.company = false;
          this.money = false;
          this.government = false;
          this.other = false;
          break;
        case "金融机构":
          this.money = true;
          this.company = false;
          this.medium = false;
          this.government = false;
          this.other = false;
          break;
        case "政府单位":
          this.government = true;
          this.company = false;
          this.medium = false;
          this.money = false;
          this.other = false;
          break;
        case "其他":
          this.other = true;
          this.company = false;
          this.medium = false;
          this.money = false;
          this.government = false;
          break;
      }
    }
  }
};
</script>
<style scoped>
</style>