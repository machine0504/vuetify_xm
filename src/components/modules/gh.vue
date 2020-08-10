<template>
  <v-container fluid>
    <v-card outlined>
      <v-card-title style="color:#F0AD4E">水 电 气 有线电视联动过户</v-card-title>
      <v-card-text class="text--primary" style="padding-bottom:0">
        <div
          style="text-indent:20px;"
        >应税务部门要求,在本平台交易的房屋买卖双方,须如实申报交易时现有的家庭住房套数,税务部门将根据买卖双方房屋套数核定应缴税率。</div>
        <div
          style="text-indent:20px;"
        >本人承诺：本人填报的家庭住房套数真实无误,如不属实,愿意接受税务部门根据《中华人民共和国税收征收管理法》等有关法律法规的规定给予处理。</div>
        <div style="text-indent:20px;">卖方家庭住房套数申报（登记在本人、配偶名下的住房,含本次购买的房屋）</div>
      </v-card-text>
      <v-card-actions>
        <v-radio-group v-model="radioGroup" dense>
          <v-radio v-for="n in 3" :key="n" :label="n===3?'3套及以上':`${n}套`" :value="n"></v-radio>
        </v-radio-group>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
    data(){
        return{
            radioGroup:1
        }
    }
}
</script>