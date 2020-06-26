<template>
  <v-container>
    <v-container style="text-align: center;">
        <v-container no-gutters>
          <!-- <v-row   align="center" justify="center"  cols="12" style="background-color: #e0e3e6;border: solid 1px #d1d4d6;">北京市天安去步行街大小区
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
          单元</v-row> -->
          <v-row  class="pa-2" align="center" justify="center"  cols="12" style="background-color: #e0e3e6;border: solid 1px #d1d4d6;">
            {{ZXH}}幢
          </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12" style="margin-bottom:-15px;border: solid 1px #d1d4d6;">
              <v-col cols="3" style="border: solid 1px #d1d4d6;">楼层</v-col>
              <!-- 左右滑動事件 -->
                <v-col cols="2" style="border-bottom: solid 1px #d1d4d6;border-left: solid 1px #d1d4d6;">
                  <!-- <small>1/3</small> -->
                  <v-icon @click="reduce" color="#111">mdi-format-horizontal-align-left</v-icon>
                </v-col>
                <v-col cols="5" style="border-bottom: solid 1px #d1d4d6;">{{danyuanIndex + 1}}单元</v-col>
                <v-col cols="2" style="border-bottom: solid 1px #d1d4d6;">
                  <!-- <v-icon color="#111">mdi-fast-forward</v-icon> -->
                  <v-icon @click="add" color="#111">mdi-format-horizontal-align-right</v-icon>
                </v-col>
          </v-row>
          </v-touch>
        </v-container>
        <v-container no-gutters style="height: 270px; overflow-y: scroll;overflow-x: hidden;">
          <v-touch v-on:swipeleft="add2" v-on:swiperight="reduce2">
            <v-row cols="12"  style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in listData[danyuanIndex].c" :key="index1" :class="index1 == 0 ? 'topClass':''">
              <v-col cols="3" style="border-bottom: solid 1px #d1d4d6;border-left: solid 1px #d1d4d6;border-right: solid 1px #d1d4d6;">{{items1.ch}}层</v-col>
              <v-col cols="9" style="border-bottom: solid 1px #d1d4d6;border-left: solid 1px #d1d4d6;"  class="chaoChu" @touchend="changeDanyuan($event)" @scroll="listScroll($event)">
                <div class="chaoChu_col" cols="3" style=""  v-for="(items2,index2) in items1.h" :key="index2">
                  <!-- <v-card @click="chooseFangHao(danyuanIndex,index1,index2)" :class="items2.choose == true?'choosedFang':''" v-ripple="{ center: true,class: `${rippleColor}--text` }">{{items2.hh}}</v-card> -->
                  <v-card @click="chooseFangHao2(items2.hdjdydm)" :class="items2.hdjdydm == chooseHdjdydm?'choosedFang':''" v-ripple="{ center: true,class: `${rippleColor}--text` }">{{items2.hh}}</v-card>
                </div>
              </v-col>
            </v-row>
          </v-touch>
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
      danyuanIndex:0,
      chooseHdjdydm:'',
      listData:[
        {
          c:[
              {
                "ch": 0,
                "h":[
                    {"hh":"0000","choose":false,hdjdydm: "000000000000"},
                  ],
              }
          ],
        }
      ],
      ifChangeDanyuan:true,
      rippleColor:'primary',
      value:'',
      aa: '1',
      bb: '2',
      items: ['1', '2', '3', '4'],
      ZXH:null,
      ywxh:null,
    };
  },
  created() {
    console.log("query=====");
    console.log(this.$route.query);
    this.ZXH = this.$route.query.zxh;
    this.ywxh = this.$route.query.ywxh;
    this.$http.get("/businesslpb/getlpb?zxh=" + this.ZXH).then(res => {
      this.listData = res.zh1[0].dy;
    });
  },
  async mounted() { 

  },
  methods: {
    listScroll($event) {               
      var _this = this                 
      this.ifChangeDanyuan = false;
      if ((parseInt($event.target.clientWidth) + parseInt($event.target.scrollLeft)) === parseInt($event.target.scrollWidth)) 
      {                  
        this.ifChangeDanyuan = true;
        // this.add();              
      }   
      if (parseInt($event.target.scrollLeft) === 0) 
      {                  
        this.ifChangeDanyuan = true; 
        // this.reduce();              
      }           
    },
    changeDanyuan($event){
        
        // console.log($event.changedTouches[0].screenX - $event.changedTouches[0].screenY)
        let num = $event.changedTouches[0].screenX - $event.changedTouches[0].screenY;
        if(num > 0 && this.ifChangeDanyuan == true){
          this.reduce();
        }
        if(num < 0 && this.ifChangeDanyuan == true){
          this.add();
        }
        this.ifChangeDanyuan = true;
    },
    add2($event){

    },
    reduce2(){
        console.log("reduce2")
    },
    add(){
      if( (this.danyuanIndex + 1) == this.listData.length){
        this.danyuanIndex = 0;
      }else{
        this.danyuanIndex++;
      }
    },
    reduce(){
      if( this.danyuanIndex == 0){
        this.danyuanIndex = this.listData.length - 1;
      }else{
        this.danyuanIndex--;
      }
    },
    test(){

    },
    chooseFangHao(index0,index1,index2){//多選
      this.listData[index0].c[index1].h[index2].choose = !this.listData[index0].c[index1].h[index2].choose;
    },
    chooseFangHao2(Hdjdydm){//單選
      // this.chooseHdjdydm = Hdjdydm;//顏色改變
            this.$router.push({
              path: "/apply",
              query: {
                ywxh: this.ywxh,
                hdjdydm: Hdjdydm
              }
            });
    },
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
.topClass{
  margin-top:-15px;
}
.choosedFang{
  background-color: #1684eb;
}
</style>
 