<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title title="家庭列表"></bit-title>
    </div>
    <template>
      <div class="modules-content">
        <v-card outlined>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="mx-2" fab dark small color="primary"  @click="openDialog" :disabled="!isadd">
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
          <span class="headline" style="color: orange"
            >请录入未成年子女信息</span
          >
        </v-card-title>
        <v-container>
          <v-row>
            <wcndata ref="children"></wcndata>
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
            提交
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
      isadd:true
    };
  },
  props: {
      addmember:{
          type:Boolean,
          default:true
      }
  },
  components: {
    wcndata,
  },
  created() {
    this.isadd=this.addmember
    this.getFamily();
  },
  watch:{
      addmember(nval){
          this.isadd=nval
      }
  },
  methods: {
    openDialog() {
      this.dialog = true;
    },
    cancel() {
      this.dialog = false;
    },
    getFamily() {
      this.$http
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
      if (this.$refs.children.saveData()) {
        await this.$http
          .post("/family/saveUnderAgeChildren", {
            children: this.$refs.children.children,
          })
          .then((res) => {
            this.dialog = false;
            this.getFamily()
          });
      }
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


