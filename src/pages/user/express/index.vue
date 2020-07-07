<template>
  <v-container>
    <v-timeline dense>
      <v-timeline-item v-for="(item,i) in emsData" :key="i" :color="i===0?'#FFA726':'#9E9E9E'" :icon="i===0?'mdi-account-check':'mdi-car-pickup'" fill-dot>
        <template v-slot:opposite>
          <span>Tus eu perfecto</span>
        </template>
        <v-card class="elevation-6">
          <v-card-title>{{item.acceptTime}}</v-card-title>
          <v-card-text>{{item.acceptAddress}}:{{item.remark}}</v-card-text>
        </v-card>
      </v-timeline-item>
    </v-timeline>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
        emsData:[]
    };
  },
  created() {
      this.$http.post('/ems/query/status',{

      }).then(res=>{
          console.log(res)
          this.emsData=res.ems.reverse()
      })
  }
};
</script>