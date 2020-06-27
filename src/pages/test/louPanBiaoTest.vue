<template>
  <v-container>
    <v-container style="text-align: center;">
        <v-container no-gutters>
          <v-row   align="center" justify="center"  cols="12" style="background-color: #e0e3e6;border: solid 1px #d1d4d6;">北京市天安去步行街大小区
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
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
          <v-row cols="12" style="margin-bottom:-15px;">
              <v-col cols="3" style="border: solid 1px #d1d4d6;">楼层</v-col>
              <!-- 左右滑動事件 -->
              
                <v-col  cols="9" style="border: solid 1px #d1d4d6;">{{danyuanIndex + 1}}单元</v-col>
              
          </v-row>
          </v-touch>
        </v-container>
        <v-container no-gutters style="height: 270px; overflow-y: scroll;overflow-x: hidden;">
          <v-row cols="12" style="border: solid 1px #d1d4d6;" no-gutters>
            <v-col cols="3" style="border: solid 1px #d1d;">
              <v-col style="border: solid 1px #d1d4d6;">aa</v-col>
              <v-col style="border: solid 1px #d1d4d6;">aa</v-col>
              <v-col style="border: solid 1px #d1d4d6;">aa</v-col>
              <v-col style="border: solid 1px #d1d4d6;">aa</v-col>
              <v-col style="border: solid 1px #d1d4d6;">aa</v-col>
              <v-col style="border: solid 1px #d1d4d6;">aa</v-col>
            </v-col>
            <v-col cols="9" style="border: solid 1px #d1d4d6;" class="chaoChu">
              <v-col>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
              </v-col>
              <v-col>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
              </v-col>
              <v-col>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
                <div class="chaoChu_col" cols="3" style="">
                  <v-card justify="center"  align="center" v-ripple="{ center: true,class: `${rippleColor}--text` }">111</v-card>
                </div>
              </v-col>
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
      danyuanIndex:0,
      chooseHdjdydm:'',
      listData:[
        {
          c:[
            {
              "ch": 7,
              "h":[
                  {"hh":"0701","choose":false,hdjdydm: "dyh00000001"},
                  {"hh":"0702","choose":false,hdjdydm: "dyh00000002"},
                  {"hh":"0703","choose":false,hdjdydm: "dyh00000003"}
                ],
            },
            {
              "ch": 6,
              "h":[
                  {"hh":"0601","choose":false,hdjdydm: "dyh00000004"},
                  {"hh":"0602","choose":false,hdjdydm: "dyh00000005"},
                  {"hh":"0603","choose":false,hdjdydm: "dyh00000006"}
                ],
            },
            {
              "ch": 5,
              "h":[
                  {"hh":"0501","choose":false,hdjdydm: "dyh00000007"},
                  {"hh":"0502","choose":false,hdjdydm: "dyh00000008"},
                  {"hh":"0503","choose":false,hdjdydm: "dyh00000009"},
                  {"hh":"0504","choose":false,hdjdydm: "dyh000000010"},
                  {"hh":"0505","choose":false,hdjdydm: "dyh000000011"},
                  {"hh":"0506","choose":false,hdjdydm: "dyh000000012"},
                ],
            },
            {
              "ch": 4,
              "h":[
                  {"hh":"0401","choose":false,hdjdydm: "dyh000000013"},
                  {"hh":"0402","choose":false,hdjdydm: "dyh000000014"},
                  {"hh":"0403","choose":false,hdjdydm: "dyh000000015"}
                ],
            },
            {
              "ch": 3,
              "h":[
                  {"hh":"0301","choose":false,hdjdydm: "dyh000000016"},
                  {"hh":"0302","choose":false,hdjdydm: "dyh000000017"},
                  {"hh":"0303","choose":false,hdjdydm: "dyh000000018"}
                ],
            },
            {
              "ch": 2,
              "h":[
                  {"hh":"0201","choose":false,hdjdydm: "dyh000000019"},
                  {"hh":"0202","choose":false,hdjdydm: "dyh000000020"},
                  {"hh":"0203","choose":false,hdjdydm: "dyh000000021"}
                ],
            },
            {
              "ch": 1,
              "h":[
                  {"hh":"0101","choose":false,hdjdydm: "dyh000000022"},
                  {"hh":"0102","choose":false,hdjdydm: "dyh000000023"},
                  {"hh":"0103","choose":false,hdjdydm: "dyh000000024"}
                ],
            }
          ],
        },
        {
          c:[
            {
              "ch": 7,
              "h":[
                  {"hh":"0701","choose":false,hdjdydm: "dyh000000025"},
                  {"hh":"0702","choose":false,hdjdydm: "dyh000000026"},
                  {"hh":"0703","choose":false,hdjdydm: "dyh000000027"}
                ],
            },
            {
              "ch": 6,
              "h":[
                  {"hh":"0601","choose":false,hdjdydm: "dyh000000028"},
                  {"hh":"0602","choose":false,hdjdydm: "dyh000000029"},
                  {"hh":"0603","choose":false,hdjdydm: "dyh000000030"},
                  {"hh":"0604","choose":false,hdjdydm: "dyh000000031"},
                ],
            },
            {
              "ch": 5,
              "h":[
                  {"hh":"0501","choose":false,hdjdydm: "dyh000000032"},
                  {"hh":"0502","choose":false,hdjdydm: "dyh000000033"},
                  {"hh":"0503","choose":false,hdjdydm: "dyh000000034"},
                  {"hh":"0504","choose":false,hdjdydm: "dyh000000035"},
                  {"hh":"0505","choose":false,hdjdydm: "dyh000000036"},
                  {"hh":"0506","choose":false,hdjdydm: "dyh000000037"},
                ],
            },
            {
              "ch": 4,
              "h":[
                  {"hh":"0401","choose":false,hdjdydm: "dyh000000038"},
                  {"hh":"0402","choose":false,hdjdydm: "dyh000000039"},
                  {"hh":"0403","choose":false,hdjdydm: "dyh000000040"}
                ],
            },
            {
              "ch": 3,
              "h":[
                  {"hh":"0301","choose":false,hdjdydm: "dyh000000041"},
                  {"hh":"0302","choose":false,hdjdydm: "dyh000000042"},
                  {"hh":"0303","choose":false,hdjdydm: "dyh000000043"}
                ],
            },
            {
              "ch": 2,
              "h":[
                  {"hh":"0201","choose":false,hdjdydm: "dyh000000044"},
                  {"hh":"0202","choose":false,hdjdydm: "dyh000000045"},
                  {"hh":"0203","choose":false,hdjdydm: "dyh000000046"}
                ],
            },
            {
              "ch": 1,
              "h":[
                  {"hh":"0101","choose":false,hdjdydm: "dyh000000047"},
                  {"hh":"0102","choose":false,hdjdydm: "dyh000000048"},
                  {"hh":"0103","choose":false,hdjdydm: "dyh000000049"}
                ],
            }
          ],
        },
        {
          c:[
            {
              "ch": 7,
              "h":[
                  {"hh":"0701","choose":false},
                  {"hh":"0702","choose":false},
                  {"hh":"0703","choose":false},
                  {"hh":"0704","choose":false}
                ],
            },
            {
              "ch": 6,
              "h":[
                  {"hh":"0601","choose":false},
                  {"hh":"0602","choose":false}
                ],
            },
            {
              "ch": 5,
              "h":[
                  {"hh":"0501","choose":false},
                  {"hh":"0502","choose":false},
                  {"hh":"0503","choose":false},
                  {"hh":"0504","choose":false},
                  {"hh":"0505","choose":false},
                  {"hh":"0506","choose":false},
                ],
            },
            {
              "ch": 4,
              "h":[
                  {"hh":"0401","choose":false},
                  {"hh":"0402","choose":false},
                  {"hh":"0403","choose":false}
                ],
            },
            {
              "ch": 3,
              "h":[
                  {"hh":"0301","choose":false},
                  {"hh":"0302","choose":false},
                  {"hh":"0303","choose":false}
                ],
            },
            {
              "ch": 2,
              "h":[
                  {"hh":"0201","choose":false},
                  {"hh":"0202","choose":false},
                  {"hh":"0203","choose":false}
                ],
            },
            {
              "ch": 1,
              "h":[
                  {"hh":"0101","choose":false},
                  {"hh":"0102","choose":false},
                  {"hh":"0103","choose":false}
                ],
            }
          ],
        },
      ],
      ifChangeDanyuan:true,
      rippleColor:'primary',
      value:'',
      aa: '1',
      bb: '2',
      items: ['1', '2', '3', '4'],
    };
  },
  created() {
    // this.$http.get("/businesslpb/getlpb").then(res => {
    //   this.listData = res.zh1[0].dy;
    // });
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
      this.chooseHdjdydm = Hdjdydm;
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
 