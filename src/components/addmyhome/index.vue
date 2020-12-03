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
          提交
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
      isdialog: false,
    };
  },
  props: {
    dialog: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    wcndata,
  },
  watch: {
    dialog(nval, oval) {
      this.isdialog = nval;
      console.log(456, this.isdialog);
    },
  },
  created() {
    this.isdialog = this.dialog;
    console.log(123, this.isdialog);
  },
  methods: {
    cancel() {
      this.isdialog = false;
      this.$emit("cancel", this.isdialog);
    },
    submit() {
      //this.isdialog = false;
      if (this.addwcn) {
        if (this.$refs.children.saveData()) {
          console.log(this.$refs.children.children);
          this.isdialog = false;
          this.$emit('shareType',0)
        }
      } else {
          this.isdialog = false;
          this.$emit('shareType',0)
      }
      //this.$emit('shareType',0)
      // if(this.addwcn===false&&this.addpo===false&&this.visitpo===false){
      //     //直接分享给共有人
      //     this.$emit('shareType',0)
      // }
      // else if(this.addwcn&&this.addpo===false&&this.visitpo===false){
      //     //添加未成年子女信息,无配偶,然后分享给共有人
      //     this.$emit('shareType',1)
      // }
      // else if(this.addwcn===false&&this.addpo&&this.visitpo===false){
      //     //配偶为权利人,不录入未成年子女信息
      //     this.$emit('shareType',2)
      // }
      // else if(this.addwcn===false&&this.addpo===false&&this.visitpo){
      //     //配偶不为权利人,不录入未成年子女信息,邀请配偶
      //     this.$emit('shareType',3)
      // }
      // else if(this.addwcn&&this.addpo===false&&this.visitpo){
      //     //配偶不为权利人,录入未成年子女信息,邀请配偶
      //     this.$emit('shareType',4)
      // }
    },
  },
};
</script>