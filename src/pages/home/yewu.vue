<template>
  <v-layout align-center justify-center>
      <v-col>
          <p>业务信息</p>
          <v-row>
            <v-col cols="12" sm="6">
                <v-text-field label="业务名称" v-model="yeWu_name" placeholder="" outlined disabled></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
                <v-text-field label="业务编号" v-model="yeWu_code" placeholder="" outlined disabled></v-text-field>
            </v-col>
          </v-row>

          <p>流程信息</p>
            <v-stepper v-model="e6" vertical>
              <v-stepper-step :complete="e6 > 1" step="1">
                申请
                <small>办理时间：2020/6/5/1  13:48:10</small>
              </v-stepper-step>

              <v-stepper-content step="1">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step :complete="e6 > 2" step="2">
                  网签备案
                  <small>办理时间：2020/6/5/2  15:48:10</small>
              </v-stepper-step>

              <v-stepper-content step="2">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step :complete="e6 > 3" step="3">
                  资金监管
              </v-stepper-step>

              <v-stepper-content step="3">
                <v-card color="" class="mb-12">
                  <v-alert text border="left" color="#e0b02a" dense>
                      <p>开始时间：2020/6/5/2  15:48:10</p>
                      温馨提示：资金监管系统已收到资金2,000,000:00元，请等待缴纳税费的通知
                <v-row no-gutters>
                  <v-spacer></v-spacer>
                  <v-col cols="6">
                      <v-btn class="ma-2" outlined color="#1976d2"><v-icon left>mdi-clipboard-text</v-icon>资金监管协议</v-btn>
                  </v-col>
                  <v-spacer></v-spacer>
                </v-row>
                      
                  </v-alert>
                </v-card>
              </v-stepper-content>

              <v-stepper-step step="4">缴费</v-stepper-step>
              <v-stepper-content step="4">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step step="5">簿记</v-stepper-step>
              <v-stepper-content step="5">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>

              <v-stepper-step step="6">办结</v-stepper-step>
              <v-stepper-content step="6">
                <v-card color="grey lighten-1" class="mb-12" height="200px"></v-card>
              </v-stepper-content>
            </v-stepper>
    </v-col>
  </v-layout>
</template>
<script>

export default {
    data(){
        return{
          e6: 3,
          step:2,
          yeWu_name:"存量房买卖登记",
          yeWu_code:"2020041700044",
        }
    },
    methods:{

    }
}
</script>
<style scoped>

</style>