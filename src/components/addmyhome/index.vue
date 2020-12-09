<template>
  <v-dialog v-model="isdialog" max-width="90%" min-height="65%" persistent>
    <v-card>
      <v-card-title>
        <span class="headline" style="color: orange"
          >请根据实际情况,据实填写</span
        >
      </v-card-title>
      <v-container>
        <v-row>
          <v-col cols="12" sm="6" md="4">
            <v-checkbox
              v-model="addwcn"
              dense
              label="录入未成年子女"
            ></v-checkbox>
          </v-col>
          <wcndata v-if="addwcn" ref="children"></wcndata>
        </v-row>
        <hr />
        <v-row v-if="showpo">
          <v-col cols="12" sm="6" md="4">
            <v-checkbox v-model="addpo" dense label="邀请配偶"></v-checkbox>
          </v-col>
        </v-row>
      </v-container>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          color="red darken-1"
          text
          @click="cancel"
          style="font-size: 20px"
        >
          取消
        </v-btn>
        <v-btn
          color="green darken-1"
          text
          @click="submit"
          style="font-size: 20px"
        >
          确认
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script>
import wcndata from "./wcndata.vue";
export default {
  data() {
    return {
      addwcn: true,
      addpo: false,
      showpo:false,
      isdialog: false,
      yd_data: [],
    };
  },
  props: {
    dialog: {
      type: Boolean,
      default: false,
    },
    yd_gr: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  components: {
    wcndata,
  },
  watch: {
    dialog(nval, oval) {
      this.isdialog = nval;
    },
    yd_gr(nval, oval) {
      this.yd_data = nval;
    },
  },
  created() {
    this.isdialog = this.dialog;
    this.yd_data = this.yd_gr;
    //只有一个卖方
    if(this.yd_data.length===4){
        this.showpo=true
    }
    else{
        this.showpo=false
    }
  },
  methods: {
    cancel() {
      this.isdialog = false;
      this.$emit("cancel", this.isdialog);
    },
    async submit() {
      if (this.addwcn) {
        if (this.$refs.children.saveData()) {
          await this.$http
            .post("/family/saveUnderAgeChildren", {
              children: this.$refs.children.children,
            })
            .then((res) => {
              this.isdialog = false;
              this.$emit("cancel", this.isdialog);
              this.$emit("shareType", this.addpo);
            });
        }
      } else {
        this.isdialog = false;
        this.$emit("cancel", this.isdialog);
        this.$emit("shareType", this.addpo);
      }
    },
  },
};
</script>