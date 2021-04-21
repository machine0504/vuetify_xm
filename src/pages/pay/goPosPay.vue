<template>

  <v-container id="content">
    <v-row>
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
    </v-row>
    <!--显示连接情况-->
    <v-alert :type="connectMsgType">{{connectMsg}}</v-alert>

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
        连接服务
      </v-btn>

      <v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="closeWebSocket"
      >
        关闭连接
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
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="业务需要缴纳总费用"
              color="#9575cd"
              v-model="ywxyjnzfy"
              rows="1"
          ></v-textarea>
        </v-col>
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="业务需要缴纳总税费"
              color="#9575cd"
              v-model="ywxyjnzsf"
              rows="1"
          ></v-textarea>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="已交费用"
              color="#9575cd"
              v-model="yjfy"
              rows="1"
          ></v-textarea>
        </v-col>
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="已交税费"
              color="#9575cd"
              v-model="yjsf"
              rows="1"
          ></v-textarea>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="目前所需缴纳费用"
              color="#9575cd"
              v-model="mqsxjnfy"
              rows="1"
          ></v-textarea>
        </v-col>
        <v-col cols="12" sm="6">
          <v-textarea
              dense
              auto-grow
              label="目前所需缴纳税费"
              color="#9575cd"
              v-model="mqsxjnsf"
              rows="1"
          ></v-textarea>
        </v-col>
      </v-row>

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
            @click="fnPaySucessInput"
        >
          缴费成功补录
        </v-btn>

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
      ywxyjnzfy:'',//业务需要缴纳总费用
      ywxyjnzsf:'',//业务需要缴纳总税费
      yjfy:'',//已交费用
      yjsf:'',//已交税费
      mqsxjnfy:'',//目前所需缴纳费用
      mqsxjnsf:'',//目前所需缴纳税费
      ywbh_rules: [(v) => !!v || "业务编号不能为空"],
      ddh_rules: [(v) => !!v || "订单号不能为空"],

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

  },
  methods:{
    //将连接情况输出到屏幕  type : success  info  warning error
    writeToScreen(msg,type){
      this.connectMsg = msg;
      this.connectMsgType = type;
    },
    //websocket初始化
    websocket_init() {
      this.writeToScreen("正在连接到 " + this.wsUri,'info');
      this.createWebsocket();

    },
    //创建websocket服务
    createWebsocket() {
      const that = this
      this.echo_websocket = new WebSocket(this.wsUri);
      this.echo_websocket.onopen = function (evt) {
        that.writeToScreen('成功连接到：'+that.wsUri,'success');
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
        this.writeToScreen("服务未连接，先连接服务","error");
        //重新连接后，跟着马上发送数据会失败！（我猜测是异步执行的关系）
        //得等到  连接成功事件收到后 再发送。
      }

    },
    //刷卡
    send_sale() {
      var sendData = "{ \"amount\": \"000000000001\",\"trantp\" : \"01\",\"merord\":\"105000073946436200601113301005\"}"
      if (this.echo_websocket != null && this.echo_websocket.readyState == 1) {

        this.doSend(sendData);
        //	writeToScreen("send data: " + sendData);

      } else {

        this.writeToScreen("服务未连接，先连接服务",'error');
        //重新连接后，跟着马上发送数据会失败！（我猜测是异步执行的关系）

        //得等到  连接成功事件收到后 再发送。

      }

    },
    fnPaySucessInput(){

    }

  }

}
</script>

<style scoped>

</style>