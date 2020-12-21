<template>
  <div class="modules-div">
    <template>
      <div class="modules-content">
        <v-card outlined>
          <span class="headline" style="color: orange;display:block;padding:12px 12px 0px 12px;font-size:18px !important;text-indent:18px;line-height:26px">根据税务部门要求，需如实填写您的配偶及未满18周岁子女信息，否则将承担相应法律责任</span>
          <v-card-actions style="padding-top:0px !important;padding-bottom:0px !important;">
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
          <v-container  v-for="(item, i) in homelist" :key="i" fluid>
            <v-row class="pa-0 ma-0">
                <!-- 成员 -->
                <template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input 
                            disabled 
                            auto-grow 
                            label="全称" 
                            v-model="item.grqch"
                        ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input 
                            disabled 
                            auto-grow 
                            label="证件名称" 
                            v-model="item.zjlb"
                        ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input 
                            disabled 
                            auto-grow 
                            label="证件号码" 
                            v-model="item.zjhm"
                        ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input 
                            disabled 
                            auto-grow 
                            label="电话号码" 
                            v-model="item.lxdh"
                        ></bit-input>
                    </v-col>
                </template>
        </v-row>
          </v-container>
        </v-card>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="90%" min-height="65%" persistent>
      <v-card>
        <v-card-title></v-card-title>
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
    <div @touchmove.prevent class="bit-mask">
		<v-overlay :value="active" class="bit-loading" style="z-index: 9999;" fixed><v-progress-circular indeterminate size="50"></v-progress-circular></v-overlay>
	</div>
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
      showpo:false,
      versionType: window.baseConfig.versionType,
      active:true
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
    }).then(async res=>{
      this.active=false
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
.bit-mask{
		position: relative;
	}
</style>



