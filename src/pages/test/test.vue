<template>
  <div>
    <bit-select label="省" :items="provinceData" v-model="provinceValue" item-text="name" item-value="name" @change="selectProvince"></bit-select>
    <bit-select label="市" :items="cityData" v-model="cityVaule" item-text="name" item-value="name" @change="selectCity"></bit-select>
    <bit-select label="区" :items="areaData" v-model="areaValue"></bit-select>
    <v-btn class="px-3" x-large block color="primary" @click="test">提交</v-btn>
  </div>
</template>

<script>
	import provinceList from '@/common/address';
  export default {
    data () {
        return {
          aaa:'',
          provinceData:[],
          provinceValue:null,
          cityData:[],
          cityVaule:null,
          areaData:[],
          areaValue:null,
        }
    },
    created() {
      this.initeAddress();
    },
    methods: {
      selectProvince(item){
        console.log("selectProvince");
        console.log(item);
        this.cityData = [];
        this.cityVaule = null;
        this.areaData = [];
        this.areaValue = null;
        console.log("provinceData3333");
        console.log(this.provinceData);
        for(let i = 0; this.provinceData.length > i; i++){
          if(this.provinceData[i].name == item){
              this.cityData = this.provinceData[i].cityList;
          }
        }
        this.cityVaule = this.cityData[0].name;
      },
      selectCity(item){
        console.log("selectCity");
        console.log(item);
        console.log("this.cityData");
        console.log(this.cityData);
        this.areaData = [];
        for(let i = 0; this.cityData.length > i; i++){
          if(this.cityData[i].name == item){
              this.areaData = this.cityData[i].areaList;
          }
        }
        if(!this.areaData[0]){
          this.areaData[0] = item;
        }
        this.areaValue = this.areaData[0];
      },
      initeAddress(){
        this.provinceData = provinceList.provinceList;
        console.log("provinceData");
        console.log(this.provinceData);
        this.cityData = this.provinceData[0].cityList;
        console.log("cityData");
        console.log(this.cityData);
        this.areaData = this.cityData[0].areaList;
        console.log("areaData");
        console.log(this.areaData);

      },
      test(){
        console.log("test===========");
        console.log("provinceValue");
        console.log(this.provinceValue);
        console.log("cityVaule");
        console.log(this.cityVaule);
        console.log("areaValue");
        console.log(this.areaValue);
      },
    }
  }
</script>