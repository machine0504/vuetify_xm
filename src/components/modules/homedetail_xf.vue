<template>
  <div class="modules-div">
    <template>
      <div class="modules-content">
        <v-card outlined>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              class="mx-2"
              fab
              dark
              small
              color="primary"
              @click="openDialog"
              :disabled="!isadd"
            >
              <v-icon dark> mdi-plus </v-icon>
            </v-btn>
          </v-card-actions>
          <v-container>
            <v-row>
              <v-expansion-panels popout focusable>
                <v-expansion-panel v-for="(item, i) in homelist" :key="i">
                  <v-expansion-panel-header>
                    {{ item.grqch }}
                  </v-expansion-panel-header>
                  <v-expansion-panel-content>
                    <v-row>
                      <v-col cols="12" sm="12" md="6" lg="4">
                        <v-text-field
                          dense
                          disabled
                          v-model="item.zjlb"
                          prepend-icon="mdi-podium"
                          label="证件类别"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="12" md="6" lg="4">
                        <v-text-field
                          dense
                          disabled
                          v-model="item.zjhm"
                          prepend-icon="mdi-book-open-outline"
                          label="证件号码"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="12" md="6" lg="4">
                        <v-text-field
                          dense
                          disabled
                          v-model="item.lxdh"
                          prepend-icon="mdi-tablet-android"
                          label="联系电话"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-expansion-panel-content>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-row>
          </v-container>
        </v-card>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="90%" min-height="65%" persistent>
      <v-card>
        <v-card-title>
          <span class="headline" style="color: orange">根据实际情况填写</span>
        </v-card-title>
        <v-container>
          <v-row>
            <v-col cols="12" sm="6" md="4">
              <v-checkbox
                dense
                label="录入未成年子女"
                v-model="addwcn"
              ></v-checkbox>
            </v-col>
          </v-row>
          <v-row v-if="addwcn">
            <wcndata ref="children"></wcndata>
          </v-row>
          <v-row v-if="showpo">
            <v-col cols="12" sm="6" md="4">
              <v-checkbox
                dense
                label="邀请配偶"
                v-model="addpo"
              ></v-checkbox>
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="red darken-1"
            text
            style="font-size: 20px"
            @click="cancel"
          >
            取消
          </v-btn>
          <v-btn
            color="green darken-1"
            text
            style="font-size: 20px"
            @click="submit"
          >
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import wcndata from "../addmyhome/wcndata.vue";
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      homelist: [],
      dialog: false,
      isadd: true,
      addwcn: false,
      addpo: false,
      showpo:false
    };
  },
  props: {
    addmember: {
      type: Boolean,
      default: true,
    },
  },
  components: {
    wcndata,
  },
  async created() {
    await this.$http.post('/family/getSpouseAndChildren',{
      zjhm:this.grInfo.zjhm,
      grqch:this.grInfo.grqch
    }).then(res=>{
      if(res.spouse){
        this.showpo=false
      }
      else{
        this.showpo=true
      }
    })
    this.isadd = this.addmember;
    this.getFamily();
  },
  watch: {
    addmember(nval) {
      this.isadd = nval;
    },
  },
  methods: {
    openDialog() {
      this.dialog = true;
    },
    cancel() {
      this.dialog = false;
    },
    async getFamily() {
      await this.$http
        .post("/organization/management/getAllFamilyMenbers", {
          persons: [
            {
              grqch: this.grInfo.grqch,
              zjlb: this.grInfo.zjlb,
              zjhm: this.grInfo.zjhm,
            },
          ],
        })
        .then((res) => {
          this.homelist = res[0].grs;
        });
    },
    async submit() {
      if (this.addwcn) {
        if (this.addpo) {
          if (this.$refs.children.saveData()) {
            await this.$http
              .post("/family/saveUnderAgeChildren", {
                children: this.$refs.children.children,
              })
              .then((res) => {
                this.dialog = false;
                this.getFamily();
                this.share();
              });
          }
        } else {
          if (this.$refs.children.saveData()) {
            await this.$http
              .post("/family/saveUnderAgeChildren", {
                children: this.$refs.children.children,
              })
              .then((res) => {
                this.dialog = false;
                this.getFamily();
              });
          }
        }
      } else {
        if (this.addpo) {
          this.share();
        } else {
          this.dialog = false;
        }
      }
    },
    async share() {
      let shareConfig = {
        config4: `${this.grInfo.grqch},邀请你加入${
          this.grInfo.dwinfo.dwlb.indexOf("有房家庭") !== -1
            ? "购房家庭和有房家庭"
            : this.grInfo.dwinfo.dwlb
        }
        -
        ${
          this.grInfo.dwinfo.dwqch.indexOf("有房家庭") !== -1
            ? this.grInfo.dwinfo.dwqch.replace("有房家庭", "")
            : this.grInfo.dwinfo.dwqch
        }`,
        config3: `请使用APP应用扫描此二维码`,
      };
      let sessionId = "shareConfig_" + this.$bit.uuid();
      await this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      await this.$loading.hide();
      this.$router.push({
        path:'/share',
        query:{
        share: encodeURIComponent(
          `bitscan/user/joinunit?dwid=${this.grInfo.dwinfo.dwid}&dwqch=${this.grInfo.dwinfo.dwqch}`
        ),
        shareType: sessionId,
      }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
  position: relative;
}
</style>



