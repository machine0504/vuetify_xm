<template>
  <v-container fluid>
    <v-card outlined :disabled="!editAble">
      <div class="l">
        <span class="stripe"></span>
        <span class="title-text">
          <span>如实申报家庭住房套数承诺书</span>
        </span>
      </div>
      <v-card-text class="text--primary" style="padding-bottom:0">
        <div
          style="text-indent:20px;"
        >应税务部门要求,在本平台交易的房屋买卖双方,须如实申报交易时现有的家庭住房套数,税务部门将根据买卖双方房屋套数核定应缴税率。</div>
        <div
          style="text-indent:20px;"
        >本人承诺：本人填报的家庭住房套数真实无误,如不属实,愿意接受税务部门根据《中华人民共和国税收征收管理法》等有关法律法规的规定给予处理。</div>
        <div style="text-indent:20px;" v-if="grData.grlb==='出让方'">卖方家庭住房套数申报（登记在本人、配偶名下的住房,含本次出售的房屋）</div>
        <div style="text-indent:20px;" v-else>买方家庭住房套数申报（登记在本人、配偶名下的住房,含本次购买的房屋）</div>
      </v-card-text>
      <v-card-actions v-if="grData.grlb==='出让方'">
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <v-radio-group v-model="radioGroup" dense @change="changdeData">
                <v-radio label="唯一"></v-radio>
                <v-radio label="非唯一"></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>
        </v-container>
      </v-card-actions>
      <v-card-actions v-else>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <v-radio-group v-model="radioGroup1" dense @change="changdeData">
                <v-radio label="1套"></v-radio>
                <v-radio label="2套"></v-radio>
                <v-radio label="3套及以上"></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>
        </v-container>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      radioGroup: 0,
      radioGroup1: 0,
      grData: {},
    };
  },
  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    editAble: {
      type: Boolean,
      default: true,
    },
  },
  async created() {
    this.grData = this.data;
  },
  watch: {
    data(nVal, oVal) {
      this.grData = nVal;
    },
  },
  methods: {
    changdeData(e) {
      if (e === 1) {
        this.grData.yd_wyzfcn = 1;
      } else {
        this.grData.yd_wyzfcn = 0;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.l {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex: 1;
  margin-left: 16px;
  .title-text {
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 44px;
  }
  .stripe {
    display: inline-block;
    width: 6px;
    min-width: 6px;
    height: 22px;
    background-color: #f0ad4e;
    margin-right: 8px;
  }
}
</style>