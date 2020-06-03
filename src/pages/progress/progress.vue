<template>
  <v-card class="mx-auto">
    <v-container>
      <v-row dense>
        <v-col cols="12">
          <v-card color="#385F73" dark>
            <v-card-title class="headline">房屋基本信息</v-card-title>
            <v-form>
              <v-container>
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="message1" label="建筑面积" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="message2" label="建筑结构" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="message3" label="登簿日期" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-textarea outlined label="房屋坐落" v-model="message4" disabled dense rows="2"></v-textarea>
                  </v-col>
                </v-row>
              </v-container>
            </v-form>
          </v-card>
        </v-col>
        <v-col cols="12">
          <v-card color="#1F7087" dark>
            <v-card-title class="headline">卖方</v-card-title>
            <v-form>
              <v-container>
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="message5" label="姓名" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="请输入手机号" clearable dense single-line outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="message6" label="身份证号" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-radio-group v-model="row" row dense label="卖方有无配偶/未成年子女:">
                      <v-radio label="有" value="radio-1"></v-radio>
                      <v-radio label="无" value="radio-2"></v-radio>
                    </v-radio-group>
                    <v-alert type="warning">据税务要求,不动产交易需统计买卖双方的配偶及未满18周岁子女信息。请如实填写！</v-alert>
                  </v-col>
                </v-row>
              </v-container>
            </v-form>
          </v-card>
        </v-col>
        <v-col cols="12">
          <v-card color="#009688" dark>
            <v-card-title class="headline">合同信息(卖方填写)</v-card-title>
            <v-form>
              <v-container>
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-alert type="warning" color="#9575CD">买方贷款时,买卖双方必须进行资金监管;买方不贷款时,买卖双方自行协商是否需要资金监管</v-alert>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="成交金额(元)" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="定金(元)" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="违约金(元)" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field v-model="message7" label="合同约定过户时间" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-radio-group v-model="row" row dense label="买方是否需要贷款:">
                      <v-radio label="是" value="radio-1"></v-radio>
                      <v-radio label="否" value="radio-2"></v-radio>
                    </v-radio-group>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-radio-group v-model="row" row dense label="是否需要资金监管:">
                      <v-radio label="是" value="radio-1"></v-radio>
                      <v-radio label="否" value="radio-2"></v-radio>
                    </v-radio-group>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="首付款(元)" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field value="王政阳" label="收款户名" disabled dense></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="收款账号" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="收款银行" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="资金监管金额(元)" clearable dense outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field value="上海市浦东支行" label="资金监管银行名称" disabled dense></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-form>
          </v-card>
        </v-col>
        <v-col cols="12">
          <v-card color="#673AB7" dark>
            <v-card-title class="headline">水电气 有线电视联动过户</v-card-title>
            <v-form>
              <v-container>
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-text-field label="自来水用户号" placeholder="如不需线上过户，请勿填写" outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="供电用户号" placeholder="如不需线上过户，请勿填写" outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="燃气用户号" placeholder="如不需线上过户，请勿填写" outlined></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field label="有线电视用户号" placeholder="如不需线上过户，请勿填写" outlined></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-card>
</template>

<script>
export default {
  data: () => ({
    row: "radio-1",
    message1: "98.65 平方米",
    message2: "钢筋混凝土结构",
    message3: "2016-09-28",
    message4: "海州区凌州东路18号恒大名都小区4号楼1101室",
    message5: "王政阳",
    message6: "320 7031 9890 5190 557",
    message7: "2020-06-01"
  })
};
</script>