<template>
  <v-row class="pa-0 ma-0">
    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
      <bit-select
        label="省"
        :items="provinceData"
        item-text="name"
        item-value="name"
        @change="selectProvince(zjjg.lxs)"
        v-model="zjjg.lxs"
        :disabled="!edit"
      ></bit-select>
    </v-col>
    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
      <bit-select
        label="市"
        :items="cityData"
        item-text="name"
        item-value="name"
        @change="selectCity(zjjg.lxshi)"
        v-model="zjjg.lxshi"
        :disabled="!edit"
      ></bit-select>
    </v-col>
    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
      <bit-select
        label="区县"
        :items="areaData"
        item-text=""
        item-value=""
        v-model="zjjg.lxqx"
        :disabled="!edit"
        @change="selectLxqx(zjjg.lxqx)"
      ></bit-select>
    </v-col>
  </v-row>
</template>
<script>
import provinceList from "@/common/address";
import { formRules } from "@/common/validate-rules.js";
export default {
  components: {},
  data() {
    return {
      formRules,
      provinceData: [],
      cityData: [],
      areaData: [],
      zjjg: {
        lxs: "",
        lxshi: "",
        lxqx: "",
      },
    };
  },
  props: {
    area: {
      type: Object,
      default: () => {
        return {};
      },
    },
    edit:{
      type:Boolean,
      default:false
    }
  },
  watch: {},
  mounted() {
    this.provinceData = provinceList.provinceList;
    this.zjjg.lxs = this.area.lxs;
    this.zjjg.lxshi = this.area.lxshi;
    this.zjjg.lxqx = this.area.lxqx;
  },
  methods: {
    selectProvince(provinceValue) {
        if(!this.area.lxs){
          this.cityData = [];
          this.zjjg.lxshi = null;
          this.areaData = [];
          this.zjjg.lxqx = null;
          for (let i = 0; this.provinceData.length > i; i++) {
            if (this.provinceData[i].name == provinceValue) {
              this.cityData = this.provinceData[i].cityList;
            }
          }
          this.zjjg.lxshi = this.cityData[0].name;
          this.selectCity(this.cityData[0].name);
        }else{
          for (let i = 0; this.provinceData.length > i; i++) {
            if (this.provinceData[i].name == provinceValue) {
              this.cityData = this.provinceData[i].cityList;
            }
          }
          // this.selectCity(this.zjjg.lxqx)
        }
    },
    selectCity(cityVaule) {
      if(!this.area.lxshi){
        this.areaData = [];
        for (let i = 0; this.cityData.length > i; i++) {
          if (this.cityData[i].name == cityVaule) {
            this.areaData = this.cityData[i].areaList;
          }
        }
        if (this.areaData.length > 0) {
          if (this.areaData[0]) {
            this.selectLxqx(this.areaData[0]);
          } else {
            this.selectLxqx(cityVaule);
          }
        }
      }else{
        for (let i = 0; this.cityData.length > i; i++) {
          if (this.cityData[i].name == cityVaule) {
            this.areaData = this.cityData[i].areaList;
          }
        }
        // this.selectCity(this.zjjg.lxqx)
      }
    },
    selectLxqx(lxqxVaule) {
        this.zjjg.lxqx = lxqxVaule;
        this.$emit('areaData',this.zjjg)
    },
  },
};
</script>