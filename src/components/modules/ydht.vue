<template>
    <v-card outlined>
      <!-- <v-card-title style="color:#F0AD4E">合同信息</v-card-title> -->
      <bit-title title="收款信息" style="margin-left:16px"></bit-title>
      <v-form>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="资金监管金额" suffix="元"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <!-- <bit-input auto-grow label="资金监管银行名称"></bit-input> -->
              <bit-select auto-grow label="资金监管银行名称" v-model="jgyh" :items="items"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <!-- <bit-input auto-grow label="收款方姓名" v-model="grData.grqch"></bit-input> -->
              <bit-select auto-grow label="收款方姓名" :items="nitems" v-model="name"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="收款方银行卡号"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="收款方开户银行"></bit-input>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
    </v-card>
</template>
<script>
export default {
  data() {
    return {
      jgyh: "建设银行",
      items: ["建设银行", "工商银行"],
      grData: [],
      nitems: [],
      name:''
    };
  },
  props: {
    item: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  created() {
    this.grData = this.item;
    this.grData.forEach(v=>{
      if(v.grlb==='出让方'){
        this.nitems.push(v.grqch)
      }
    })
    if(this.nitems.length>0){
      this.name=this.nitems[0]
    }
  },
  watch: {
    data(nVal, oVal) {
      this.grData = nVal;
    },
  },
};
</script>