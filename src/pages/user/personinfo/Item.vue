<template>
  <!-- 显示的数据源 -->
  <div class="virtualList-item">
    <v-row>
      <v-col cols="12" style="padding: 0px !important">
        <v-card elevation="4" style="display: flex; margin-bottom: 8px">
          <div
            style="
              width: 30%;
              display: flex;
              justify-content: center;
              align-items: center;
            "
          >
            <v-checkbox
              style="margin: 0px"
              :label="source.unitName"
              color="primary"
              :value="source.unitName"
              dense
              v-model="checkval"
              @change="select_dw(index)"
            ></v-checkbox>
          </div>
          <div style="width: 70%">
            <v-row v-for="(val, k) in source.infos" :key="k">
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="姓名"
                  auto-grow
                  :value="val.personName"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="证件类别"
                  auto-grow
                  :value="val.paperworkType"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="证件号码"
                  auto-grow
                  :value="val.paperworkNumber"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="联系电话"
                  auto-grow
                  :value="val.phoneNumber"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="联系地址"
                  auto-grow
                  :value="val.address"
                  disabled
                ></bit-input>
              </v-col>
            </v-row>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'item-component',
  data(){
    return{
        checkval:''
    }
  },
  props: {
    index: {
      // 每一行的索引
      type: Number,
    },
    //source就是items中的每一条数据，items是从接口接到的数据（这里items是一个数组，数组中的每个元素是一个对象，每个对象有id、title两个属性）
    source: {
      type: Object,
      default: () => {},
    },
  },
  created(){
    
  },
  methods: {
    //选中单位
    select_dw(i) {
      console.log(i, this.checkval)
    },
  },
}
</script>
