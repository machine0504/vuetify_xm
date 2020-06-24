<template>
  <v-container>
    <v-container style="text-align: center;">
        <v-row  align="center" justify="center"  cols="12" style="background-color: #e0e3e6;border: solid 1px #d1d4d6;">北京市天安去步行街大小区
        <v-select
          style="max-width:30px;"
          :items="items"
          dense
          v-model="aa"
          append-icon=""
        ></v-select>
        幢
        <v-select
          style="max-width:30px;"
          :items="items"
          dense
          v-model="bb"
          append-icon=""
        ></v-select>
        单元</v-row>
        <v-row cols="12">
            <v-col cols="2" style="border: solid 1px #d1d4d6;">楼层</v-col>
            <v-col cols="10" style="border: solid 1px #d1d4d6;">房号</v-col>
        </v-row>
        <v-row cols="12">
            <v-col cols="2" style="border: solid 1px #d1d4d6;">5层</v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0501</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0502</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0503</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0504</v-card></v-col>
        </v-row>
        <div cols="12" class="chaoChu">
            <div class="chaoChu_col" cols="2" style="border: solid 1px #d1d4d6;">4层</div>
            <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0401</v-card></div>
            <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0402</v-card></div>
            <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0402</v-card></div>
            <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0402</v-card></div>
            <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0402</v-card></div>
            <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0402</v-card></div>

            <!-- <v-col class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0403</v-card></v-col>
            <v-col class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0404</v-card></v-col>
            <v-col class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0405</v-card></v-col>
            <v-col class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0406</v-card></v-col>
            <v-col class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0407</v-card></v-col>
            <v-col class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0408</v-card></v-col> -->
        </div>
        <v-row cols="12">
            <v-col cols="2" style="border: solid 1px #d1d4d6;">3层</v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0301</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0302</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0303</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0304</v-card></v-col>
        </v-row>
        <v-row cols="12">
            <v-col cols="2" style="border: solid 1px #d1d4d6;">2层</v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0201</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0202</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0203</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0204</v-card></v-col>
        </v-row>
        <v-row cols="12">
            <v-col cols="2" style="border: solid 1px #d1d4d6;">1层</v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0101</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0102</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0103</v-card></v-col>
            <v-col style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0104</v-card></v-col>
        </v-row>
    </v-container>


    <v-container style="text-align: center;">
        <v-container no-gutters>
          <v-row  align="center" justify="center"  cols="12" style="background-color: #e0e3e6;border: solid 1px #d1d4d6;">北京市天安去步行街大小区
          <v-select
            style="max-width:30px;"
            :items="items"
            dense
            v-model="aa"
            append-icon=""
          ></v-select>
          幢
          <v-select
            style="max-width:30px;"
            :items="items"
            dense
            v-model="bb"
            append-icon=""
          ></v-select>
          单元</v-row>
          <v-row cols="12" style="margin-bottom:-15px;">
              <v-col cols="2" style="border: solid 1px #d1d4d6;">楼层</v-col>
              <v-col cols="10" style="border: solid 1px #d1d4d6;">房号</v-col>
          </v-row>
        </v-container>
        <v-container no-gutters style="height: 300px; overflow-y: scroll;overflow-x: hidden;">
            <v-row cols="12"  style="border: solid 1px #d1d4d6;margin-top:-15px;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">7层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0701</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0702</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0703</v-card></div>
                </v-col>
            </v-row>
            <v-row cols="12"  style="border: solid 1px #d1d4d6;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">6层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0601</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0602</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0603</v-card></div>
                </v-col>
            </v-row>
            <v-row cols="12"  style="border: solid 1px #d1d4d6;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">5层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0501</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0502</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0503</v-card></div>
                </v-col>
            </v-row>
            <v-row cols="12"  style="border: solid 1px #d1d4d6;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">4层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0401</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0402</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0403</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0404</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0405</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0406</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0407</v-card></div>
                </v-col>
            </v-row>
            <v-row cols="12"  style="border: solid 1px #d1d4d6;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">3层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0301</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0302</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0303</v-card></div>
                </v-col>
            </v-row>
            <v-row cols="12"  style="border: solid 1px #d1d4d6;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">2层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0201</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0202</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0203</v-card></div>
                </v-col>
            </v-row>
            <v-row cols="12"  style="border: solid 1px #d1d4d6;">
                <v-col cols="2" style="border: solid 1px #d1d4d6;">1层</v-col>
                <v-col cols="10" style="border: solid 1px #d1d4d6;"  class="chaoChu">
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0101</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0102</v-card></div>
                  <div class="chaoChu_col" cols="3" style="border: solid 1px #d1d4d6;"><v-card v-ripple="{ center: true,class: `${rippleColor}--text` }">0103</v-card></div>
                </v-col>
            </v-row>
        </v-container>

    </v-container>
  </v-container>


</template>
<script>

export default {
  components: {
    
  },
  data() {
    return {
      rippleColor:'primary',
      value:'',
      aa: '1',
      bb: '2',
      items: ['1', '2', '3', '4'],
    };
  },
  created() {

  },
  async mounted() {

  },
  methods: {
    test(){

    }
  }
};
</script>
<style scoped>
.aaa{
  color:#007ae1;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}
.chaoChu{
  white-space: nowrap;
  overflow-x: scroll;
}
.chaoChu_col{
  display:inline-block;
  width: 80px;
  margin-right: 10px;
}
</style>
 