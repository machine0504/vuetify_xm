<template>
  <div class="mask" v-if="isShow">
    <div class="wrap">
      <h3 style="text-indent: 40px">尊敬的用户，欢迎并敬请仔细阅读本协议：</h3>
      <h3 class="headline" style="text-indent: 40px"
        >我们将依据本协议的规定提供服务，本协议具有合同法律效力。您必须完全同意以下所有条款并完成个人资料的填写。您使用本项服务的行为将视为对本协议的认同，并同意接受本协议各项条款的约束。</h3
      >
      <p>（1）申请人承诺所提交的申请材料、信息真实、合法、有效，如有不实，由申请人承担一切法律责任。</p>
      <p>（2）申请交易事项为申请人真实意思表示，申请人已对交易房屋的客观状态及法律属性全面了解。</p>
      <p>（3）出卖人应当就合同重大事项对买受人尽到提示义务。买受人应当审慎签订合同，在签订本合同前，要仔细阅读合同条款，特别是审阅其中具有选择性、补充性、修改性的内容，注意防范潜在的市场风险和交易风险。如遇延期交房纠纷，应按照合同约定的方式履行赔偿。</p
      >
      <p>（4）申请查询房屋交易与产权管理信息的，录入身份信息即可自行在邢台市房屋交易与产权管理中心或房屋交易便民服务点设置的自助打印机上自助打印《房屋交易与产权管理信息查询证明》。</p
      >
      <p>（5）申请房屋交易网签并经备案办结后,申请人可在邢台市房屋交易与产权管理中心或房屋交易便民服务点设置的自助打印机上自助打印房屋交易确认书，也可到邢台市房屋交易与产权管理中心相应服务窗口打印房屋交易网签合同、备案确认书。</p
      >
      <div style="width:100%;display:flex;justify-content: flex-end">
        <h3>邢台市房屋交易与产权管理中心</h3>
      </div>
      <div style="width:100%;display:flex;justify-content: center;margin-top:10px">
        <div class="btn" @click="returnpage">我已知晓</div>
      </div>
    </div>
  </div>
</template>
<script>
//邢台张健彬20220624-001问题
export default {
  data() {
    return {
      isShow:false
    }
  },
  methods: {
    returnpage() {
      // 创建自定义事件
      var event = document.createEvent('HTMLEvents')
      // 初始化testEvent事件
      event.initEvent('argument', false, true)
      event.data = { argument: true }
      document.querySelector('.mask').remove()
      // 触发自定义事件
      window.dispatchEvent(event)
    },
  },
}
</script>
<style scoped>
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: auto;
}
.wrap{
  padding: 16px;
  width: 90%;
  height: 80%;
  background: #fff;
  overflow: auto;
}
p {
  text-indent: 16px;
}
.btn{
  width: 100px;
  height: 40px;
  background: #66BB6A;
  text-align: center;
  line-height: 40px;
  font-size: 18px;
  border-radius: 10px;
  color: #fff;
}
</style>