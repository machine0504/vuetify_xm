<template>

  <v-container id="content">
    <!--<v-row>
      <v-col cols="12" sm="12">
        <v-textarea
            dense
            auto-grow
            label="连接ip和端口号"
            color="#9575cd"
            v-model="wsUri"
            rows="1"
        ></v-textarea>
      </v-col>
    </v-row>-->
    <!--显示连接情况-->
    <v-alert :type="connectMsgType">{{connectMsg}}</v-alert>

    <v-row justify="center" align="center">
      <!--<v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="createWebsocket"
      >
        连接pos机
      </v-btn>

      <v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="send_sale"
      >
        刷卡缴费
      </v-btn>-->

      <!--<v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="closeWebSocket"
      >
        关闭连接
      </v-btn>-->

    </v-row>

    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="业务编号"
              color="#9575cd"
              v-model="ywbh"
              :rules="ywbh_rules"
              rows="1"
          ></v-textarea>
        </v-col>

        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="订单号"
              color="#9575cd"
              v-model="ddh"
              :rules="ddh_rules"
              rows="1"
          ></v-textarea>
        </v-col>
      </v-row>




      <v-row>
        <v-col cols="12" sm="12">
          <v-textarea
              dense
              auto-grow
              label="待交款"
              color="#9575cd"
              v-model="djje"
              rows="1"
          >
            <pan slot="append">元</pan>
          </v-textarea>
        </v-col>
      </v-row>

      <v-alert
          border="right"
          color="blue-grey"
          dark
      >
        交款总金额：{{jkzje}}元。已缴:{{yjje}}元,待缴:{{djje}}元。
      </v-alert>

      <!--<v-row>
        <v-col cols="12" sm="12">
          <v-textarea
              dense
              auto-grow
              label="问题原因"
              color="#9575cd"
              v-model="wtyy"
              :rules="wtrules"
              prepend-icon="mdi-comment-question"
              rows="1"
          ></v-textarea>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" sm="12">
          <v-select
              dense
              :items="['重要紧急', '重要不急', '不重要紧急', '不重要不紧急']"
              color="#9575cd"
              label="重要度"
              v-model="zyd"
              :rules="zydrules"
              prepend-icon="mdi-alert-box-outline"
          ></v-select>
        </v-col>
      </v-row>-->

      <v-row justify="center" align="center">

        <v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="createWebsocket"
        >
          连接pos机
        </v-btn>

        <v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="send_sale"
        >
          刷卡缴费
        </v-btn>

        <v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="send_login"
        >
          签到测试
        </v-btn>

        <v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="getOrderNo"
        >
          生成订单号
        </v-btn>



        <!--<v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="fnPaySucessInput"
        >
          缴费成功补录
        </v-btn>-->

      </v-row>
    </v-form>
  </v-container>


</template>

<script>
export default {
  name: "goPosPay",
  data(){
    return{
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
      ywbh:'',//业务编号
      ddh:'',//订单号
      yjje:'0',//已交金额
      djje:'0',//待交金额
      jkzje:'0',//交款总金额
      ywbh_rules: [(v) => !!v || "业务编号不能为空"],
      ddh_rules: [(v) => !!v || "订单号不能为空"],
      dzflist:[],//待支付的列表
      yzflist:[],//已支付的列表


      /*websoket 相关参数开始*/
      wsUri:"ws://127.0.0.1:30002",
      echo_websocket:null,//websocket对象
      connectMsgType:'info',
      connectMsg:'连接中',
      /*websoket 相关参数结束*/

    };
  },
  async mounted() {
    this.ywbh = this.$route.query.ywbh;

    this.websocket_init();
    if(!this.isEmpty(this.ywbh)){

      await this.getNeedPayMeng(this.ywbh)

      await this.getOrderNo()

    }else {
      this.$message.error("业务编号为空")
    }

  },
  methods:{
    //将连接情况输出到屏幕  type : success  info  warning error
    writeToScreen(msg,type){
      this.connectMsg = msg;
      this.connectMsgType = type;
    },
    //websocket初始化
    websocket_init() {
      // this.writeToScreen("正在连接到pos机 " + this.wsUri,'info');
      this.writeToScreen("正在连接到pos机 ",'info');
      this.createWebsocket();

    },
    //创建websocket服务
    createWebsocket() {
      const that = this
      this.echo_websocket = new WebSocket(this.wsUri);
      this.echo_websocket.onopen = function (evt) {
        // that.writeToScreen('成功连接到pos机：'+that.wsUri,'success');
        that.writeToScreen('成功连接到pos机','success');
        console.log("web socket 连接成功");

        //doSend(textID.value);
      };

      this.echo_websocket.onmessage = function (evt) {
        that.writeToScreen('Received message: '+ evt.data,'info');
        console.log("web socket Received message:"+ evt.data);
        //echo_websocket.close();

      };

      this.echo_websocket.onerror = function (evt) {

        that.writeToScreen(evt.data,"error");

        this.echo_websocket.close();
        console.log("web socket error:"+ evt.data);

      };

      this.echo_websocket.onclose = function () {
        that.writeToScreen('连接已关闭');
        console.log("web socket 连接已关闭");

      };
      /*this.writeToScreen("","info")*/

    },
    //判断是否为空
    isEmpty(val){
      if(val == null || val == ''){
        return true
      }
      return false
    },

    //关闭连接
    closeWebSocket() {
      this.echo_websocket.close();
    },

    //通过websocket发送数据
    doSend(message) {
      let res = this.echo_websocket.send(message);
      console.log("WebSocket send Message:"+message);
      console.log(res);
    },
    //签到测试
    send_login() {
      var sendData = "{ \"trantp\" : \"51\" }";
      if (this.echo_websocket != null && this.echo_websocket.readyState == 1) {
        this.doSend(sendData);
        //writeToScreen("send data: " + sendData);

      } else {
        this.writeToScreen("POS机未连接，请先连接POS机","error");
        //重新连接后，跟着马上发送数据会失败！（我猜测是异步执行的关系）
        //得等到  连接成功事件收到后 再发送。
      }

    },
    //刷卡
    send_sale() {
      let amount = this.djje;//待交金额
      let trantp = "01";//交易指令 银行卡消费交易为1
      let merord = this.ddh;//政融订单号(merord)  政融平台下单交易返回的订单号定长30位

      //处理金额
      amount = this.fnHandleNumber(amount)
      let sendData = {
        "amount":amount,
        "trantp":trantp,
        "merord":merord
      }
      // let sendData = "{ \"amount\": \"000000000001\",\"trantp\" : \"01\",\"merord\":\"105000073946436200601113301005\"}"
      console.log(sendData);
      if (this.echo_websocket != null && this.echo_websocket.readyState == 1) {
        this.doSend(sendData);
        //	writeToScreen("send data: " + sendData);

      } else {

        this.writeToScreen("POS机未连接，请先连接POS机",'error');
        //重新连接后，跟着马上发送数据会失败！（我猜测是异步执行的关系）

        //得等到  连接成功事件收到后 再发送。

      }

    },
    fnPaySucessInput(){

    },
    //处理交易的支付金额
    fnHandleNumber(amount){
      console.log('用户需要支付的金额：'+amount);
      let temp = amount;
      temp=temp*100;
      parseInt(temp);
      //需要补充的0的个数
      let num_0 = 12-String(temp).length;
      let res = "0".repeat(num_0)+''+temp;
      console.log('处理成pos机可识别的金额：'+res);
      return res;
    },
    //查询需要支付的钱
    async getNeedPayMeng(ywbh){
      await  this.$http.post("/sfzj/list", {
            ywbh: ywbh,
          }).then((res) => {
        console.log('--------->',res);
        this.jkzje = res.zfzje;
        let wxzj = res.wxzj;//维修资金
        let ldgh = res.ldgh;//联动过户
        let shui = res.shui;//税费
        let fksfk = res.fksfk;//房款首付款
        let dzfk = 0;
        if(wxzj.length>0){
          wxzj.forEach(v=>{
            if(v.sfzzt==0){//表示待支付
              dzfk = dzfk+v.xzhbqfs;
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(ldgh.length>0){
          ldgh.forEach(v=>{
            if(v.sfzzt==0){//表示待支付
              dzfk = dzfk+v.xzhbqfs;
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(shui.length>0){
          shui.forEach(v=>{
            if(v.sfzzt==0){//表示待支付
              dzfk = dzfk+v.xzhbqfs;
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(fksfk.length>0){
          fksfk.forEach(v=>{
            if(v.sfzzt==0){//表示待支付
              dzfk = dzfk+v.xzhbqfs;
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        console.log('this.dzflist --- >',this.dzflist);
        console.log('this.yzflist ---->',this.yzflist);

        this.djje = dzfk;
        this.yjje = this.jkzje - this.djje;


      })

    },
    //生成订单号
    async getOrderNo(){
      let param = {
        "ywbh":this.ywbh,
        "beanType":"ahTlJsyhPay",
        "payItems":[],
        "amount":this.djje
      }
      this.dzflist.forEach(v=>{
        console.log('v---->',v);
        param.payItems.push(v.sfzjxh)
      })

      console.log('获取订单号的参数------->',param);

      this.$http.post("/pay/createPosOrder",param).then(res=>{
        this.ddh = res.payOrderNo;
      })


    },

  }

}
</script>

<style scoped>

</style>